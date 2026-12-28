<script lang="ts">
  import type { Component } from 'svelte';
  import { browser } from '$app/env';
  import { heroStagger } from '#lib/actions/reveal.ts';
  import ArrowRightIcon from '~icons/akar-icons/arrow-right';
  import { aboutMe } from '#lib/data/config.ts';
  import { i18n, translations } from '#lib/i18n.svelte.ts';

  const t = $derived(translations[i18n.lang].hero);
  let LanyardScene = $state<Component<any> | null>(null);
  let showCard = $state(false); // hanya tablet & desktop
  let inView = $state(true);

  $effect(() => {
    if (!browser) return;
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => (showCard = query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  });

  // Di HP, modul 3D tidak diunduh sama sekali
  $effect(() => {
    if (!showCard || LanyardScene) return;
    let cancelled = false;

    const delay = window.matchMedia('(min-width: 1024px)').matches ? 0 : 1200;
    const timer = setTimeout(() => {
      import('../LanyardScene.svelte').then((mod) => {
        if (!cancelled) LanyardScene = mod.default;
      });
    }, delay);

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
    <div class="min-w-0 text-left lg:col-span-7" use:heroStagger={{ baseDelay: 0.08 }}>
      <p
        data-hero
        class="text-[11px] font-medium tracking-[0.18em] text-swiss-accent uppercase lg:hidden"
      >
        {aboutMe.passion}
      </p>
      <p
        data-hero
        class="mt-3 text-[clamp(3.5rem,17vw,8rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-swiss-ink lg:hidden"
      >
        {#each aboutMe.name.trim().split(/\s+/) as word}
          <span class="block">{word}</span>
        {/each}
      </p>

      <div data-hero class="hidden items-center gap-3 lg:flex">
        <p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
        <span class="h-px w-12 bg-swiss-border" aria-hidden="true"></span>
      </div>

      <h1
        data-hero
        class="mt-6 max-w-md text-[15px] leading-relaxed text-swiss-muted sm:text-base lg:mt-5 lg:max-w-none lg:text-[clamp(2.25rem,5vw,4rem)] lg:leading-[1.06] lg:font-semibold lg:tracking-[-0.03em] lg:text-swiss-ink"
      >
        {t.headline}
      </h1>

      <p
        data-hero
        class="mt-6 hidden max-w-2xl text-base leading-relaxed text-swiss-muted lg:block"
      >
        {t.bio}
      </p>

      <div data-hero class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10 lg:gap-4">
        <a
          href="/#about"
          class="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-swiss-ink px-7 py-3 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent sm:w-auto sm:py-2.5"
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

    <div
      class="relative order-first hidden h-96 w-full md:block lg:absolute lg:top-10 lg:-right-95 lg:z-10 lg:order-0 lg:h-155"
      {@attach pauseOffscreen}
    >
      {#if showCard && LanyardScene && inView}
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