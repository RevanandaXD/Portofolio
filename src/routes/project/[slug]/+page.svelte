<script lang="ts">
	import { localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ArrowLeftIcon from '~icons/akar-icons/arrow-left';
	import ArrowRightIcon from '~icons/akar-icons/arrow-right';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(translations[i18n.lang].project);
	const project = $derived(localizeProject(data.project, i18n.lang));
	const next = $derived(localizeProject(data.nextProject, i18n.lang));

	const labels = $derived(
		i18n.lang === 'id'
			? {
					problem: 'Masalah',
					solution: 'Solusi',
					overview: 'Gambaran umum',
					highlights: 'Sorotan',
					stack: 'Teknologi',
					deliverables: 'Hasil kerja',
					next: 'Project berikutnya'
				}
			: {
					problem: 'Problem',
					solution: 'Solution',
					overview: 'Overview',
					highlights: 'Highlights',
					stack: 'Tech stack',
					deliverables: 'Deliverables',
					next: 'Next project'
				}
	);

	const meta = $derived([
		{ label: t.client, value: project.client },
		{ label: t.role, value: project.role },
		{ label: t.year, value: project.year }
	]);

	const sections = $derived([
		{ title: labels.overview, body: project.overview },
		{ title: labels.problem, body: project.problem },
		{ title: labels.solution, body: project.solution }
	]);

	const headingClass = 'text-sm font-semibold text-swiss-ink';
	const buttonClass =
		'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-[opacity,border-color]';
</script>

<svelte:head>
	<meta name="description" content={project.summary} />
</svelte:head>

<article class="relative z-50 mx-auto max-w-6xl px-6 py-12 lg:py-20">
	<a
		href="/#work"
		class="inline-flex items-center gap-2 text-xs font-medium text-swiss-muted transition-colors hover:text-swiss-accent"
	>
		<ArrowLeftIcon />
		{t.backToProjects}
	</a>

	<header class="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
		<div>
			<h1
				class="text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-swiss-ink"
			>
				{project.title}
			</h1>
			<p class="mt-4 max-w-2xl text-base leading-relaxed text-swiss-muted">{project.summary}</p>
		</div>

		{#if project.demo || project.github}
			<div class="flex shrink-0 flex-wrap gap-3">
				{#if project.demo}
					<a
						href={project.demo}
						target="_blank"
						rel="noopener noreferrer"
						class="{buttonClass} bg-swiss-accent text-swiss-bg hover:opacity-90"
					>
						{t.visitWebsite}
						<ArrowUpRightIcon class="h-4 w-4" />
					</a>
				{/if}
				{#if project.github}
					<a
						href={project.github}
						target="_blank"
						rel="noopener noreferrer"
						class="{buttonClass} border border-swiss-border text-swiss-ink hover:border-swiss-ink"
					>
						<GithubIcon class="h-4 w-4" />
						{t.sourceCode}
					</a>
				{/if}
			</div>
		{/if}
	</header>

	{#if project.photo}
		<img
			src={project.photo}
			alt={`Preview ${project.title}`}
			class="mt-10 block h-auto w-full border border-swiss-border"
		/>
	{/if}

	<div class="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
		<!-- Info ringkas -->
		<aside class="lg:col-span-4">
			<div class="space-y-8 lg:sticky lg:top-24">
				<dl class="border-t border-swiss-border">
					{#each meta as item (item.label)}
						<div class="flex justify-between gap-4 border-b border-swiss-border py-3 text-sm">
							<dt class="text-swiss-muted">{item.label}</dt>
							<dd class="text-right font-medium text-swiss-ink">{item.value}</dd>
						</div>
					{/each}
				</dl>

				{#if project.techStack?.length}
					<div>
						<h2 class={headingClass}>{labels.stack}</h2>
						<ul class="mt-3 flex flex-wrap gap-2">
							{#each project.techStack as tech (tech)}
								<li class="border border-swiss-border px-2.5 py-1 text-xs text-swiss-ink">
									{tech}
								</li>
							{/each}
						</ul>
					</div>
				{/if}

				{#if project.deliverables?.length}
					<div>
						<h2 class={headingClass}>{labels.deliverables}</h2>
						<ul class="mt-3 space-y-1.5 text-sm text-swiss-muted">
							{#each project.deliverables as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		</aside>

		<!-- Cerita project -->
		<div class="max-w-prose space-y-10 lg:col-span-8">
			{#each sections as section (section.title)}
				{#if section.body}
					<section>
						<h2 class={headingClass}>{section.title}</h2>
						<p class="mt-3 text-[15px] leading-7 text-swiss-muted">{section.body}</p>
					</section>
				{/if}
			{/each}

			{#if project.highlights?.length}
				<section>
					<h2 class={headingClass}>{labels.highlights}</h2>
					<ul class="mt-3 space-y-2">
						{#each project.highlights as point (point)}
							<li class="flex gap-3 text-[15px] leading-7 text-swiss-muted">
								<span class="mt-3 h-1 w-1 shrink-0 bg-swiss-accent"></span>
								{point}
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</div>
	</div>

	<a
		href={`/project/${next.slug}`}
		class="group mt-20 flex items-center justify-between gap-4 border-y border-swiss-border py-8"
	>
		<span>
			<span class="block text-xs text-swiss-muted">{labels.next}</span>
			<span
				class="mt-1 block text-2xl font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent"
			>
				{next.title}
			</span>
		</span>
		<ArrowRightIcon
			class="h-6 w-6 shrink-0 text-swiss-muted transition-transform group-hover:translate-x-1"
		/>
	</a>
</article>
