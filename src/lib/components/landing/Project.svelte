<script lang="ts">
	import { projects, localizeProject } from '#lib/data/projects.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';
	import GithubIcon from '~icons/simple-icons/github';

	const t = $derived(translations[i18n.lang].project);
	const all = $derived(projects.map((p) => localizeProject(p, i18n.lang)));
	const featured = $derived(all.slice(0, 3));
	const others = $derived(all.slice(3));

	function stack(node: HTMLElement) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		function update() {
			const cards = [...node.children] as HTMLElement[];
			cards.forEach((card, i) => {
				const next = cards[i + 1];
				if (!next) return;
				const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
				const covered = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1);
				const inner = card.firstElementChild as HTMLElement;
				inner.style.transform = `scale(${1 - covered * 0.05})`;
				inner.style.filter = `brightness(${1 - covered * 0.45})`;
			});
		}

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}

	const linkClass =
		'relative z-10 inline-flex items-center gap-1.5 text-sm text-swiss-muted transition-colors hover:text-swiss-accent';
</script>

{#snippet links(project: (typeof all)[number])}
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
{/snippet}

<section id="work" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
		<div>
			<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">{t.title}</h2>
		</div>
		<span class="text-xs text-swiss-muted">{projects.length} {t.countSuffix}</span>
	</div>

	<div {@attach stack}>
		{#each featured as project, i (project.slug)}
			<div class="sticky mb-10" style:top="{5 + i * 1.25}rem">
				<article
					class="grid origin-top overflow-hidden border border-swiss-border bg-swiss-bg lg:h-92 lg:grid-cols-8"
				>
					<div class="flex flex-col p-6 lg:col-span-3 lg:p-8">
						<p class="text-xs text-swiss-muted">{project.role}, {project.year}</p>
						<h3 class="mt-3 text-3xl font-semibold tracking-tight text-swiss-ink lg:text-4xl">
							<a href={`/project/${project.slug}`} class="after:absolute after:inset-0">
								{project.title}
							</a>
						</h3>
						<p class="mt-4 line-clamp-4 text-sm leading-relaxed text-swiss-muted">
							{project.summary}
						</p>
						<div class="mt-6 flex flex-wrap gap-5 lg:mt-auto">{@render links(project)}</div>
					</div>

					<div
						class="relative order-first aspect-video border-b border-swiss-border lg:order-last lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-l"
					>
						{#if project.photo}
							<img
								src={project.photo}
								alt={`Preview ${project.title}`}
								loading="lazy"
								class="absolute inset-0 h-full w-full object-contain object-left"
							/>
						{/if}
					</div>
				</article>
			</div>
		{/each}
	</div>

	<ul class="mt-10 border-t border-swiss-border">
		{#each others as project (project.slug)}
			<li
				class="group relative flex flex-col gap-3 border-b border-swiss-border py-6 sm:flex-row sm:items-center sm:gap-8"
			>
				<h3
					class="text-xl font-semibold tracking-tight text-swiss-ink transition-colors group-hover:text-swiss-accent sm:w-64 sm:shrink-0"
				>
					<a href={`/project/${project.slug}`} class="after:absolute after:inset-0">
						{project.title}
					</a>
				</h3>
				<p class="line-clamp-1 flex-1 text-sm text-swiss-muted">{project.summary}</p>
				<div class="flex shrink-0 items-center gap-5">
					{@render links(project)}
					<span class="text-xs text-swiss-muted">{project.year}</span>
				</div>
			</li>
		{/each}
	</ul>
</section>