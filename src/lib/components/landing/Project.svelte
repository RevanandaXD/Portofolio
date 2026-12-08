<script lang="ts">
	import { projects, localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import Icon from '@iconify/svelte';

	const t = $derived(translations[i18n.lang].project);
	const localizedProjects = $derived(projects.map((p) => localizeProject(p, i18n.lang)));
</script>

<section id="work" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
		<div>
			<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
				{t.title}
			</h2>
		</div>
		<span class="text-xs text-swiss-muted">{projects.length} {t.countSuffix}</span>
	</div>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each localizedProjects as project, i (project.slug)}
			<article
				class="group relative flex flex-col overflow-hidden border border-swiss-border bg-swiss-surface/50 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface"
			>
				<div class="relative aspect-video overflow-hidden border-b border-swiss-border bg-swiss-bg">
					{#if project.photo}
						<img
							src={project.photo}
							alt={`Preview ${project.title}`}
							loading="lazy"
							decoding="async"
							class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
						/>
					{:else}
						<div
							class="absolute inset-0 bg-[linear-gradient(to_right,var(--color-swiss-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-swiss-border)_1px,transparent_1px)] bg-size-[24px_24px] opacity-40"
						></div>
						<div class="absolute inset-0 flex items-center justify-center">
							<span
								class="text-5xl font-semibold tracking-tight text-swiss-border select-none"
								aria-hidden="true"
							>
								{project.title.slice(0, 2).toUpperCase()}
							</span>
						</div>
					{/if}

					<span
						class="absolute top-3 left-3 border border-swiss-border bg-swiss-bg/80 px-2 py-0.5 text-[10px] font-medium tracking-wider text-swiss-muted backdrop-blur-sm"
					>
						{String(i + 1).padStart(2, '0')}
					</span>
				</div>

				<div class="flex flex-1 flex-col p-4">
					<div class="flex items-center justify-between gap-2 text-[11px] text-swiss-muted">
						<span class="truncate">{project.role}</span>
						<span class="shrink-0">{project.year}</span>
					</div>

					<h3
						class="mt-2 text-base leading-snug font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent"
					>
						{project.title}
					</h3>

					<p class="mt-1.5 line-clamp-2 text-xs leading-relaxed text-swiss-muted">
						{project.summary}
					</p>

					<div class="mt-3 flex flex-wrap gap-1.5">
						{#each project.deliverables.slice(0, 2) as tag (tag)}
							<span
								class="border border-swiss-border bg-swiss-bg px-1.5 py-0.5 text-[10px] font-medium text-swiss-ink"
							>
								{tag}
							</span>
						{/each}
					</div>

					<div class="mt-auto pt-4">
						<a
							href={`/project/${project.slug}`}
							class="inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink after:absolute after:inset-0"
						>
							<span>{t.viewDetails}</span>
							<Icon
								icon="akar-icons:arrow-right"
								class="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
							/>
						</a>

						{#if project.demo || project.github}
							<div class="relative z-10 mt-3 flex flex-wrap gap-2">
								{#if project.demo}
									<a
										href={project.demo}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex flex-1 items-center justify-center gap-1.5 border border-swiss-accent bg-swiss-accent px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap text-swiss-bg transition-colors hover:bg-swiss-accent/90"
										aria-label={`Buka demo website ${project.title}`}
									>
										<Icon icon="akar-icons:arrow-up-right" class="h-3 w-3" />
										<span>{t.demoWebsite}</span>
									</a>
								{/if}
								{#if project.github}
									<a
										href={project.github}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex flex-1 items-center justify-center gap-1.5 border border-swiss-border px-2.5 py-2 text-[11px] font-medium whitespace-nowrap text-swiss-muted transition-colors hover:border-swiss-ink hover:text-swiss-ink"
										aria-label={`Buka source code ${project.title}`}
									>
										<Icon icon="simple-icons:github" class="h-3 w-3" />
										<span>{t.github}</span>
									</a>
								{/if}
							</div>
						{/if}
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>
