<script lang="ts">
	import Footer from '#lib/components/ui/Footer.svelte';
	import { projects } from '#lib/data/projects.ts';
</script>

<svelte:head>
	<title>Projects — Revananda Islami Pasha</title>
	<meta name="description" content="Selected projects and case studies by Revananda Islami Pasha." />
</svelte:head>

<main class="mx-auto max-w-5xl px-6 py-16 lg:py-28">
	<section>
		<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Projects</p>
		<h1 class="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-swiss-ink">
			Selected projects
		</h1>
		<p class="mt-4 max-w-2xl text-base leading-relaxed text-swiss-muted">
			A collection of projects I've built across web development, design, and product.
		</p>

		<div class="mt-12 grid gap-6 sm:grid-cols-2">
			{#each projects as project (project.slug)}
				<a
					href={`/project/${project.slug}`}
					class="group flex flex-col overflow-hidden border border-swiss-border bg-swiss-surface/50 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface"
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
							<div class="flex h-full w-full items-center justify-center text-xs tracking-widest text-swiss-muted uppercase">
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

						<span class="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink">
							View details
							<span class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
						</span>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<Footer />
</main>
