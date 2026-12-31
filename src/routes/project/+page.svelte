<script lang="ts">
	import { featuredProjects, localizeProject, projects } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import ArrowLeftIcon from '~icons/akar-icons/arrow-left';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';

	const t = $derived(translations[i18n.lang].project);

	const all = $derived(
		[...featuredProjects, ...projects.filter((p) => !p.featured)].map((p) =>
			localizeProject(p, i18n.lang)
		)
	);
</script>


<main class="mx-auto max-w-7xl px-6 pt-16 lg:pt-28">
	<a
		href="/#work"
		class="inline-flex items-center gap-2 text-xs font-medium text-swiss-muted transition-colors hover:text-swiss-accent"
		use:reveal={{ y: 10, duration: 0.5 }}
	>
		<ArrowLeftIcon />
		{t.backToProjects}
	</a>

	<section class="py-12 lg:py-16">
		<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<ScrollHeading title={t.catalogTitle} subtitle={t.catalogDescription} />
			</div>
			<span class="shrink-0 text-xs text-swiss-muted" use:reveal={{ y: 12, duration: 0.6 }}>
				{all.length} {t.totalSuffix}
			</span>
		</div>

		<div class="grid gap-6 md:grid-cols-2">
			{#each all as project, i (project.slug)}
				<article
					class="group flex flex-col overflow-hidden rounded-2xl border border-swiss-border bg-swiss-surface/40 transition-colors hover:border-swiss-ink/40"
					use:reveal={{ y: 20, duration: 0.7, delay: Math.min(i * 0.05, 0.2) }}
				>
					<div class="flex items-center justify-between gap-3 px-4 py-3 text-[11px] text-swiss-muted">
						<div class="flex items-center gap-3">
							<span class="text-swiss-accent">0{i + 1}</span>
							<span>{project.year}</span>
						</div>
						{#if project.status}
							<span class="rounded-full border border-swiss-border bg-swiss-bg px-2.5 py-0.5 font-medium text-swiss-ink/80">
								{t.statusLabels[project.status]}
							</span>
						{:else}
							<span class="rounded-full border border-swiss-border bg-swiss-bg px-2.5 py-0.5 font-medium text-swiss-muted">
								{project.client}
							</span>
						{/if}
					</div>

					<a href={`/project/${project.slug}`} class="relative block overflow-hidden bg-swiss-bg">
						{#if project.photo}
							<img
								src={project.photo}
								alt={`Preview ${project.title}`}
								loading="lazy"
								class="block aspect-2/1 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
							/>
						{:else}
							<div class="flex aspect-2/1 items-center justify-center text-xl text-swiss-muted">
								{project.title}
							</div>
						{/if}
						<div class="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/55 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
							<span class="text-xs font-medium text-white/90">{project.role}</span>
							<span class="inline-flex items-center gap-1 text-xs font-medium text-white">
								{t.viewDetails}
								<ArrowUpRightIcon class="h-3.5 w-3.5" />
							</span>
						</div>
					</a>

					<div class="flex flex-1 flex-col p-5">
						<div class="flex items-start justify-between gap-4">
							<div class="min-w-0">
								<h2 class="text-xl font-semibold tracking-tight text-swiss-ink">
									<a href={`/project/${project.slug}`} class="transition-colors hover:text-swiss-accent">
										{project.title}
									</a>
								</h2>
								<p class="mt-1 text-xs text-swiss-muted">{project.role}</p>
							</div>
							<span class="mt-1 shrink-0 text-[11px] text-swiss-muted">{project.year}</span>
						</div>

						<p class="mt-3 text-sm leading-relaxed text-swiss-muted">{project.summary}</p>

						{#if project.techStack?.length}
							<ul class="mt-4 flex flex-wrap gap-2">
								{#each project.techStack.slice(0, 5) as tech (tech)}
									<li class="rounded-full border border-swiss-border bg-swiss-bg/70 px-2.5 py-1 text-[11px] text-swiss-ink/85">
										{tech}
									</li>
								{/each}
								{#if project.techStack.length > 5}
									<li class="px-1 py-1 text-[11px] text-swiss-muted">+{project.techStack.length - 5}</li>
								{/if}
							</ul>
						{/if}

						<div class="mt-5 flex flex-wrap gap-3 pt-1">
							<a
								href={`/project/${project.slug}`}
								class="inline-flex items-center gap-1.5 rounded-full border border-swiss-ink bg-swiss-ink px-4 py-2 text-xs font-medium text-swiss-bg transition-colors hover:bg-transparent hover:text-swiss-ink"
							>
								{t.viewDetails}
								<ArrowUpRightIcon class="h-3.5 w-3.5" />
							</a>
							{#if project.demo}
								<a
									href={project.demo}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1.5 rounded-full border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-muted transition-colors hover:border-swiss-ink hover:text-swiss-ink"
								>
									{t.demoWebsite}
									<ArrowUpRightIcon class="h-3.5 w-3.5" />
								</a>
							{/if}
							{#if project.github}
								<a
									href={project.github}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1.5 rounded-full border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-muted transition-colors hover:border-swiss-ink hover:text-swiss-ink"
								>
									<GithubIcon class="h-3.5 w-3.5" />
									{t.github}
								</a>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<Footer />
</main>
