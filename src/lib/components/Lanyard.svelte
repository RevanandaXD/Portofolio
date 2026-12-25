<script lang="ts">
  import { onDestroy } from 'svelte';
  import { T, useTask, useThrelte } from '@threlte/core';
  import { RigidBody, Collider, useRapier } from '@threlte/rapier';
  import { interactivity } from '@threlte/extras';
  import * as THREE from 'three';
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

  let { name, role, color, site, photo }: {
    name: string;
    role: string;
    color: string;
    site: string;
    photo?: string;
  } = $props();

  interactivity();
  const { camera, renderer } = useThrelte();
  const { world, rapier } = useRapier();

  let fixed = $state.raw<any>();
  let j1 = $state.raw<any>();
  let j2 = $state.raw<any>();
  let j3 = $state.raw<any>();
  let card = $state.raw<any>();

  // Sambungkan: titik gantung -> 3 ruas tali -> kartu
  let joined = false;
  $effect(() => {
    if (joined || !(fixed && j1 && j2 && j3 && card)) return;
    joined = true;
    const zero = { x: 0, y: 0, z: 0 };
    const link = (data: any, a: any, b: any) => world.createImpulseJoint(data, a, b, true);
    link(rapier.JointData.rope(1, zero, zero), fixed, j1);
    link(rapier.JointData.rope(1, zero, zero), j1, j2);
    link(rapier.JointData.rope(1, zero, zero), j2, j3);
    link(rapier.JointData.spherical(zero, { x: 0, y: 1.45, z: 0 }), j3, card);
    updateCurve();
  });

  const metal = { color: '#dddd', metalness: 1, roughness: 0.25 };
  const MAX_SPEED = 20;

  // ---------- Drag (scratch objects supaya tidak alokasi per event) ----------
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const pointer = new THREE.Vector2();
  const offset = new THREE.Vector3();
  const _anchor = new THREE.Vector3();
  const _quat = new THREE.Quaternion();
  const _delta2 = new THREE.Vector2();
  let dragging = false;

  function project(e: PointerEvent) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(pointer, camera.current);
    return ray.ray.intersectPlane(plane, hit);
  }

  function grab(e: any) {
    e.stopPropagation();
    if (!card || !project(e.nativeEvent)) return;
    const p = card.translation();
    offset.set(hit.x - p.x, hit.y - p.y, 0);
    dragging = true;
    card.setBodyType(rapier.RigidBodyType.KinematicPositionBased, true);
    document.body.style.cursor = 'grabbing';
  }

  // Batasi posisi tarik: tidak melebihi panjang tali dan tidak keluar layar
  function limit(x: number, y: number) {
    const r = card.rotation();
    _quat.set(r.x, r.y, r.z, r.w);
    _anchor.set(0, 1.45, 0).applyQuaternion(_quat);
    _delta2.set(x + _anchor.x, y + _anchor.y - 4.3).clampLength(0, 2.95);
    const cam = camera.current as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const halfW = Math.max(halfH * cam.aspect - 0.8, 0);
    return {
      x: THREE.MathUtils.clamp(_delta2.x - _anchor.x, -halfW, halfW),
      y: THREE.MathUtils.clamp(_delta2.y + 4.3 - _anchor.y, 1.125 - halfH, halfH - 1.125),
      z: 0
    };
  }

  function move(e: PointerEvent) {
    if (!dragging || !project(e)) return;
    card.setNextKinematicTranslation(limit(hit.x - offset.x, hit.y - offset.y));
    j1.wakeUp();
    j2.wakeUp();
    j3.wakeUp();
  }

  function release() {
    if (!dragging) return;
    dragging = false;
    card.setBodyType(rapier.RigidBodyType.Dynamic, true);
    document.body.style.cursor = '';
  }

  onDestroy(() => {
    if (typeof document !== 'undefined') document.body.style.cursor = '';
  });

  // ---------- Tali (zero-allocation per frame) ----------
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3()
  ]);
  curve.curveType = 'chordal';

  const N = 28;
  const W = 0.3;
  const HALF_W = W / 2;
  const strap = new THREE.BufferGeometry();
  const pos = new Float32Array((N + 1) * 6);
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= N; i++) {
    uv.push(i / N, 0, i / N, 1);
    if (i < N) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  strap.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  strap.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  strap.setIndex(index);

  const _p = new THREE.Vector3();
  const _t = new THREE.Vector3();

  function drawStrap() {
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      curve.getPoint(u, _p);
      curve.getTangent(u, _t);
      const l = Math.hypot(_t.x, _t.y) || 1;
      const nx = (-_t.y / l) * HALF_W;
      const ny = (_t.x / l) * HALF_W;
      const o = i * 6;
      pos[o] = _p.x - nx;
      pos[o + 1] = _p.y - ny;
      pos[o + 2] = _p.z;
      pos[o + 3] = _p.x + nx;
      pos[o + 4] = _p.y + ny;
      pos[o + 5] = _p.z;
    }
    strap.attributes.position.needsUpdate = true;
  }

  function updateCurve() {
    const p0 = j3.translation();
    const p1 = j2.translation();
    const p2 = j1.translation();
    const p3 = fixed.translation();
    curve.points[0].set(p0.x, p0.y, p0.z);
    curve.points[1].set(p1.x, p1.y, p1.z);
    curve.points[2].set(p2.x, p2.y, p2.z);
    curve.points[3].set(p3.x, p3.y, p3.z);
    drawStrap();
  }

  useTask((delta) => {
    if (!joined) return;
    updateCurve();

    // Batasi kecepatan supaya lemparan kuat tidak membuat tali melar
    if (!dragging) {
      const bodies = [j1, j2, j3, card];
      for (let i = 0; i < 4; i++) {
        const b = bodies[i];
        const v = b.linvel();
        const speed = Math.hypot(v.x, v.y, v.z);
        if (speed > MAX_SPEED) {
          const k = MAX_SPEED / speed;
          b.setLinvel({ x: v.x * k, y: v.y * k, z: v.z * k }, true);
        }
      }

      // Dorong kartu supaya pelan-pelan menghadap depan lagi
      const av = card.angvel();
      const q = card.rotation();
      card.setAngvel({ x: av.x, y: av.y - q.y * 15 * Math.min(delta, 0.05), z: av.z }, true);
    }
  });

  // ---------- Material mengkilap (cache envMap per renderer) ----------
  const envCache = ((renderer as any).__lanyardEnv ??= (() => {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const scene = new RoomEnvironment();
    const target = pmrem.fromScene(scene, 0.04);
    scene.dispose();
    pmrem.dispose();
    return target;
  })()) as THREE.WebGLRenderTarget;
  const envMap = envCache.texture;
  const gloss = { envMap, envMapIntensity: 0.25, roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.12 };

  const [w, h, rad] = [1.6, 2.25, 0.1];
  const shape = new THREE.Shape();
  shape.absarc(w / 2 - rad, h / 2 - rad, rad, 0, Math.PI / 2);
  shape.absarc(-w / 2 + rad, h / 2 - rad, rad, Math.PI / 2, Math.PI);
  shape.absarc(-w / 2 + rad, -h / 2 + rad, rad, Math.PI, Math.PI * 1.5);
  shape.absarc(w / 2 - rad, -h / 2 + rad, rad, Math.PI * 1.5, Math.PI * 2);
  const body = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false, curveSegments: 10 });
  body.translate(0, 0, -0.025);
  onDestroy(() => {
    body.dispose();
  });

  // ---------- Tekstur (resolusi proporsional: ~10x lebih ringan dari 2048x2880) ----------
  const INK = '#1c1917';
  const PAPER = '#f5f5f4';
  const MAX_ANISO = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const font = (px: number, weight = 400) => `${weight} ${px}px Inter, Arial, sans-serif`;

  function canvas(cw: number, ch: number, drawW: number, drawH: number): [CanvasRenderingContext2D, THREE.CanvasTexture] {
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d')!;
    g.scale(cw / drawW, ch / drawH);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = MAX_ANISO;
    return [g, t];
  }

  function text(
    g: CanvasRenderingContext2D,
    str: string,
    x: number,
    y: number,
    px: number,
    weight: number,
    fill: string,
    max?: number
  ) {
    g.font = font(px, weight);
    g.fillStyle = fill;
    g.fillText(str, x, y, max);
  }

  // Kartu dengan sudut membulat dan lubang gantung
  function base(g: CanvasRenderingContext2D, fill: string) {
    g.beginPath();
    g.roundRect(0, 0, 1024, 1440, 64);
    g.clip();
    g.fillStyle = fill;
    g.fillRect(0, 0, 1024, 1440);
  }
  function slot(g: CanvasRenderingContext2D) {
    g.fillStyle = '#44403c';
    g.beginPath();
    g.roundRect(412, 44, 200, 44, 22);
    g.fill();
  }

  const [fg, front] = canvas(640, 900, 1024, 1440);
  function drawFront(img?: HTMLImageElement) {
    const g = fg;
    g.save();
    base(g, INK);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'medium';
    if (img) {
      const k = Math.max(1024 / img.width, 1440 / img.height);
      g.drawImage(img, (1024 - img.width * k) / 2, (1440 - img.height * k) / 2, img.width * k, img.height * k);
    } else {
      g.textAlign = 'center';
      text(g, name.charAt(0).toUpperCase(), 512, 760, 600, 700, color);
    }
    const shade = g.createLinearGradient(0, 820, 0, 1440);
    shade.addColorStop(0, 'rgba(12,10,9,0)');
    shade.addColorStop(0.55, 'rgba(12,10,9,.85)');
    shade.addColorStop(1, 'rgba(12,10,9,.96)');
    g.fillStyle = shade;
    g.fillRect(0, 820, 1024, 620);
    g.textAlign = 'left';
    g.font = font(120, 700);
    const measured = g.measureText(name).width;
    const size = measured > 896 ? Math.floor((120 * 896) / measured) : 120;
    text(g, name, 64, 1230, size, 700, PAPER, 896);
    text(g, role, 64, 1305, 54, 400, '#d6d3d1', 896);
    g.fillStyle = color;
    g.fillRect(64, 1345, 96, 10);
    g.textAlign = 'right';
    text(g, site, 960, 1372, 42, 400, PAPER, 600);
    slot(g);
    g.restore();
    front.needsUpdate = true;
  }

  drawFront();
  if (photo) {
    const img = new Image();
    img.decoding = 'async';
    if (/^https?:\/\//.test(photo) && !photo.includes(window.location.host)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => drawFront(img), () => drawFront(img));
      } else {
        drawFront(img);
      }
    };
    img.onerror = () => drawFront();
    img.src = photo;
  }

  const [bg, rear] = canvas(640, 900, 1024, 1440);
  base(bg, INK);
  bg.textAlign = 'center';
  text(bg, name.charAt(0).toUpperCase(), 512, 800, 560, 700, color);
  text(bg, site, 512, 1250, 64, 400, PAPER, 900);
  slot(bg);

  const [sg, strapMap] = canvas(768, 72, 1024, 96);
  sg.fillStyle = '#292524';
  sg.fillRect(0, 0, 1024, 96);
  sg.setLineDash([14, 10]);
  sg.strokeStyle = 'rgba(245,245,244,.35)';
  sg.lineWidth = 4;
  for (const y of [10, 86]) {
    sg.beginPath();
    sg.moveTo(0, y);
    sg.lineTo(1024, y);
    sg.stroke();
  }
  sg.textAlign = 'center';
  text(sg, name.toUpperCase(), 256, 66, 50, 700, PAPER, 420);
  text(sg, site, 768, 65, 46, 400, color, 420);
  strapMap.wrapS = THREE.RepeatWrapping;
  strapMap.repeat.x = 1;

  onDestroy(() => {
    for (const x of [front, rear, strapMap, strap]) x.dispose();
  });
</script>

<svelte:window onpointermove={move} onpointerup={release} onpointercancel={release} />

<T.PerspectiveCamera makeDefault position={[0, 0, 8]} fov={25} />

<T.Group position={[0, 4.3, 0]}>
  <RigidBody type="fixed" bind:rigidBody={fixed}>
    <Collider shape="ball" args={[0.1]} mass={0.05} />
  </RigidBody>
</T.Group>

<T.Group position={[0.5, 4.3, 0]}>
  <RigidBody bind:rigidBody={j1} linearDamping={3} angularDamping={3} canSleep={false}>
    <Collider shape="ball" args={[0.1]} mass={0.05} />
  </RigidBody>
</T.Group>

<T.Group position={[1, 4.3, 0]}>
  <RigidBody bind:rigidBody={j2} linearDamping={3} angularDamping={3} canSleep={false}>
    <Collider shape="ball" args={[0.1]} mass={0.05} />
  </RigidBody>
</T.Group>

<T.Group position={[1.5, 4.3, 0]}>
  <RigidBody bind:rigidBody={j3} linearDamping={3} angularDamping={3} canSleep={false}>
    <Collider shape="ball" args={[0.1]} mass={0.05} />
  </RigidBody>
</T.Group>

<T.Group position={[1.5, 2.85, 0]}>
  <RigidBody bind:rigidBody={card} linearDamping={2} angularDamping={2} canSleep={false}>
    <Collider shape="cuboid" args={[0.8, 1.125, 0.02]} />

    <T.Group
      onpointerdown={grab}
      onpointerenter={() => !dragging && (document.body.style.cursor = 'grab')}
      onpointerleave={() => !dragging && (document.body.style.cursor = '')}
    >
      <T.Mesh geometry={body}>
        <T.MeshPhysicalMaterial color="#1c1917" {...gloss} />
      </T.Mesh>
      <T.Mesh position.z={0.027}>
        <T.PlaneGeometry args={[1.6, 2.25]} />
        <T.MeshBasicMaterial map={front} transparent toneMapped={false} />
      </T.Mesh>
      <T.Mesh position.z={-0.027} rotation.y={Math.PI}>
        <T.PlaneGeometry args={[1.6, 2.25]} />
        <T.MeshBasicMaterial map={rear} transparent toneMapped={false} />
      </T.Mesh>
    </T.Group>

    <!-- penjepit logam: tab, baut, leher, cincin -->
    <T.Mesh position={[0, 1.09, 0]}>
      <T.BoxGeometry args={[0.2, 0.2, 0.09]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
    {#each [0.055, -0.055] as z}
      <T.Mesh position={[0, 1.07, z]} rotation.x={Math.PI / 2}>
        <T.CylinderGeometry args={[0.035, 0.035, 0.03, 16]} />
        <T.MeshStandardMaterial {envMap} {...metal} color="#57534e" />
      </T.Mesh>
    {/each}
    <T.Mesh position={[0, 1.23, 0]}>
      <T.CylinderGeometry args={[0.045, 0.045, 0.1, 16]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
    <T.Mesh position={[0, 1.36, 0]}>
      <T.TorusGeometry args={[0.11, 0.028, 12, 28]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
  </RigidBody>
</T.Group>

<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[3, 4, 6]} intensity={0.8} />

<T.Mesh geometry={strap} frustumCulled={false}>
  <T.MeshBasicMaterial map={strapMap} side={THREE.DoubleSide} toneMapped={false} />
</T.Mesh>
