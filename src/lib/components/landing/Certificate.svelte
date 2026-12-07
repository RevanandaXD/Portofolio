<script lang="ts">
	import { certificates } from '#lib/data/certificate.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import Icon from '@iconify/svelte';

	const t = $derived(translations[i18n.lang].certificates);
</script>

<section id="certificates" class="scroll-mt-20 lg:scroll-mt-12">
	<div class="mt-20 border-t border-swiss-border pt-16">
		<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">
					{t.eyebrow}
				</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
					{t.title}
				</h2>
			</div>
			<span class="text-xs text-swiss-muted">{certificates.length} {t.countSuffix}</span>
		</div>

		<div class="grid gap-4 lg:grid-cols-2">
			{#each certificates as cert (cert.name)}
				<article
					class="group flex overflow-hidden border border-swiss-border bg-swiss-surface/50 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface"
				>
					<div
						class="flex w-28 shrink-0 items-center justify-center border-r border-swiss-border bg-swiss-bg/60 p-2 sm:w-36"
					>
						{#if cert.photo}
							<img
								src={cert.photo}
								alt={`Sertifikat ${cert.name}`}
								class="h-full max-h-24 w-full object-contain"
								loading="lazy"
							/>
						{:else}
							<div
								class="flex h-20 w-full items-center justify-center text-[10px] tracking-widest text-swiss-muted uppercase"
							>
								{t.placeholder}
							</div>
						{/if}
					</div>

					<div class="flex min-w-0 flex-1 flex-col justify-center p-4">
						<div class="flex items-center justify-between gap-3 text-[11px] text-swiss-muted">
							<span class="truncate">{cert.issuer}</span>
							<span class="shrink-0">{cert.issuedAt}</span>
						</div>

						<h3
							class="mt-2 text-sm font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent"
						>
							{cert.name}
						</h3>

						{#if cert.tags?.length}
							<div class="mt-3 flex flex-wrap gap-1.5">
								{#each cert.tags.slice(0, 3) as tag (tag)}
									<span
										class="border border-swiss-border bg-swiss-bg px-2 py-0.5 text-[10px] font-medium text-swiss-ink"
									>
										{tag}
									</span>
								{/each}
							</div>
						{/if}

						{#if cert.url}
							<a
								href={cert.url}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink"
							>
								<span>{t.viewCredential}</span>
								<Icon icon="akar-icons:arrow-up-right" class="h-3.5 w-3.5" />
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
