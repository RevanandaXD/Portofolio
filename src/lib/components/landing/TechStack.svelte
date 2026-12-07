<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].tech);

	const techCategories = $derived([
		{ label: t.categories.languages, items: aboutMe.techStack.languages },
		{ label: t.categories.frontend, items: aboutMe.techStack.frontend },
		{ label: t.categories.backend, items: aboutMe.techStack.backend },
		{ label: t.categories.database, items: aboutMe.techStack.database },
		{ label: t.categories.devops, items: aboutMe.techStack.devops },
		{ label: t.categories.tools, items: aboutMe.techStack.tools }
	]);
</script>

<section id="tech" class="scroll-mt-20 lg:scroll-mt-12">
	<div class="mt-20 border-t border-swiss-border pt-16">
		<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
					{t.title}
				</h2>
			</div>
			<span class="text-xs text-swiss-muted">{t.subtitle}</span>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each techCategories as category (category.label)}
				<div class="border border-swiss-border bg-swiss-surface/40 p-6">
					<h3 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{category.label}
					</h3>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each category.items as item (item)}
							<span
								class="border border-swiss-border bg-swiss-bg px-2.5 py-1 text-xs font-medium text-swiss-ink"
							>
								{item}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
