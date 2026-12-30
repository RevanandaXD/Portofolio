<script lang="ts">
	import { tick } from 'svelte';
	import { certificates } from '#lib/data/certificate.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';

	type Certificate = (typeof certificates)[number];

	const t = $derived(translations[i18n.lang].certificates);

	let areaEl = $state<HTMLDivElement>();
	let dialogEl = $state<HTMLDialogElement>();
	let hovered = $state<Certificate | null>(null);
	let previewEl = $state<HTMLDivElement>();
	let closing = $state(false);
	let selected = $state<Certificate | null>(null);
	let x = $state(0);
	let y = $state(0);

	// Posisi dihitung relatif terhadap daftar, bukan viewport,
	// karena section memakai transform (position: fixed akan meleset).
	function place(clientX: number, clientY: number) {
		if (!areaEl || !previewEl) return;
		// Ukuran diambil dari elemen karena lebarnya beda per breakpoint.
		const { offsetWidth: w, offsetHeight: h } = previewEl;
		const rect = areaEl.getBoundingClientRect();
		const localX = clientX - rect.left;
		const fitsRight = localX + 24 + w <= rect.width;
		x = fitsRight ? localX + 24 : Math.max(0, localX - 24 - w);
		y = clientY - rect.top - h / 2;
	}

	function onPointerMove(event: PointerEvent, cert: Certificate) {
		if (event.pointerType !== 'mouse') return;
		hovered = cert;
		place(event.clientX, event.clientY);
	}

	function onFocus(event: FocusEvent, cert: Certificate) {
		const row = event.currentTarget as HTMLElement;
		if (!row.matches(':focus-visible')) return;
		const rect = row.getBoundingClientRect();
		hovered = cert;
		place(rect.left + rect.width * 0.55, rect.top + rect.height / 2);
	}

	function open(cert: Certificate) {
		hovered = null;
		selected = cert;
		closing = false;
		dialogEl?.showModal();
	}

	// Jalankan animasi keluar dulu, baru benar-benar menutup dialog.
	async function close() {
		if (!dialogEl || closing) return;
		closing = true;
		await tick();
		await Promise.allSettled(dialogEl.getAnimations({ subtree: true }).map((a) => a.finished));
		dialogEl.close();
		closing = false;
	}
</script>

<section
	id="certificates"
	class="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-24 bg-swiss-surface"
>
	<div class="mx-auto max-w-7xl px-6 py-20 lg:py-24">
		<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<ScrollHeading title={t.title} subtitle={t.subtitle} />
			<span class="text-sm text-swiss-muted">{certificates.length} {t.countSuffix}</span>
		</div>

		<div bind:this={areaEl} class="relative">
			<ul class="border-t border-swiss-border" onpointerleave={() => (hovered = null)}>
				{#each certificates as cert, i (cert.name)}
					<li
						class="border-b border-swiss-border"
						use:reveal={{ y: 12, duration: 0.5, delay: Math.min(i * 0.04, 0.2) }}
					>
						<button
							type="button"
							aria-haspopup="dialog"
							onclick={() => open(cert)}
							onpointermove={(e) => onPointerMove(e, cert)}
							onfocus={(e) => onFocus(e, cert)}
							onblur={() => (hovered = null)}
							class="group flex w-full cursor-pointer items-center gap-4 py-5 text-left transition-opacity duration-200 md:grid md:grid-cols-[1fr_14rem_8rem] md:gap-6"
							class:opacity-40={hovered && hovered.name !== cert.name}
						>
							<!-- Thumbnail untuk layar kecil (tidak ada hover) -->
							{#if cert.photo}
								<img
									src={cert.photo}
									alt=""
									loading="lazy"
									class="aspect-video w-20 shrink-0 border border-swiss-border object-contain md:hidden"
								/>
							{/if}

							<span class="min-w-0 flex-1">
								<span
									class="block text-lg leading-snug font-semibold text-swiss-ink transition-[color,translate] duration-200 group-hover:translate-x-2 group-hover:text-swiss-accent group-focus-visible:text-swiss-accent motion-reduce:transition-none md:text-2xl"
								>
									{cert.name}
								</span>
								<span class="mt-1 block text-sm text-swiss-muted md:hidden">
									{cert.issuer}, {cert.issuedAt}
								</span>
							</span>

							<span class="hidden text-sm text-swiss-muted md:block">{cert.issuer}</span>
							<span class="hidden text-right text-sm text-swiss-muted md:block">
								{cert.issuedAt}
							</span>
						</button>
					</li>
				{/each}
			</ul>

			<!-- Preview yang mengikuti kursor -->
			<div
				bind:this={previewEl}
				aria-hidden="true"
				class="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-video items-center justify-center border border-swiss-border bg-swiss-surface shadow-xl transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none md:flex md:w-80 lg:w-96"
				class:opacity-0={!hovered}
				style="transform: translate({x}px, {y}px)"
			>
				{#if hovered?.photo}
					<img src={hovered.photo} alt="" class="h-full w-full object-contain" />
				{:else if hovered}
					<span class="text-sm text-swiss-muted">{t.placeholder}</span>
				{/if}
			</div>
		</div>
	</div>

	<dialog
		bind:this={dialogEl}
		onclose={() => (closing = false)}
		oncancel={(e) => {
			e.preventDefault();
			close();
		}}
		onclick={(e) => e.target === dialogEl && close()}
		class:closing
		aria-labelledby="cert-dialog-title"
		class="m-auto w-[min(92vw,56rem)] border border-swiss-border bg-swiss-surface p-0 text-swiss-ink backdrop:bg-black/70"
	>
		{#if selected}
			<div class="p-4 sm:p-6">
				{#if selected.photo}
					<img
						src={selected.photo}
						alt={`Sertifikat ${selected.name}`}
						class="max-h-[65vh] w-full object-contain"
					/>
				{:else}
					<p class="py-16 text-center text-sm text-swiss-muted">{t.placeholder}</p>
				{/if}

				<h3 id="cert-dialog-title" class="mt-4 text-lg font-semibold">{selected.name}</h3>
				<p class="mt-1 text-sm text-swiss-muted">{selected.issuer}, {selected.issuedAt}</p>

				<div class="mt-5 flex flex-wrap items-center justify-between gap-4">
					{#if selected.url}
						<a
							href={selected.url}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 text-sm font-medium text-swiss-accent hover:underline"
						>
							{t.viewCredential}
							<ArrowUpRightIcon class="h-3.5 w-3.5" />
						</a>
					{/if}
					<button
						type="button"
						onclick={close}
						class="ml-auto cursor-pointer border border-swiss-border px-4 py-2 text-sm transition-colors hover:border-swiss-ink"
					>
						{i18n.lang === 'id' ? 'Tutup' : 'Close'}
					</button>
				</div>
			</div>
		{/if}
	</dialog>
</section>

<style>
	dialog[open] {
		animation: pop-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	dialog[open]::backdrop {
		animation: fade-in 260ms ease-out both;
	}
	dialog[open].closing {
		animation: pop-out 180ms ease-in both;
	}
	dialog[open].closing::backdrop {
		animation: fade-out 180ms ease-in both;
	}

	@keyframes pop-in {
		from {
			opacity: 0;
			transform: translateY(16px) scale(0.94);
		}
	}
	@keyframes pop-out {
		to {
			opacity: 0;
			transform: translateY(12px) scale(0.96);
		}
	}
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
	@keyframes fade-out {
		to {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		dialog[open],
		dialog[open]::backdrop {
			animation: none !important;
		}
	}
</style>