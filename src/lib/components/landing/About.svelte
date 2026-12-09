<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].about);
</script>

<section id="about" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>

	<div class="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-14">
		<!-- Bio & details -->
		<div class="lg:order-2 lg:col-span-8">
			<h2
				class="text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-swiss-ink"
			>
				{t.headline}
			</h2>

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
					<h3 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{t.focusAreasTitle}
					</h3>
					<ul class="mt-4 space-y-2 text-sm text-swiss-ink">
						{#each t.focusAreas as area (area)}
							<li class="flex items-center gap-2.5">
								<span class="h-1.5 w-1.5 shrink-0 bg-swiss-accent" aria-hidden="true"></span>
								<span>{area}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div>
					<h3 class="text-xs font-medium tracking-wider text-swiss-muted uppercase">
						{t.educationTitle}
					</h3>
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

		<!-- Quick facts panel -->
		<div class="lg:order-1 lg:col-span-4">
			<div
				class="relative overflow-hidden border border-swiss-border bg-swiss-surface/50 p-5 sm:p-6"
			>
				<span aria-hidden="true" class="absolute top-0 left-0 h-px w-12 bg-swiss-accent"></span>

				<dl class="space-y-5 text-sm">
					<div>
						<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.basedIn}</dt>
						<dd class="mt-1 font-medium text-swiss-ink">{aboutMe.city}, {aboutMe.country}</dd>
					</div>
					<div>
						<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.focus}</dt>
						<dd class="mt-1 font-medium text-swiss-ink">{aboutMe.passion}</dd>
					</div>
					<div>
						<dt class="text-xs tracking-wider text-swiss-muted uppercase">{t.email}</dt>
						<dd class="mt-1">
							<a
								href={`mailto:${aboutMe.email}`}
								class="font-medium break-all text-swiss-ink transition-colors hover:text-swiss-accent"
							>
								{aboutMe.email}
							</a>
						</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>
