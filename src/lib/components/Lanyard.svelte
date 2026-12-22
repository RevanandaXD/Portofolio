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
  });

  const metal = { color: '#dddd', metalness: 1, roughness: 0.25 };

  const MAX_SPEED = 20;

  // ---------- Drag ----------
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const pointer = new THREE.Vector2();
  const offset = new THREE.Vector3();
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
  function limit(x: number, y: number): [number, number] {
    // posisi titik gantung relatif terhadap pusat kartu, mengikuti rotasinya
    const a = new THREE.Vector3(0, 1.45, 0).applyQuaternion(new THREE.Quaternion().copy(card.rotation()));
    const d = new THREE.Vector2(x + a.x, y + a.y - 4.3).clampLength(0, 2.95);
    const cam = camera.current as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const halfW = Math.max(halfH * cam.aspect - 0.8, 0);
    return {
      x: THREE.MathUtils.clamp(d.x - a.x, -halfW, halfW),
      y: THREE.MathUtils.clamp(d.y + 4.3 - a.y, 1.125 - halfH, halfH - 1.125),
      z: 0
    };
  }

  function move(e: PointerEvent) {
    if (!dragging || !project(e)) return;
    card.setNextKinematicTranslation(limit(hit.x - offset.x, hit.y - offset.y));
    for (const b of [j1, j2, j3]) b.wakeUp();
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

  // ---------- Tali ----------
  const curve = new THREE.CatmullRomCurve3([0, 1, 2, 3].map(() => new THREE.Vector3()));
  curve.curveType = 'chordal';
  // Tali pita: strip segitiga yang mengikuti kurva, diberi tekstur cetak
  const N = 48;
  const W = 0.3;
  const strap = new THREE.BufferGeometry();
  const pos = new Float32Array((N + 1) * 6);
  const uv = [];
  const index = [];
  for (let i = 0; i <= N; i++) {
    uv.push(i / N, 0, i / N, 1);
    if (i < N) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  strap.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  strap.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  strap.setIndex(index);

  function drawStrap() {
    for (let i = 0; i <= N; i++) {
      const p = curve.getPoint(i / N);
      const t = curve.getTangent(i / N);
      const l = Math.hypot(t.x, t.y) || 1;
      const nx = (-t.y / l) * (W / 2);
      const ny = (t.x / l) * (W / 2);
      pos.set([p.x - nx, p.y - ny, p.z, p.x + nx, p.y + ny, p.z], i * 6);
    }
    strap.attributes.position.needsUpdate = true;
  }

  useTask((delta) => {
    if (!joined) return;
    [j3, j2, j1, fixed].forEach((b, i) => curve.points[i].copy(b.translation()));
    drawStrap();

    // Batasi kecepatan supaya lemparan kuat tidak membuat tali melar
    if (!dragging) {
      for (const b of [j1, j2, j3, card]) {
        const v = b.linvel();
        const speed = Math.hypot(v.x, v.y, v.z);
        if (speed > MAX_SPEED) {
          const k = MAX_SPEED / speed;
          b.setLinvel({ x: v.x * k, y: v.y * k, z: v.z * k }, true);
        }
      }
    }

    // Dorong kartu supaya pelan-pelan menghadap depan lagi
    if (!dragging) {
      const v = card.angvel();
      const q = card.rotation();
      card.setAngvel({ x: v.x, y: v.y - q.y * 15 * Math.min(delta, 0.05), z: v.z }, true);
    }
  });

  // ---------- Material mengkilap ----------
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  const envMap = envTarget.texture;
  pmrem.dispose();
  const gloss = { envMap, envMapIntensity: 0.25, roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.12 };

  const [w, h, rad] = [1.6, 2.25, 0.1];
  const shape = new THREE.Shape();
  shape.absarc(w / 2 - rad, h / 2 - rad, rad, 0, Math.PI / 2);
  shape.absarc(-w / 2 + rad, h / 2 - rad, rad, Math.PI / 2, Math.PI);
  shape.absarc(-w / 2 + rad, -h / 2 + rad, rad, Math.PI, Math.PI * 1.5);
  shape.absarc(w / 2 - rad, -h / 2 + rad, rad, Math.PI * 1.5, Math.PI * 2);
  const body = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false, curveSegments: 16 });
  body.translate(0, 0, -0.025);
  onDestroy(() => {
    body.dispose();
    envTarget.dispose();
  });

  // ---------- Tekstur ----------
  const INK = '#1c1917';
  const PAPER = '#f5f5f4';
  const font = (px, weight = 400) => `${weight} ${px}px Inter, Arial, sans-serif`;

  function canvas(w: number, h: number): [CanvasRenderingContext2D, THREE.CanvasTexture] {
    const c = document.createElement('canvas');
    c.width = w * 2;
    c.height = h * 2;
    const g = c.getContext('2d')!;
    g.scale(2, 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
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

  const [fg, front] = canvas(1024, 1440);
  function drawFront(img?: HTMLImageElement) {
    const g = fg;
    g.save();
    base(g, INK);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    if (img) {
      // isi seluruh kartu (seperti object-fit: cover)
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
    let size = 120;
    do g.font = font(size--, 700);
    while (g.measureText(name).width > 896);
    text(g, name, 64, 1230, size, 700, PAPER);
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
    if (/^https?:\/\//.test(photo) && !photo.includes(window.location.host)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => drawFront(img);
    img.onerror = () => drawFront();
    img.src = photo;
  }

  const [bg, rear] = canvas(1024, 1440);
  base(bg, INK);
  bg.textAlign = 'center';
  text(bg, name.charAt(0).toUpperCase(), 512, 800, 560, 700, color);
  text(bg, site, 512, 1250, 64, 400, PAPER, 900);
  slot(bg);

  const [sg, strapMap] = canvas(1024, 96);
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
  // panjang tali 3 unit, lebar 0.27: satu tekstur menutup ~2.9 unit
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
        <T.MeshPhysicalMaterial color="#000000" emissive="#f5f5f4" emissiveMap={front} map={front} transparent toneMapped={false}  />
      </T.Mesh>
      <T.Mesh position.z={-0.027} rotation.y={Math.PI}>
        <T.PlaneGeometry args={[1.6, 2.25]} />
        <T.MeshPhysicalMaterial color="#000000" emissive="#f5f5f4" emissiveMap={rear} map={rear} transparent toneMapped={false} />
      </T.Mesh>
    </T.Group>

    <!-- penjepit logam: tab, baut, leher, cincin -->
    <T.Mesh position={[0, 1.09, 0]}>
      <T.BoxGeometry args={[0.2, 0.2, 0.09]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
    {#each [0.055, -0.055] as z}
      <T.Mesh position={[0, 1.07, z]} rotation.x={Math.PI / 2}>
        <T.CylinderGeometry args={[0.035, 0.035, 0.03, 24]} />
        <T.MeshStandardMaterial {envMap} {...metal} color="#57534e" />
      </T.Mesh>
    {/each}
    <T.Mesh position={[0, 1.23, 0]}>
      <T.CylinderGeometry args={[0.045, 0.045, 0.1, 24]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
    <T.Mesh position={[0, 1.36, 0]}>
      <T.TorusGeometry args={[0.11, 0.028, 16, 40]} />
      <T.MeshStandardMaterial {envMap} {...metal} />
    </T.Mesh>
  </RigidBody>
</T.Group>

<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[3, 4, 6]} intensity={0.8} />

<T.Mesh geometry={strap} frustumCulled={false}>
  <T.MeshBasicMaterial map={strapMap} side={THREE.DoubleSide} toneMapped={false} />
</T.Mesh>

