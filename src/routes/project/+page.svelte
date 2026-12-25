<script lang="ts">
	import Footer from '#lib/components/layout/Footer.svelte';
	import { projects, localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ArrowRightIcon from '~icons/akar-icons/arrow-right';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';

	const t = $derived(translations[i18n.lang].project);
	const localizedProjects = $derived(projects.map((p) => localizeProject(p, i18n.lang)));
</script>

<svelte:head>
	<title>Projects — Revananda Islami Pasha</title>
	<meta
		name="description"
		content="Selected projects and case studies by Revananda Islami Pasha."
	/>
</svelte:head>

<main class="relative z-50 mx-auto max-w-7xl px-6 py-16 lg:py-28">
	<section>
		<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
		<h1
			class="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-swiss-ink"
		>
			{t.listTitle}
		</h1>
		<p class="mt-4 max-w-2xl text-base leading-relaxed text-swiss-muted">
			{t.listDescription}
		</p>

		<div class="mt-12 grid gap-6 sm:grid-cols-3">
			{#each localizedProjects as project (project.slug)}
				<article
					class="group relative flex flex-col overflow-hidden border border-swiss-border bg-swiss-surface/50 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface"
				>
					<div class="aspect-video overflow-hidden border-b border-swiss-border bg-swiss-bg/60">
						{#if project.photo}
							<img
								src={project.photo}
								alt={project.title}
								class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
								loading="lazy"
							/>
						{:else}
							<div
								class="flex h-full w-full items-center justify-center text-xs tracking-widest text-swiss-muted uppercase"
							>
								Preview
							</div>
						{/if}
					</div>

					<div class="flex flex-1 flex-col justify-between p-6">
						<div>
							<div class="flex items-center justify-between text-xs text-swiss-muted">
								<span>{project.role}</span>
								<span>{project.year}</span>
							</div>

							<h2
								class="mt-4 text-lg font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent"
							>
								{project.title}
							</h2>

							<p class="mt-2 text-sm leading-relaxed text-swiss-muted">
								{project.summary}
							</p>
						</div>

						<div
							class="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-swiss-border pt-4"
						>
							<a
								href={`/project/${project.slug}`}
								class="inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink after:absolute after:inset-0"
							>
								<span>View details</span>
								<ArrowRightIcon
									class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
								/>
							</a>

							{#if project.demo || project.github}
								<div class="relative z-10 flex items-center gap-4">
									{#if project.demo}
										<a
											href={project.demo}
											target="_blank"
											rel="noopener noreferrer"
											class="inline-flex items-center gap-1 text-xs font-medium text-swiss-muted transition-colors hover:text-swiss-accent"
										>
											<span>{t.visitWebsite}</span>
											<span class="sr-only">— {project.title} (opens in new tab)</span>
											<ArrowUpRightIcon class="h-3.5 w-3.5" />
										</a>
									{/if}
									{#if project.github}
										<a
											href={project.github}
											target="_blank"
											rel="noopener noreferrer"
											class="inline-flex items-center gap-1 text-xs font-medium text-swiss-muted transition-colors hover:text-swiss-accent"
										>
											<GithubIcon class="h-3.5 w-3.5" />
											<span>{t.github}</span>
											<span class="sr-only">— {project.title} (opens in new tab)</span>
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

	<Footer />
</main>
