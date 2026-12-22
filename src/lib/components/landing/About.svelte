<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';

	const t = $derived(translations[i18n.lang].about);

	let headlineEl = $state<HTMLElement | null>(null);
	let scrollProgress = $state(0);
	let reduceMotion = $state(false);

	const words = $derived(t.headline.split(/\s+/).filter(Boolean));

	function getWordOpacity(index: number): number {
		if (reduceMotion) return 1;
		const total = words.length;
		if (total === 0) return 1;
		const step = 1 / total;
		const start = index * step * 0.7;
		const end = start + step + 0.3;
		const p = Math.min(1, Math.max(0, (scrollProgress - start) / (end - start)));
		const eased = 1 - Math.pow(1 - p, 3);
		return 0.16 + eased * 0.84;
	}

	$effect(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reduceMotion = mq.matches;
		const onMq = (e: MediaQueryListEvent) => {
			reduceMotion = e.matches;
			if (e.matches) scrollProgress = 1;
		};
		mq.addEventListener('change', onMq);

		const update = () => {
			if (!headlineEl) return;
			if (reduceMotion) {
				scrollProgress = 1;
				return;
			}
			const rect = headlineEl.getBoundingClientRect();
			const vh = window.innerHeight;
			const start = vh * 0.84;
			const end = vh * 0.28;
			const raw = (start - rect.top) / (start - end);
			scrollProgress = Math.min(1, Math.max(0, raw));
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);

		return () => {
			mq.removeEventListener('change', onMq);
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<section id="about" class="scroll-mt-20 border-t border-swiss-border py-16 lg:scroll-mt-12 lg:py-24">
	<div class="grid gap-10 md:grid-cols-12 md:gap-8">
		<div class="md:col-span-7">
			<div class="flex items-center gap-3" use:reveal={{ y: 16, duration: 0.7 }}>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
			</div>

			<h2
				bind:this={headlineEl}
				class="mt-7 max-w-3xl text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-balance text-swiss-ink"
				aria-label={t.headline}
			>
				{#each words as word, i (i + '-' + word)}
					<span class="inline" style="opacity: {getWordOpacity(i)};" aria-hidden="true">{word}</span
					>{#if i < words.length - 1}{' '}{/if}
				{/each}
			</h2>
		</div>

		<!-- Right: short meta -->
		<div class="md:col-span-5 md:flex md:items-end md:justify-end">
			<div class="w-full max-w-sm border-t border-swiss-border pt-5 md:pt-6" use:reveal={{ y: 20, duration: 0.8, delay: 0.1 }}>
				<dl class="space-y-4">
					<div class="grid grid-cols-[5.5rem_1fr] items-baseline gap-4">
						<dt class="font-mono text-[10px] tracking-[0.16em] text-swiss-muted uppercase">{t.basedIn}</dt>
						<dd class="text-sm text-swiss-ink">{aboutMe.city}, {aboutMe.country}</dd>
					</div>
					<div class="grid grid-cols-[5.5rem_1fr] items-baseline gap-4">
						<dt class="font-mono text-[10px] tracking-[0.16em] text-swiss-muted uppercase">{t.focus}</dt>
						<dd class="text-sm text-swiss-ink">{aboutMe.passion}</dd>
					</div>
					<div class="grid grid-cols-[5.5rem_1fr] items-baseline gap-4">
						<dt class="font-mono text-[10px] tracking-[0.16em] text-swiss-muted uppercase">{t.email}</dt>
						<dd class="min-w-0">
							<a
								href={`mailto:${aboutMe.email}`}
								class="text-sm break-all text-swiss-ink underline decoration-swiss-border underline-offset-4 transition-colors duration-200 hover:text-swiss-accent hover:decoration-swiss-accent"
							>
								{aboutMe.email}
							</a>
						</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>

	<!-- Bio + details -->
	<div class="mt-12 grid gap-10 border-t border-swiss-border pt-10 md:mt-16 md:grid-cols-12 md:gap-8 md:pt-12">
		<div class="md:col-span-7" use:reveal={{ y: 24, duration: 0.85 }}>
			<p class="mb-6 font-mono text-[10px] tracking-[0.2em] text-swiss-muted uppercase">
				{i18n.lang === 'id' ? 'Latar belakang' : 'Background'}
			</p>
			<div class="max-w-2xl space-y-5 text-[15px] leading-[1.9] text-swiss-muted sm:text-base sm:leading-[1.9]">
				<p>
					{t.p1Before}<span class="text-swiss-ink">{t.p1Highlight}</span>{t.p1After}
				</p>
				<p>
					{t.p2Before}<span class="text-swiss-ink">{t.p2Highlight}</span>{t.p2After}
				</p>
			</div>
		</div>

		<div class="md:col-span-5" use:reveal={{ y: 24, duration: 0.85, delay: 0.1 }}>
			<p class="mb-6 font-mono text-[10px] tracking-[0.2em] text-swiss-muted uppercase">
				{t.focusAreasTitle}
			</p>
			<ul class="divide-y divide-swiss-border/70 border-y border-swiss-border/70">
				{#each t.focusAreas as area, i (area)}
					<li class="flex items-baseline gap-4 py-3.5">
						<span class="font-mono text-[10px] tracking-[0.12em] text-swiss-accent/80">
							{String(i + 1).padStart(2, '0')}
						</span>
						<span class="text-sm leading-relaxed text-swiss-ink">{area}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<!-- Education -->
	<div class="mt-10 md:mt-12" use:reveal={{ y: 20, duration: 0.8 }}>
		<div class="grid gap-6 border-t border-swiss-border pt-8 md:grid-cols-12 md:gap-8 md:pt-10">
			<p class="font-mono text-[10px] tracking-[0.2em] text-swiss-muted uppercase md:col-span-7">
				{t.educationTitle}
			</p>
			<div class="md:col-span-5">
				{#each t.experiences as exp (exp.period)}
					<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
						<p class="text-sm font-medium text-swiss-ink">{exp.role}</p>
						<p class="font-mono text-[11px] tracking-[0.04em] text-swiss-muted">{exp.period}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
