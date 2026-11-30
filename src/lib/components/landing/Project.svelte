<script lang="ts">
	import { projects } from '#lib/data/projects.ts';
</script>

<section id="work" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
		<div>
			<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Project</p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
				Projects &amp; Experiments
			</h2>
		</div>
		<span class="text-xs text-swiss-muted">{projects.length} selected projects</span>
	</div>

	<div class="grid gap-6 sm:grid-cols-2">
		{#each projects as project, i (project.slug)}
			{@const featured = i === 0}
			<a
				href={`/project/${project.slug}`}
				class="group flex flex-col overflow-hidden border border-swiss-border bg-swiss-surface/50 transition-colors hover:border-swiss-ink/40 hover:bg-swiss-surface {featured
					? 'sm:col-span-2 md:flex-row'
					: ''}"
			>
				<div
					class="relative aspect-video overflow-hidden border-b border-swiss-border bg-swiss-bg {featured
						? 'md:aspect-auto md:w-1/2 md:border-r md:border-b-0'
						: ''}"
				>
					{#if project.photo}
						<img
							src={project.photo}
							alt={`Preview ${project.title}`}
							loading="lazy"
							decoding="async"
							class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none"
						/>
					{:else}
						<div
							class="absolute inset-0 bg-[linear-gradient(to_right,var(--color-swiss-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-swiss-border)_1px,transparent_1px)] bg-size-[24px_24px] opacity-40"
						></div>
						<div class="absolute inset-0 flex items-center justify-center">
							<span
								class="text-6xl font-semibold tracking-tight text-swiss-border select-none"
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

				<!-- Konten -->
				<div class="flex flex-1 flex-col justify-between p-6 {featured ? 'md:p-8' : ''}">
					<div>
						<div class="flex items-center justify-between text-xs text-swiss-muted">
							<span>{project.role}</span>
							<span>{project.year}</span>
						</div>

						<h3
							class="mt-4 font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent {featured
								? 'text-2xl'
								: 'text-lg'}"
						>
							{project.title}
						</h3>

						<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-swiss-muted">
							{project.summary}
						</p>

						<div class="mt-4 flex flex-wrap gap-2">
							{#each project.deliverables.slice(0, 3) as tag (tag)}
								<span
									class="border border-swiss-border bg-swiss-bg px-2 py-0.5 text-[11px] font-medium text-swiss-ink"
								>
									{tag}
								</span>
							{/each}
						</div>
					</div>

					<span class="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-swiss-ink">
						View details
						<span class="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
					</span>
				</div>
			</a>
		{/each}
	</div>
</section>