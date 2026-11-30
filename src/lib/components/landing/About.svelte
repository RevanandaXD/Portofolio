<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';

	const experiences = [
		{ period: '2024 — Present', role: 'Freelance Fullstack & DevOps' },
		{ period: '2022 — 2024', role: 'Web Developer' },
		{ period: '2020 — 2022', role: 'UI Developer' }
	];

	const techCategories = [
		{ label: 'Languages', items: aboutMe.techStack.languages },
		{ label: 'Frontend', items: aboutMe.techStack.frontend },
		{ label: 'Backend', items: aboutMe.techStack.backend },
		{ label: 'Database', items: aboutMe.techStack.database },
		{ label: 'DevOps', items: aboutMe.techStack.devops },
		{ label: 'Tools', items: aboutMe.techStack.tools }
	];
</script>

<section id="about">
	<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">About Me</p>

	<div class="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-14">
		<div class="lg:col-span-4">
			<div
				class="flex aspect-3/4 w-full items-center justify-center overflow-hidden border border-swiss-border bg-swiss-surface/60"
			>
				<!-- Ganti dengan <img src="/images/profile.jpg" alt={aboutMe.name} class="h-full w-full object-cover" /> -->
				<span class="text-xs tracking-widest text-swiss-muted uppercase">Profile Photo</span>
			</div>

			<dl class="mt-6 divide-y divide-swiss-border border-y border-swiss-border text-sm">
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">Based In</dt>
					<dd class="text-right font-medium text-swiss-ink">
						{aboutMe.city}, {aboutMe.country}
					</dd>
				</div>
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">Focus</dt>
					<dd class="text-right font-medium text-swiss-ink">{aboutMe.passion}</dd>
				</div>
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">Email</dt>
					<dd class="text-right font-medium text-swiss-ink">
						<a href={`mailto:${aboutMe.email}`} class="transition-colors hover:text-swiss-accent">
							{aboutMe.email}
						</a>
					</dd>
				</div>
			</dl>
		</div>

		<!-- Right Column: Headline, Bio & Details -->
		<div class="lg:col-span-8">
			<h1
				class="text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-swiss-ink"
			>
				I build software at every layer it lives on, from the screen people touch to the systems
				running underneath.
			</h1>

			<div class="mt-8 space-y-5 text-base leading-relaxed text-swiss-muted">
				<p>
					I'm {aboutMe.name}, a developer based in {aboutMe.city}, {aboutMe.country}. Most of what
					I build is the foundation other people lean on, so I learned early to care about{' '}
					<span class="text-swiss-accent">what happens under real load in production</span>.
				</p>

				<p>
					On the frontend, I focus on clean layouts, clear typography, and interfaces that feel
					effortless. On the backend and infrastructure side, I self-host and automate deployments
					with Docker and Linux so products{' '}
					<span class="text-swiss-accent">stay reliable long after launch</span>.
				</p>
			</div>

			<div class="mt-12 grid gap-8 border-t border-swiss-border pt-8 sm:grid-cols-2">
				<div>
					<h2 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">Focus</h2>
					<ul class="mt-4 space-y-2 text-sm text-swiss-ink">
						{#each aboutMe.focusAreas as area (area)}
							<li class="flex items-center gap-2.5">
								<span class="h-1.5 w-1.5 bg-swiss-accent" aria-hidden="true"></span>
								<span>{area}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div>
					<h2 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">Experience</h2>
					<ul class="mt-4 space-y-3 text-sm">
						{#each experiences as exp (exp.period)}
							<li>
								<p class="font-medium text-swiss-ink">{exp.role}</p>
								<p class="text-xs text-swiss-muted">{exp.period}</p>
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<div class="mt-12 flex flex-wrap items-center gap-4 border-t border-swiss-border pt-8">
				<a
					href="/#work"
					class="bg-swiss-ink px-5 py-2.5 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent"
				>
					My Project
				</a>
				<a
					href="/#contact"
					class="border border-swiss-border px-5 py-2.5 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
				>
					Contact Me
				</a>
			</div>
		</div>
	</div>
	
	
	<!-- Tech Stack Section -->
	<div class="mt-20 border-t border-swiss-border pt-16">
		<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Tech Stack</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
					Tools &amp; Technologies
				</h2>
			</div>
			<span class="text-xs text-swiss-muted">Daily drivers for building &amp; shipping</span>
		</div>

		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each techCategories as category (category.label)}
				<div class="border border-swiss-border bg-swiss-surface/40 p-6">
					<h3 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{category.label}
					</h3>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each category.items as item (item)}
							<span
								class="border border-swiss-border bg-swiss-bg px-2.5 py-1 text-xs font-medium text-swiss-ink"
							>
								{item}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
