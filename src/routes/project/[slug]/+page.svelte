<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ArrowLeftIcon from '~icons/akar-icons/arrow-left';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(translations[i18n.lang].project);
	const project = $derived(localizeProject(data.project, i18n.lang));
</script>

<svelte:head>
	<title>{data.project.title} — {aboutMe.name}</title>
	<meta name="description" content={data.project.summary} />
</svelte:head>

<article class="relative z-50 mx-auto max-w-7xl px-6 py-14 lg:px-14 lg:py-20">
	<div class="mb-12">
		<a
			href="/project"
			class="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-swiss-muted transition-colors hover:text-swiss-ink"
		>
			<ArrowLeftIcon />
			<span>{t.backToProjects}</span>
		</a>
	</div>

	<!-- Project Header -->
	<header class="border-b border-swiss-border pb-10">
		<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.detailEyebrow}</p>

		<h1
			class="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-swiss-ink"
		>
			{data.project.title}
		</h1>

		<p class="mt-4 max-w-2xl text-base leading-relaxed text-swiss-muted">
			{project.summary}
		</p>

		<!-- Metadata Grid -->
		<div class="mt-10 grid grid-cols-2 gap-6 border-t border-swiss-border pt-6 sm:grid-cols-3">
			<div>
				<p class="text-xs text-swiss-muted">{t.client}</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{project.client}</p>
			</div>
			<div>
				<p class="text-xs text-swiss-muted">{t.role}</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{project.role}</p>
			</div>
			<div>
				<p class="text-xs text-swiss-muted">{t.year}</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{data.project.year}</p>
			</div>
		</div>

		{#if data.project.demo || data.project.github}
			<div class="mt-8 flex flex-wrap gap-3">
				{#if data.project.demo}
					<a
						href={data.project.demo}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 bg-swiss-accent px-4 py-2 text-xs font-medium text-swiss-bg transition-opacity hover:opacity-90"
					>
						<span>{t.visitWebsite}</span>
						<ArrowUpRightIcon class="h-4 w-4" />
					</a>
				{/if}

				{#if data.project.github}
					<a
						href={data.project.github}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
					>
						<GithubIcon class="h-4 w-4" />
						<span>{t.sourceCode}</span>
					</a>
				{/if}
			</div>
		{/if}
	</header>

	<div class="my-12 overflow-hidden border border-swiss-border bg-swiss-surface/60">
		{#if data.project.photo}
			<img
				src={data.project.photo}
				alt={`Tangkapan layar ${data.project.title}`}
				class="block h-auto w-full"
				loading="eager"
			/>
		{:else}
			<div class="flex aspect-video items-center justify-center">
				<span class="text-xs tracking-widest text-swiss-muted uppercase">
					Visual Preview — {data.project.title}
				</span>
			</div>
		{/if}
	</div>

	<!-- Problem & Solution -->
	<section class="border-y border-swiss-border py-12">
		<div class="grid gap-10 md:grid-cols-2 md:gap-14">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-muted uppercase">Problem</p>
				<p class="mt-4 text-[15px] leading-7 text-swiss-muted">
					{data.project.problem}
				</p>
			</div>

			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Solution</p>
				<p class="mt-4 text-[15px] leading-7 text-swiss-ink">
					{data.project.solution}
				</p>
			</div>
		</div>
	</section>

	<!-- Project Story & Deliverables -->
	<div class="grid gap-12 border-b border-swiss-border py-12 md:grid-cols-12 md:gap-16">
		<div class="space-y-10 md:col-span-7">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-muted uppercase">Overview</p>
				<p class="mt-4 text-[15px] leading-7 text-swiss-muted">
					{data.project.overview}
				</p>
			</div>

			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-muted uppercase">Highlights</p>
				<ul class="mt-4 space-y-3">
					{#each data.project.highlights as point (point)}
						<li class="flex items-start gap-3 text-[15px] leading-7 text-swiss-muted">
							<span class="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-swiss-accent"></span>
							<span>{point}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<aside class="space-y-10 md:col-span-5">
			{#if data.project.techStack?.length}
				<div>
					<p class="text-xs font-medium tracking-[0.18em] text-swiss-muted uppercase">Tech Stack</p>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each data.project.techStack as tech (tech)}
							<span
								class="border border-swiss-border bg-swiss-bg px-2.5 py-1 text-xs font-medium text-swiss-ink"
							>
								{tech}
							</span>
						{/each}
					</div>
				</div>
			{/if}

			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-muted uppercase">Deliverables</p>
				<ul class="mt-4 space-y-2">
					{#each data.project.deliverables as item (item)}
						<li class="text-sm leading-6 text-swiss-ink">{item}</li>
					{/each}
				</ul>
			</div>
		</aside>
	</div>

	<!-- Next Project -->
	<div class="mt-12 flex items-center justify-between">
		<div>
			<p class="text-xs text-swiss-muted">Next Project</p>
			<a
				href={`/project/${data.nextProject.slug}`}
				class="mt-1 inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-swiss-ink transition-colors hover:text-swiss-accent"
			>
				<span>{data.nextProject.title}</span>
				<span>&rarr;</span>
			</a>
		</div>

		<a
			href="/project"
			class="border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
		>
			All Projects
		</a>
	</div>
</article>
