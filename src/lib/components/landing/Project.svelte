<script lang="ts">
	import { projects } from '#lib/data/projects.ts';
</script>

<section id="work" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex items-baseline justify-between">
		<h2 class="text-2xl font-semibold tracking-tight text-swiss-ink">Selected Work</h2>
		<span class="text-xs text-swiss-muted">2024 — 2026</span>
	</div>

	<div class="grid gap-6 sm:grid-cols-2">
		{#each projects as project (project.slug)}
			<a
				href={`/work/${project.slug}`}
				class="group flex flex-col justify-between border border-swiss-border bg-swiss-surface/50 p-6 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface"
			>
				<div>
					<div class="flex items-center justify-between text-xs text-swiss-muted">
						<span>{project.role}</span>
						<span>{project.year}</span>
					</div>

					<h3
						class="mt-4 text-lg font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent"
					>
						{project.title}
					</h3>

					<p class="mt-2 text-sm leading-relaxed text-swiss-muted">
						{project.summary}
					</p>
				</div>

				<span class="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink">
					View details
					<span class="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
				</span>
			</a>
		{/each}
	</div>
</section>
