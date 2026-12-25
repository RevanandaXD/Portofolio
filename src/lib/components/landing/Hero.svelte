<script lang="ts">
	import type { Component } from 'svelte';
	import { browser } from '$app/env';
	import ArrowRightIcon from '~icons/akar-icons/arrow-right';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].hero);
	let LanyardScene = $state<Component<any> | null>(null);

	$effect(() => {
		if (!browser) return;
		const mq = window.matchMedia('(min-width: 1024px)');
		let cancelled = false;

		const load = () => {
			if (!mq.matches || LanyardScene) return;
			import('../LanyardScene.svelte').then((mod) => {
				if (!cancelled) LanyardScene = mod.default;
			});
		};

		load();
		mq.addEventListener('change', load);
		return () => {
			cancelled = true;
			mq.removeEventListener('change', load);
		};
	});
</script>

<section id="home" class="scroll-mt-20 pb-24 lg:scroll-mt-12 lg:pb-32">
	<div class="flex flex-row flex-reverse justify-between gap-14 lg:gap-12 lg:w-2xl">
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
					<ArrowRightIcon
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

		<!-- Lanyard (lazy-loaded on desktop) -->
		<div class="absolute -right-95 top-10 z-10 hidden h-105 w-full lg:block lg:h-155">
			{#if LanyardScene}
				<LanyardScene
					name={aboutMe.name}
					role={aboutMe.passion}
					color="#d93b08"
					site="revan.my.id"
					photo={aboutMe.photo}
				/>
			{/if}
		</div>
	</div>
</section>
