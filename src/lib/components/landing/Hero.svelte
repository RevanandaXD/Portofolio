<script lang="ts">
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].hero);
</script>

<section id="home" class="scroll-mt-20 pb-24 lg:scroll-mt-12 lg:pb-32">
	<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>

	<h1
		class="mt-5 text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-swiss-ink"
	>
		{t.headline}
	</h1>

	<p class="mt-6 max-w-4xl text-base leading-relaxed text-swiss-muted">
		{t.bio}
	</p>

	<div class="mt-10 flex flex-wrap items-center gap-4">
		<a
			href="/#about"
			class="bg-swiss-ink px-7 py-2.5 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent"
		>
			{t.ctaAbout}
		</a>
		<a
			href="#contact"
			class="border border-swiss-border px-5 py-2.5 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
		>
			{t.ctaContact}
		</a>
	</div>
</section>
