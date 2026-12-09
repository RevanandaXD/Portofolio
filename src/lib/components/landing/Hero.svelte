<script lang="ts">
	import Icon from '@iconify/svelte';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].hero);
</script>

<section id="home" class="scroll-mt-20 pb-24 lg:scroll-mt-12 lg:pb-32">
	<div class="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
		<!-- Copy -->
		<div class="lg:col-span-7">
			<div class="flex items-center gap-3">
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
				<span class="h-px w-12 bg-swiss-border" aria-hidden="true"></span>
			</div>

			<h1
				class="mt-5 text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-swiss-ink"
			>
				{t.headline}
			</h1>

			<p class="mt-6 max-w-2xl text-base leading-relaxed text-swiss-muted">
				{t.bio}
			</p>

			<div class="mt-10 flex flex-wrap items-center gap-4">
				<a
					href="/#about"
					class="group inline-flex items-center gap-2 bg-swiss-ink px-7 py-2.5 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent"
				>
					{t.ctaAbout}
					<Icon
						icon="akar-icons:arrow-right"
						class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href="#contact"
					class="inline-flex items-center border border-swiss-border px-5 py-2.5 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
				>
					{t.ctaContact}
				</a>
			</div>
		</div>

		<!-- Portrait -->
		<div class="lg:col-span-5">
			<figure class="relative mx-auto w-full max-w-sm lg:mr-0 lg:max-w-none">
				<!-- Offset frame -->
				<div aria-hidden="true" class="absolute -inset-3 border border-swiss-border"></div>

				<!-- Accent block -->
				<div aria-hidden="true" class="absolute -top-3 -right-3 h-6 w-6 bg-swiss-accent"></div>

				<!-- Grid corner -->
				<div
					aria-hidden="true"
					class="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 bg-[linear-gradient(to_right,var(--color-swiss-ink)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-swiss-ink)_1px,transparent_1px)] [mask-image:radial-gradient(circle_at_bottom_left,black,transparent_70%)] bg-size-[12px_12px] opacity-[0.07]"
				></div>

				<div
					class="relative aspect-4/5 overflow-hidden border border-swiss-border bg-swiss-surface"
				>
					{#if aboutMe.photo}
						<img
							src={aboutMe.photo}
							alt={aboutMe.name}
							loading="eager"
							fetchpriority="high"
							class="h-full w-full object-cover"
						/>
					{:else}
						<div class="flex h-full w-full items-center justify-center">
							<span class="text-xs tracking-widest text-swiss-muted uppercase">
								{t.eyebrow}
							</span>
						</div>
					{/if}

					<!-- Bottom fade for depth -->
					<div
						aria-hidden="true"
						class="pointer-events-none absolute inset-0 bg-linear-to-t from-swiss-bg/50 via-transparent to-transparent"
					></div>
				</div>

				<!-- Crop marks -->
				<span
					aria-hidden="true"
					class="absolute -top-1 -left-1 h-3 w-3 border-t border-l border-swiss-accent"
				></span>
				<span
					aria-hidden="true"
					class="absolute -top-1 -right-1 h-3 w-3 border-t border-r border-swiss-accent"
				></span>
				<span
					aria-hidden="true"
					class="absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-swiss-accent"
				></span>
				<span
					aria-hidden="true"
					class="absolute -right-1 -bottom-1 h-3 w-3 border-r border-b border-swiss-accent"
				></span>
			</figure>
		</div>
	</div>
</section>
