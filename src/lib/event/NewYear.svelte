<script lang="ts">
	let {
		darkColors = ['#ff460e', '#ffc533', '#5b9bff', '#ff5fae', '#3ddcaa'],
		lightColors = ['#d93b08', '#b87700', '#1d5fd6', '#c2186f', '#0b7d5e'],
		interval = 700, // jeda rata-rata antar roket (ms)
		zIndex = -1
	}: { darkColors?: string[]; lightColors?: string[]; interval?: number; zIndex?: number } = $props();

	let canvas = $state<HTMLCanvasElement>();
	let year = $state<number>();

	// Desember menampilkan tahun depan, Januari menampilkan tahun berjalan
	$effect(() => {
		const now = new Date();
		year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
	});

	function isDarkTheme() {
		const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
		probe.fillStyle = getComputedStyle(document.body).color;
		probe.fillRect(0, 0, 1, 1);
		const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
		return 0.299 * r + 0.587 * g + 0.114 * b > 128;
	}

	function createFireworks(canvas: HTMLCanvasElement, palette: () => string[], interval: number) {
		const ctx = canvas.getContext('2d')!;
		let rockets: any[] = [];
		let sparks: any[] = [];
		let w = 0, h = 0, last = performance.now(), wait = 0, frame = 0;
	
		function resize() {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.lineCap = 'round';
		}
	
		const pick = () => {
			const colors = palette();
			return colors[Math.floor(Math.random() * colors.length)];
		};
	
		function launch(x = w * (0.1 + Math.random() * 0.8), top = h * (0.12 + Math.random() * 0.35)) {
			const g = 520;
			// kecepatan awal pas untuk berhenti di ketinggian target
			rockets.push({ x, y: h, vx: (Math.random() - 0.5) * 50, vy: -Math.sqrt(2 * g * Math.max(40, h - top)), g, color: pick() });
		}
	
		function explode(r: any) {
			const count = w < 600 ? 45 : 80;
			const power = 140 + Math.random() * 120;
			for (let i = 0; i < count; i++) {
				const a = (Math.PI * 2 * i) / count + Math.random() * 0.2;
				const s = power * (0.45 + Math.random() * 0.55);
				sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: 0.55 + Math.random() * 0.4, color: r.color });
			}
		}
	
		function line(p: any, dt: number, width: number, alpha: number) {
			ctx.globalAlpha = alpha;
			ctx.strokeStyle = p.color;
			ctx.lineWidth = width;
			ctx.beginPath();
			ctx.moveTo(p.x, p.y);
			p.x += p.vx * dt;
			p.y += p.vy * dt;
			ctx.lineTo(p.x, p.y);
			ctx.stroke();
		}
	
		function tickFrame(now: number) {
			const dt = Math.min((now - last) / 1000, 0.033);
			last = now;
	
			// pudarkan frame lama supaya ada ekor, latar tetap transparan
			ctx.globalCompositeOperation = 'destination-out';
			ctx.globalAlpha = 1;
			ctx.fillStyle = 'rgba(0,0,0,0.22)';
			ctx.fillRect(0, 0, w, h);
			ctx.globalCompositeOperation = 'source-over';
	
			wait -= dt * 1000;
			if (wait <= 0) {
				launch();
				wait = interval * (0.5 + Math.random());
			}
	
			rockets = rockets.filter((r) => {
				r.vy += r.g * dt;
				line(r, dt, 2.5, 1);
				if (r.vy < -20) return true;
				explode(r);
				return false;
			});
	
			sparks = sparks.filter((p) => {
				p.vx *= 1 - 1.4 * dt;
				p.vy = p.vy * (1 - 1.4 * dt) + 130 * dt;
				p.life -= p.decay * dt;
				if (p.life <= 0) return false;
				line(p, dt, 2, p.life);
				return true;
			});
	
			frame = requestAnimationFrame(tickFrame);
		}
	
		resize();
		window.addEventListener('resize', resize);
		frame = requestAnimationFrame(tickFrame);
	
		return {
			launch,
			destroy() {
				cancelAnimationFrame(frame);
				window.removeEventListener('resize', resize);
			}
		};
	}

	$effect(() => {
		if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const show = createFireworks(canvas, () => (isDarkTheme() ? darkColors : lightColors), interval);
		return () => show.destroy();
	});
</script>

<div
	class="fixed inset-0 z-(--z-index) grid place-items-center overflow-hidden pointer-events-none"
	aria-hidden="true"
	style={`--z-index: ${zIndex}`}
>
	<span
		class="select-none text-[clamp(6rem,28vw,26rem)] font-extrabold leading-none tracking-tighter tabular-nums text-swiss-ink opacity-[0.03] [html.light_&]:opacity-[0.08]"
	>
		{year}
	</span>

	<canvas
		bind:this={canvas}
		class="absolute inset-0 size-full"
	></canvas>
</div>