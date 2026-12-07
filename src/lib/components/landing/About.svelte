<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].about);
</script>

<section id="about" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>

	<main class="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-14">
		<div class="lg:col-span-4">
			<div
				class="flex aspect-3/4 w-full items-center justify-center overflow-hidden border border-swiss-border bg-swiss-surface/60"
			>
				{#if aboutMe.photo}
					<img src={aboutMe.photo} alt={aboutMe.name} class="h-full w-full object-cover" />
				{:else}
					<span class="text-xs tracking-widest text-swiss-muted uppercase"> {t.profilePhoto} </span>
				{/if}
			</div>

			<dl class="mt-6 divide-y divide-swiss-border border-y border-swiss-border text-sm">
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.basedIn}</dt>
					<dd class="text-right font-medium text-swiss-ink">
						{aboutMe.city}, {aboutMe.country}
					</dd>
				</div>
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.focus}</dt>
					<dd class="text-right font-medium text-swiss-ink">{aboutMe.passion}</dd>
				</div>
				<div class="flex items-baseline justify-between gap-4 py-3">
					<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.email}</dt>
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
				{t.headline}
			</h1>

			<div class="mt-8 space-y-5 text-base leading-relaxed text-swiss-muted">
				<p>
					{t.p1Before}<span class="text-swiss-accent">{t.p1Highlight}</span>{t.p1After}
				</p>

				<p>
					{t.p2Before}<span class="text-swiss-accent">{t.p2Highlight}</span>{t.p2After}
				</p>
			</div>

			<div class="mt-12 grid gap-8 border-t border-swiss-border pt-8 sm:grid-cols-2">
				<div>
					<h2 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{t.focusAreasTitle}
					</h2>
					<ul class="mt-4 space-y-2 text-sm text-swiss-ink">
						{#each t.focusAreas as area (area)}
							<li class="flex items-center gap-2.5">
								<span class="h-1.5 w-1.5 bg-swiss-accent" aria-hidden="true"></span>
								<span>{area}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div>
					<h2 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{t.educationTitle}
					</h2>
					<ul class="mt-4 space-y-3 text-sm">
						{#each t.experiences as exp (exp.period)}
							<li>
								<p class="mb-1 font-medium text-swiss-ink">{exp.role}</p>
								<p class="text-xs text-swiss-muted">{exp.period}</p>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</main>
</section>
