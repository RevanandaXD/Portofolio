<script lang="ts">
	import type { Component } from 'svelte';
	import { browser } from '$app/env';
	import { heroStagger } from '#lib/actions/reveal.ts';
	import ArrowRightIcon from '~icons/akar-icons/arrow-right';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].hero);
	let LanyardScene = $state<Component<any> | null>(null);
	let inView = $state(true);

	$effect(() => {
		if (!browser) return;
		let cancelled = false;

		const load = () => {
			import('../LanyardScene.svelte').then((mod) => {
				if (!cancelled) LanyardScene = mod.default;
			});
		};

		const delay = window.matchMedia('(min-width: 1024px)').matches ? 0 : 1200;
		const timer = setTimeout(load, delay);

		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	});

	function pauseOffscreen(node: HTMLElement) {
		const desktop = window.matchMedia('(min-width: 1024px)');
		const observer = new IntersectionObserver(
			([entry]) => (inView = desktop.matches || entry.isIntersecting),
			{ rootMargin: '100px' }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}
</script>

<section id="home" class="scroll-mt-20 pb-16 sm:pb-20 lg:scroll-mt-12 lg:pb-32">
	<div class="flex flex-col gap-2 sm:gap-4 lg:w-2xl lg:flex-row lg:justify-between lg:gap-12">
		<div class="text-left lg:col-span-7 lg:text-left" use:heroStagger={{ baseDelay: 0.08 }}>
			<p
				data-hero
				class="text-[11px] font-medium tracking-[0.18em] text-swiss-accent uppercase lg:hidden"
			>
				{aboutMe.passion}
			</p>
			<p
				data-hero
				class="mt-1.5 text-[clamp(1.75rem,7vw,2.25rem)] leading-tight font-semibold tracking-tight text-swiss-ink lg:hidden"
			>
				{aboutMe.name}
			</p>

			<div data-hero class="hidden items-center gap-3 lg:flex">
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
				<span class="h-px w-12 bg-swiss-border" aria-hidden="true"></span>
			</div>

			<h1
				data-hero
				class="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-swiss-muted sm:text-base lg:mx-0 lg:mt-5 lg:max-w-none lg:text-[clamp(2.25rem,5vw,4rem)] lg:leading-[1.06] lg:font-semibold lg:tracking-[-0.03em] lg:text-swiss-ink"
			>
				{t.headline}
			</h1>

			<p
				data-hero
				class="mt-6 hidden max-w-2xl text-base leading-relaxed text-swiss-muted lg:block"
			>
				{t.bio}
			</p>

			<div
				data-hero
				class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:items-center lg:mt-10 lg:justify-start lg:gap-4"
			>
				<a
					href="/#about"
					class="group inline-flex w-full items-center justify-center rounded-full gap-2 bg-swiss-ink px-7 py-3 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent sm:w-auto sm:py-2.5"
				>
					{t.ctaAbout}
					<ArrowRightIcon
						class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href="#contact"
					class="inline-flex w-full items-center justify-center rounded-full border border-swiss-border px-5 py-3 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink sm:w-auto sm:py-2.5"
				>
					{t.ctaContact}
				</a>
			</div>
		</div>

		<!-- Lanyard: di atas nama pada mobile, di kanan pada desktop -->
		<div
			class="relative order-first h-80 w-full sm:h-96 lg:absolute lg:top-10 lg:-right-95 lg:z-10 lg:order-0 lg:h-155"
			{@attach pauseOffscreen}
		>
			{#if LanyardScene && inView}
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
