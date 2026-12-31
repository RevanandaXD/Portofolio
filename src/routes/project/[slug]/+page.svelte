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
					screenshots: 'Tangkapan layar',
					stack: 'Teknologi',
					deliverables: 'Hasil kerja',
					next: 'Project berikutnya'
				}
			: {
					problem: 'Problem',
					solution: 'Solution',
					overview: 'Overview',
					highlights: 'Highlights',
					screenshots: 'Screenshots',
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

	const shots = $derived(project.screenshots ?? []);
	let preview = $state<number | null>(null);

	function closePreview() {
		preview = null;
	}

	function step(delta: number) {
		if (preview === null || shots.length < 2) return;
		preview = (preview + delta + shots.length) % shots.length;
	}

	function onKeydown(event: KeyboardEvent) {
		if (preview === null) return;
		if (event.key === 'Escape') closePreview();
		if (event.key === 'ArrowLeft') step(-1);
		if (event.key === 'ArrowRight') step(1);
	}
</script>

<svelte:window onkeydown={onKeydown} />

<svelte:head>
	<meta name="description" content={project.summary} />
</svelte:head>

<article class="relative z-50 mx-auto max-w-6xl px-6 py-12 lg:py-20">
	<a
		href="/project"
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
						class="{buttonClass} bg-swiss-accent text-white hover:opacity-90"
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
				<dl class="space-y-3">
					{#each meta as item (item.label)}
						<div class="flex justify-between gap-4 py-1 text-sm">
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

	{#if shots.length}
		<section class="mt-16">
			<h2 class={headingClass}>{labels.screenshots}</h2>
			<div class="mt-4 grid gap-4 sm:grid-cols-2">
				{#each shots as shot, i (shot)}
					<button
						type="button"
						onclick={() => (preview = i)}
						aria-label={`${labels.screenshots}: ${project.title} ${i + 1}`}
						class="group block cursor-zoom-in overflow-hidden border border-swiss-border bg-swiss-surface text-left transition-colors hover:border-swiss-ink"
					>
						<img
							src={shot}
							alt={`${project.title} screenshot ${i + 1}`}
							loading="lazy"
							class="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
						/>
					</button>
				{/each}
			</div>
		</section>
	{/if}

	<a
		href={`/project/${next.slug}`}
		class="group mt-20 flex items-center justify-between gap-4 py-8"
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

{#if preview !== null && shots[preview]}
	<div class="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8">
		<button
			type="button"
			class="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm"
			aria-label="Close preview"
			onclick={closePreview}
		></button>
		<div
			class="relative flex max-h-full max-w-5xl flex-col items-center gap-3"
			role="dialog"
			aria-modal="true"
			aria-label={`${labels.screenshots}: ${project.title}`}
			tabindex="-1"
		>
			<div class="flex w-full items-center justify-between text-xs text-white/80">
				<span>{preview + 1} / {shots.length}</span>
				<button
					type="button"
					onclick={closePreview}
					aria-label="Close"
					class="rounded-full border border-white/30 px-3 py-1 transition-colors hover:border-white hover:text-white"
				>
					✕
				</button>
			</div>

			<img
				src={shots[preview]}
				alt={`${project.title} screenshot ${preview + 1}`}
				class="max-h-[calc(100vh-8rem)] max-w-full border border-white/20 object-contain"
			/>

			{#if shots.length > 1}
				<div class="flex items-center gap-3">
					<button
						type="button"
						onclick={() => step(-1)}
						aria-label="Previous"
						class="rounded-full border border-white/30 px-4 py-1.5 text-xs text-white transition-colors hover:border-white"
					>
						<ArrowLeftIcon class="h-3.5 w-3.5" />
					</button>
					<button
						type="button"
						onclick={() => step(1)}
						aria-label="Next"
						class="rounded-full border border-white/30 px-4 py-1.5 text-xs text-white transition-colors hover:border-white"
					>
						<ArrowRightIcon class="h-3.5 w-3.5" />
					</button>
				</div>
			{/if}
		</div>
	</div>
{/if}
