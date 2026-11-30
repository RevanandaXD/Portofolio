<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';

	const techCategories = [
		{ label: 'Languages', items: aboutMe.techStack.languages },
		{ label: 'Frontend', items: aboutMe.techStack.frontend },
		{ label: 'Backend', items: aboutMe.techStack.backend },
		{ label: 'Database', items: aboutMe.techStack.database },
		{ label: 'DevOps', items: aboutMe.techStack.devops },
		{ label: 'Tools', items: aboutMe.techStack.tools }
	];
</script>

<section id="tech" class="scroll-mt-20 lg:scroll-mt-12">
	<div class="mt-20 border-t border-swiss-border pt-16">
		<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Tech Stack</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
					Tools &amp; Technologies
				</h2>
			</div>
			<span class="text-xs text-swiss-muted">Daily drivers for building &amp; shipping</span>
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
