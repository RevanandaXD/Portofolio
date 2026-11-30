<script lang="ts">
	import { onMount } from 'svelte';
	import { animate } from 'motion';

	let {
		cell = 16, // tinggi satu baris karakter (px)
		maxAlpha = 0.3, // opasitas maksimum karakter paling terang
		fps = 40,
		speed = 1, // kecepatan gerak gelombang (1 = normal, 2 = dua kali lebih cepat)
		respectReducedMotion = false // true = jadi statis kalau OS mengaktifkan "reduce motion"
	}: {
		cell?: number;
		maxAlpha?: number;
		fps?: number;
		speed?: number;
		respectReducedMotion?: boolean;
	} = $props();

	let canvas: HTMLCanvasElement;

	// dari paling redup ke paling terang
	const RAMP = [' ', '.', ':', '+', '*', 'x', '#'];
	const THRESHOLD = 0.32; // di bawah ini tidak digambar, supaya ada ruang kosong

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const accent =
			getComputedStyle(document.documentElement).getPropertyValue('--color-swiss-accent').trim() ||
			'#ff4500';
		const reduceMotion =
			respectReducedMotion && matchMedia('(prefers-reduced-motion: reduce)').matches;

		let cols = 0;
		let rows = 0;
		let cw = 0; // lebar satu karakter
		let last = 0;
		const pointer = { x: -999, y: -999 }; // posisi mouse dalam satuan sel

		function resize() {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = window.innerWidth;
			const h = window.innerHeight;

			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx!.font = `${cell - 2}px ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace`;
			ctx!.textBaseline = 'top';

			cw = ctx!.measureText('M').width;
			cols = Math.ceil(w / cw);
			rows = Math.ceil(h / cell);

			if (reduceMotion) render(0);
		}

		function render(now: number) {
			const c = ctx!;
			c.clearRect(0, 0, canvas.width, canvas.height);
			c.fillStyle = accent;

			const t = now * 0.001 * speed;
			let lastAlpha = -1;

			for (let y = 0; y < rows; y++) {
				for (let x = 0; x < cols; x++) {
					// gelombang yang saling bertumpuk -> nilai 0..1
					const n =
						Math.sin(x * 0.09 + t * 1.3) +
						Math.sin(y * 0.12 - t * 0.9) +
						Math.sin((x - y) * 0.07 + t * 1.1) +
						Math.sin(Math.hypot(x - cols * 0.7, y - rows * 0.3) * 0.14 - t * 2.2);
					let v = (n / 4 + 1) / 2;

					// kedip acak per karakter (berubah ~4x per detik) supaya terasa "hidup"
					const f = Math.sin(x * 12.9898 + y * 78.233 + Math.floor(t * 4) * 37.7) * 43758.5453;
					v += (f - Math.floor(f) - 0.5) * 0.14;

					// efek mouse: area di sekitar kursor menyala
					const d = Math.hypot(x - pointer.x, y - pointer.y);
					if (d < 9) v += (1 - d / 9) * 0.5;

					if (v < THRESHOLD) continue;

					const level = Math.min(1, (v - THRESHOLD) / (1 - THRESHOLD));
					const idx = Math.min(RAMP.length - 1, 1 + Math.floor(level * (RAMP.length - 1)));

					// bucket alpha supaya globalAlpha tidak diganti tiap karakter
					const alpha = Math.round((0.2 + 0.8 * level) * 5) / 5 * maxAlpha;
					if (alpha !== lastAlpha) {
						c.globalAlpha = alpha;
						lastAlpha = alpha;
					}

					c.fillText(RAMP[idx], x * cw, y * cell);
				}
			}
		}

		// motion dipakai sebagai "jam": menghitung 0 -> 3600 detik, render dipanggil tiap update
		function tick(seconds: number) {
			const now = seconds * 1000;
			if (now - last < 1000 / fps) return;
			last = now;
			render(now);
		}

		function onPointerMove(e: PointerEvent) {
			pointer.x = e.clientX / cw;
			pointer.y = e.clientY / cell;
		}

		resize();
		window.addEventListener('resize', resize);

		let controls: ReturnType<typeof animate> | undefined;

		if (!reduceMotion) {
			window.addEventListener('pointermove', onPointerMove, { passive: true });
			controls = animate(0, 3600, {
				duration: 3600,
				ease: 'linear',
				repeat: Infinity,
				onUpdate: tick
			});
		}

		return () => {
			controls?.stop();
			window.removeEventListener('resize', resize);
			window.removeEventListener('pointermove', onPointerMove);
		};
	});
</script>

<!-- Efek memudar ke bawah supaya section bawah tetap bersih & mudah dibaca -->
<canvas
	bind:this={canvas}
	aria-hidden="true"
	class="pointer-events-none fixed inset-0 z-0 h-full w-full"
	style="mask-image: linear-gradient(to bottom, black 0%, black 40%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 0%, black 40%, transparent 100%);"
></canvas>