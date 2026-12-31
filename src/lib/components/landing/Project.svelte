<script lang="ts">
	import { featuredProjects, localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';

	const t = $derived(translations[i18n.lang].project);
	const all = $derived(featuredProjects.map((p) => localizeProject(p, i18n.lang)));

	let active = $state(0);

	function spy(index: number) {
		return (node: HTMLElement) => {
			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting) active = index;
				},
				{ rootMargin: '-50% 0px -50% 0px' } 
			);
			observer.observe(node);
			return () => observer.disconnect();
		};
	}

	const linkClass =
		'relative z-10 inline-flex items-center gap-1.5 text-sm text-swiss-muted transition-colors hover:text-swiss-accent';
</script>

<section id="work" class="scroll-mt-24 py-20 lg:py-24">
	<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<ScrollHeading title={t.title} subtitle={t.subtitle} />
		<span class="shrink-0 text-xs text-swiss-muted" use:reveal={{ y: 12, duration: 0.6 }}>
			{featuredProjects.length} {t.countSuffix}
		</span>
	</div>

	<div class="lg:grid lg:grid-cols-12 lg:gap-10">
		<div class="hidden lg:col-span-7 lg:block">
			<div class="sticky top-24">
				<div
					class="grid border border-swiss-border"
					use:reveal={{ y: 24, duration: 0.85, delay: 0.08 }}
				>
					{#each all as project, i (project.slug)}
						<div
							class={[
								'col-start-1 row-start-1 bg-swiss-bg transition-[clip-path] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none',
								active === i
									? 'delay-300 duration-500 [clip-path:inset(0_0_0_0)]'
									: 'delay-0 duration-300 [clip-path:inset(50%_0_50%_0)]'
							]}
							aria-hidden={active !== i}
						>
							{#if project.photo}
								<img
									src={project.photo}
									alt={`Preview ${project.title}`}
									class="block aspect-2/1 w-full object-cover"
								/>
							{:else}
								<div class="flex aspect-2/1 items-center justify-center text-2xl text-swiss-muted">
									{project.title}
								</div>
							{/if}
						</div>
					{/each}
				</div>

				{#if all[active]}
					<p class="mt-4 w-full text-sm leading-relaxed text-swiss-muted">
						{all[active].summary}
					</p>
					{#if all[active].techStack?.length}
						<ul class="mt-4 flex flex-wrap gap-2">
							{#each all[active].techStack as tech (tech)}
								<li class="border border-swiss-border px-2.5 py-1 text-xs text-swiss-ink">
									{tech}
								</li>
							{/each}
						</ul>
					{/if}
				{/if}
			</div>
		</div>
		<ul
			class="space-y-2 lg:col-span-5"
			use:reveal={{ y: 20, duration: 0.8, delay: 0.1, amount: 0.05 }}
		>
			{#each all as project, i (project.slug)}
				<li
					{@attach spy(i)}
					class="relative rounded-2xl p-4 transition-colors duration-200 {active === i
						? 'lg:bg-swiss-surface/70'
						: ''}"
					onpointerenter={() => (active = i)}
					onfocusin={() => (active = i)}
				>
					{#if project.photo}
						<img
							src={project.photo}
							alt=""
							loading="lazy"
							class="mb-3 block aspect-2/1 w-full border border-swiss-border object-cover lg:hidden"
						/>
					{/if}

					<div class="flex items-baseline justify-between gap-4">
						<h3
							class={[
								'text-xl font-semibold tracking-tight transition-[color,translate] duration-300 motion-reduce:transition-none',
								active === i ? 'text-swiss-accent lg:translate-x-2' : 'text-swiss-ink'
							]}
						>
							<a href={`/project/${project.slug}`} class="after:absolute after:inset-0">
								{project.title}
							</a>
						</h3>
						<span class="text-xs text-swiss-muted">{project.year}</span>
					</div>

					<p class="mt-1 text-xs text-swiss-muted">{project.role}</p>

					<div class="mt-3 flex flex-wrap gap-5">
						{#if project.demo}
							<a href={project.demo} target="_blank" rel="noopener noreferrer" class={linkClass}>
								{t.demoWebsite}
								<ArrowUpRightIcon class="h-3.5 w-3.5" />
							</a>
						{/if}
						{#if project.github}
							<a href={project.github} target="_blank" rel="noopener noreferrer" class={linkClass}>
								<GithubIcon class="h-3.5 w-3.5" />
								{t.github}
							</a>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>

	<div class="mt-10 flex justify-end" use:reveal={{ y: 10, duration: 0.6 }}>
		<a
			href="/project"
			class="group inline-flex items-center gap-2 rounded-full border border-swiss-border px-5 py-2.5 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
		>
			{t.viewAll}
			<ArrowUpRightIcon
				class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			/>
		</a>
	</div>
</section>
