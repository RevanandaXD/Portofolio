<script lang="ts">
	import { certificates } from '#lib/data/certificate.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';

	const t = $derived(translations[i18n.lang].certificates);

	let selected = $state(0);
	const current = $derived(certificates[selected]);

	const STEP = 13; 
	const RADIUS = 260; 

	function select(i: number) {
		selected = Math.min(Math.max(i, 0), certificates.length - 1);
	}

	function wheel(node: HTMLElement) {
		let total = 0;
		let startY: number | null = null;
		let startIndex = 0;

		function onwheel(e: WheelEvent) {
			const dir = Math.sign(e.deltaY);
			if ((dir < 0 && selected === 0) || (dir > 0 && selected === certificates.length - 1)) return;
			e.preventDefault();
			total += e.deltaY;
			if (Math.abs(total) >= 60) {
				select(selected + dir);
				total = 0;
			}
		}
		const down = (e: PointerEvent) => {
			startY = e.clientY;
			startIndex = selected;
		};
		const move = (e: PointerEvent) => {
			if (startY !== null) select(startIndex + Math.round((startY - e.clientY) / 48));
		};
		const up = () => (startY = null);

		node.addEventListener('wheel', onwheel, { passive: false });
		node.addEventListener('pointerdown', down);
		window.addEventListener('pointermove', move);
		window.addEventListener('pointerup', up);
		window.addEventListener('pointercancel', up);
		return () => {
			node.removeEventListener('wheel', onwheel);
			node.removeEventListener('pointerdown', down);
			window.removeEventListener('pointermove', move);
			window.removeEventListener('pointerup', up);
			window.removeEventListener('pointercancel', up);
		};
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
		e.preventDefault();
		select(selected + (e.key === 'ArrowDown' ? 1 : -1));
	}
</script>

<section id="certificates" class="scroll-mt-20 lg:scroll-mt-12">
	<div class="mt-20 border-t border-swiss-border pt-16 pb-20">
		<div class="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">{t.title}</h2>
			</div>
			<span class="text-xs text-swiss-muted">{certificates.length} {t.countSuffix}</span>
		</div>

		<div class="grid items-center gap-8 lg:grid-cols-2">
			<div
				class="relative h-80 cursor-grab touch-none overflow-hidden select-none active:cursor-grabbing lg:h-112"
				role="listbox"
				tabindex="0"
				aria-label={t.title}
				aria-activedescendant="cert-{selected}"
				{onkeydown}
				{@attach wheel}
			>
				{#each certificates as cert, i (cert.name)}
					{@const d = i - selected}
					{@const rad = (Math.max(-6, Math.min(6, d)) * STEP * Math.PI) / 180}
					<button
						type="button"
						id="cert-{i}"
						role="option"
						tabindex="-1"
						aria-selected={d === 0}
						class={[
							'absolute top-1/2 left-0 w-4/5 origin-left truncate py-2 text-left text-xl font-semibold tracking-tight transition-all duration-300 ease-out motion-reduce:transition-none sm:text-2xl',
							d === 0 ? 'text-swiss-accent' : 'text-swiss-ink'
						]}
						style:transform="translate({(1 - Math.cos(rad)) * RADIUS}px, calc({Math.sin(rad) *
							RADIUS}px - 50%)) rotate({d * STEP}deg)"
						style:opacity={Math.max(1 - Math.abs(d) * 0.28, 0)}
						style:pointer-events={Math.abs(d) > 3 ? 'none' : 'auto'}
						onclick={() => select(i)}
					>
						{cert.name}
					</button>
				{/each}
			</div>

			{#if current}
				<div class="border border-swiss-border bg-swiss-surface/50 p-4" aria-live="polite">
					<div class="flex aspect-4/3 items-center justify-center bg-swiss-bg">
						{#if current.photo}
							<img
								src={current.photo}
								alt={`Sertifikat ${current.name}`}
								class="h-full w-full object-contain"
							/>
						{:else}
							<span class="text-xs text-swiss-muted uppercase">{t.placeholder}</span>
						{/if}
					</div>
					<p class="mt-4 text-xs text-swiss-muted">{current.issuer}, {current.issuedAt}</p>
					<h3 class="mt-1 text-base font-semibold text-swiss-ink">{current.name}</h3>
					{#if current.url}
						<a
							href={current.url}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-flex items-center gap-1.5 text-sm text-swiss-ink hover:text-swiss-accent"
						>
							{t.viewCredential}
							<ArrowUpRightIcon class="h-3.5 w-3.5" />
						</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>