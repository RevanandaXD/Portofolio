<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';

	const t = $derived(translations[i18n.lang].about);
	const experiences = $derived(
		t.experiences.map((exp, i) => {
			const rawScore = aboutMe.experiences[i]?.score;
			const score = rawScore && i18n.lang === 'id' ? rawScore.replace('.', ',') : rawScore;
			return { ...exp, score };
		})
	);

	const rowClass = 'grid gap-4 py-6 md:grid-cols-12 md:gap-8';
	const titleClass = 'text-base font-semibold text-swiss-ink md:col-span-4';
</script>

<section id="about" class="scroll-mt-24 py-20 lg:py-24">
	<ScrollHeading title={t.headline} class="mb-10 max-w-4xl lg:mb-12" />

	{#if aboutMe.photo}
		<figure class="mb-8 max-w-sm overflow-hidden rounded-2xl border border-swiss-border bg-swiss-surface lg:hidden" use:reveal={{ y: 18, duration: 0.7 }}>
			<img
				src={aboutMe.photo}
				alt={aboutMe.name}
				loading="lazy"
				class="aspect-4/5 w-full object-cover"
			/>
		</figure>
	{/if}

	<div class="border-swiss-border">
		<!-- Latar belakang -->
		<div class={rowClass} use:reveal={{ y: 20, duration: 0.75 }}>
			<h3 class={titleClass}>{i18n.lang === 'id' ? 'Latar belakang' : 'Background'}</h3>
			<div class="max-w-2xl space-y-4 text-base leading-relaxed text-swiss-muted md:col-span-8">
				<p>{t.p1Before}<span class="text-swiss-ink">{t.p1Highlight}</span>{t.p1After}</p>
				<p>{t.p2Before}<span class="text-swiss-ink">{t.p2Highlight}</span>{t.p2After}</p>
			</div>
		</div>

		<!-- Pendidikan -->
		<div class={rowClass} use:reveal={{ y: 20, duration: 0.75 }}>
			<h3 class={titleClass}>{t.educationTitle}</h3>
			<ol class="space-y-6 md:col-span-8">
				{#each experiences as exp (exp.period)}
					<li class="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
						<div>
							<p class="text-base font-medium text-swiss-ink">{exp.role}</p>
							{#if exp.score}
								<p class="mt-1 text-sm text-swiss-muted">{exp.scoreLabel} {exp.score}</p>
							{/if}
						</div>
						<p class="shrink-0 text-sm text-swiss-muted">{exp.period}</p>
					</li>
				{/each}
			</ol>
		</div>

		<!-- Fokus -->
		<div class={rowClass} use:reveal={{ y: 20, duration: 0.75 }}>
			<h3 class={titleClass}>{t.focusAreasTitle}</h3>
			<ul class="grid gap-x-8 gap-y-3 text-base text-swiss-ink sm:grid-cols-2 md:col-span-8">
				{#each t.focusAreas as area (area)}
					<li>{area}</li>
				{/each}
			</ul>
		</div>

		<!-- Informasi -->
		<div class={rowClass} use:reveal={{ y: 20, duration: 0.75 }}>
			<h3 class={titleClass}>{i18n.lang === 'id' ? 'Informasi' : 'Details'}</h3>
			<dl class="grid gap-5 text-sm sm:grid-cols-2 md:col-span-8">
				<div>
					<dt class="text-swiss-muted">{t.basedIn}</dt>
					<dd class="mt-1 text-swiss-ink">{aboutMe.city}, {aboutMe.country}</dd>
				</div>
				<div>
					<dt class="text-swiss-muted">{t.focus}</dt>
					<dd class="mt-1 text-swiss-ink">{aboutMe.passion}</dd>
				</div>
				<div class="min-w-0 sm:col-span-2">
					<dt class="text-swiss-muted">{t.email}</dt>
					<dd class="mt-1">
						<a
							href={`mailto:${aboutMe.email}`}
							class="break-all text-swiss-ink underline decoration-swiss-border underline-offset-4 hover:text-swiss-accent"
						>
							{aboutMe.email}
						</a>
					</dd>
				</div>
			</dl>
		</div>
	</div>
</section>
