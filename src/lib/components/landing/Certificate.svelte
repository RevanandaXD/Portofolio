<script lang="ts">
	import { certificates } from '#lib/data/certificate.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import ArrowLeftIcon from '~icons/akar-icons/arrow-left';
	import ArrowRightIcon from '~icons/akar-icons/arrow-right';

	const t = $derived(translations[i18n.lang].certificates);

	let trackEl = $state<HTMLUListElement>();
	let canPrev = $state(false);
	let canNext = $state(true);
	let progress = $state(0);

	function updateControls() {
		if (!trackEl) return;
		const max = trackEl.scrollWidth - trackEl.clientWidth;
		canPrev = trackEl.scrollLeft > 4;
		canNext = trackEl.scrollLeft < max - 4;
		progress = max > 0 ? Math.min(1, Math.max(0, trackEl.scrollLeft / max)) : 1;
	}

	function slide(dir: -1 | 1) {
		if (!trackEl) return;
		const card = trackEl.firstElementChild as HTMLElement | null;
		const step = card ? card.offsetWidth + 24 : trackEl.clientWidth * 0.85;
		trackEl.scrollBy({ left: dir * step, behavior: 'smooth' });
	}

	$effect(() => {
		if (!trackEl) return;
		updateControls();
		const ro = new ResizeObserver(updateControls);
		ro.observe(trackEl);
		return () => ro.disconnect();
	});
</script>

<section id="certificates" class="scroll-mt-24 py-20 lg:py-24">
	<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<ScrollHeading title={t.title} subtitle={t.subtitle} />

		<div class="flex items-center gap-3 self-start sm:self-end" use:reveal={{ y: 12, duration: 0.6 }}>
			<span class="mr-1 text-sm text-swiss-muted">
				{certificates.length}
				{t.countSuffix}
			</span>

			<button
				type="button"
				onclick={() => slide(-1)}
				disabled={!canPrev}
				aria-label={i18n.lang === 'id' ? 'Sertifikat sebelumnya' : 'Previous certificate'}
				class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-swiss-border text-swiss-ink transition-colors hover:border-swiss-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-swiss-border"
			>
				<ArrowLeftIcon class="h-4 w-4" />
			</button>
			<button
				type="button"
				onclick={() => slide(1)}
				disabled={!canNext}
				aria-label={i18n.lang === 'id' ? 'Sertifikat berikutnya' : 'Next certificate'}
				class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-swiss-border text-swiss-ink transition-colors hover:border-swiss-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-swiss-border"
			>
				<ArrowRightIcon class="h-4 w-4" />
			</button>
		</div>
	</div>

	<ul
		bind:this={trackEl}
		onscroll={updateControls}
		class="cert-slider -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-2 sm:mx-0 sm:px-0"
	>
		{#each certificates as cert, i (cert.name)}
			<li
				class="group relative w-[84%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]"
				use:reveal={{ y: 16, duration: 0.65, delay: Math.min(i * 0.05, 0.25) }}
			>
				<div
					class="flex aspect-video items-center justify-center overflow-hidden border border-swiss-border bg-swiss-surface/60 transition-colors duration-300"
				>
					{#if cert.photo}
						<img
							src={cert.photo}
							alt={`Sertifikat ${cert.name}`}
							loading="lazy"
							class="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
						/>
					{:else}
						<span class="text-sm text-swiss-muted">{t.placeholder}</span>
					{/if}
				</div>

				<div class="mt-4 flex items-baseline justify-between gap-3">
					<h3
						class="line-clamp-2 text-base leading-snug font-semibold text-swiss-ink transition-colors group-hover:text-swiss-accent"
					>
						{cert.name}
					</h3>
				</div>
				<p class="mt-1 text-sm text-swiss-muted">{cert.issuer} · {cert.issuedAt}</p>

				{#if cert.url}
					<a
						href={cert.url}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-2 inline-flex items-center gap-1.5 text-sm text-swiss-muted transition-colors group-hover:text-swiss-accent after:absolute after:inset-0"
					>
						{t.viewCredential}
						<span class="sr-only">: {cert.name}</span>
						<ArrowUpRightIcon
							class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						/>
					</a>
				{/if}
			</li>
		{/each}
	</ul>

	<!-- Minimal progress indicator -->
	<div class="mt-6 h-px w-full overflow-hidden rounded-full bg-swiss-border" aria-hidden="true">
		<div
			class="h-full origin-left bg-swiss-accent transition-transform duration-200 ease-out"
			style="transform: scaleX({Math.max(0.08, progress)})"
		></div>
	</div>
</section>

<style>
	.cert-slider {
		scrollbar-width: none;
		-ms-overflow-style: none;
	}
	.cert-slider::-webkit-scrollbar {
		display: none;
	}
</style>
