<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.project.title} — {aboutMe.name}</title>
	<meta name="description" content={data.project.summary} />
</svelte:head>

<article class="mx-auto max-w-4xl px-6 py-14 lg:px-14 lg:py-20">
	<div class="mb-12">
		<a
			href="/project"
			class="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-swiss-muted transition-colors hover:text-swiss-ink"
		>
			<span>&larr;</span>
			<span>Back to Projects</span>
		</a>
	</div>

	<!-- Project Header -->
	<header class="border-b border-swiss-border pb-10">
		<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Project Detail</p>

		<h1
			class="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-swiss-ink"
		>
			{data.project.title}
		</h1>

		<p class="mt-4 max-w-2xl text-base leading-relaxed text-swiss-muted">
			{data.project.summary}
		</p>

		<!-- Metadata Grid -->
		<div class="mt-10 grid grid-cols-2 gap-6 border-t border-swiss-border pt-6 sm:grid-cols-3">
			<div>
				<p class="text-xs text-swiss-muted">Client</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{data.project.client}</p>
			</div>
			<div>
				<p class="text-xs text-swiss-muted">Role</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{data.project.role}</p>
			</div>
			<div>
				<p class="text-xs text-swiss-muted">Year</p>
				<p class="mt-1 text-sm font-medium text-swiss-ink">{data.project.year}</p>
			</div>
		</div>
	</header>

	<div class="my-12 overflow-hidden border border-swiss-border bg-swiss-surface/60">
		{#if data.project.photo}
			<img
				src={data.project.photo}
				alt={data.project.title}
				class="h-full w-full object-cover"
			/>
		{:else}
			<div class="flex aspect-video items-center justify-center">
				<span class="text-xs tracking-widest text-swiss-muted uppercase">
					Visual Preview — {data.project.title}
				</span>
			</div>
		{/if}
	</div>

	<!-- Project Story & Deliverables -->
	<div class="grid gap-12 border-b border-swiss-border pb-16 md:grid-cols-12">
		<div class="space-y-6 md:col-span-7">
			<h2 class="text-lg font-semibold tracking-tight text-swiss-ink">Overview</h2>
			<p class="text-base leading-relaxed text-swiss-muted">
				{data.project.overview}
			</p>

			<div class="pt-2">
				<h3 class="text-sm font-semibold text-swiss-ink">Highlights</h3>
				<ul class="mt-3 space-y-2.5">
					{#each data.project.highlights as point (point)}
						<li class="flex items-start gap-3 text-sm leading-relaxed text-swiss-muted">
							<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-swiss-accent"></span>
							<span>{point}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<aside class="md:col-span-5">
			<div class="border border-swiss-border bg-swiss-surface/40 p-6">
				<h3 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">Deliverables</h3>
				<ul class="mt-4 space-y-2.5">
					{#each data.project.deliverables as item (item)}
						<li
							class="border-b border-swiss-border/60 pb-2 text-sm text-swiss-ink last:border-b-0 last:pb-0"
						>
							{item}
						</li>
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
