<script lang="ts">
	import { experiences } from '#lib/data/experience.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';

	const t = $derived(translations[i18n.lang].experience);
	const items = $derived(experiences[i18n.lang]);
</script>

<section id="experience" class="scroll-mt-24 py-20 lg:py-24">
	<ScrollHeading title={t.title} subtitle={t.subtitle} class="mb-10 max-w-4xl lg:mb-12" />

	<ol class="mt-10 space-y-10">
		{#each items as item (item.projectSlug)}
			<li use:reveal={{ y: 16, duration: 0.65 }}>
				<div class="grid gap-4 md:grid-cols-12 md:gap-8">
					<div class="flex flex-wrap items-center gap-x-3 gap-y-2 md:col-span-4 md:flex-col md:items-start">
						<span class="text-sm font-medium text-swiss-ink">{item.period}</span>
						<span
							class="inline-flex rounded-full border border-swiss-border px-2.5 py-0.5 text-[11px] font-medium text-swiss-muted"
						>
							{item.type === 'client' ? t.clientLabel : t.teamLabel}
						</span>
					</div>

					<div class="max-w-2xl md:col-span-8">
						<h3 class="text-lg font-semibold tracking-tight text-swiss-ink">{item.role}</h3>
						<p class="mt-1 text-sm text-swiss-muted">{item.organization}</p>
						<p class="mt-4 text-[15px] leading-relaxed text-swiss-muted">{item.summary}</p>

						<div class="mt-5">
							<p class="text-xs font-semibold tracking-[0.08em] text-swiss-ink uppercase">
								{t.contributionsLabel}
							</p>
							<ul class="mt-2.5 space-y-1.5">
								{#each item.contributions as contribution (contribution)}
									<li class="flex gap-3 text-sm leading-relaxed text-swiss-muted">
										<span class="mt-2 h-1 w-1 shrink-0 bg-swiss-accent" aria-hidden="true"></span>
										<span>{contribution}</span>
									</li>
								{/each}
							</ul>
						</div>

						<a
							href={`/project/${item.projectSlug}`}
							class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-swiss-ink transition-colors hover:text-swiss-accent"
						>
							{t.viewProject}
							<ArrowUpRightIcon class="h-3.5 w-3.5" />
						</a>
					</div>
				</div>
			</li>
		{/each}
	</ol>
</section>
