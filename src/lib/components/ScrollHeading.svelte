<script lang="ts">
	interface Props {
		title: string;
		subtitle?: string;
		class?: string;
	}

	let { title, subtitle, class: className = '' }: Props = $props();

	const titleWords = $derived(title.split(/\s+/).filter(Boolean));
	const subtitleWords = $derived(subtitle ? subtitle.split(/\s+/).filter(Boolean) : []);
	const totalWords = $derived(Math.max(1, titleWords.length + subtitleWords.length));

	let headingEl = $state<HTMLElement>();
	let progress = $state(0);
	let reduceMotion = $state(false);

	function wordOpacity(index: number) {
		if (reduceMotion) return 1;
		const step = 1 / totalWords;
		const start = index * step * 0.7;
		const duration = totalWords === 1 ? 1 : step + 0.3;
		const p = Math.min(1, Math.max(0, (progress - start) / duration));
		return 0.16 + (1 - Math.pow(1 - p, 3)) * 0.84;
	}

	$effect(() => {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const update = () => {
			if (!headingEl) return;
			const vh = window.innerHeight;
			const raw = (vh * 0.84 - headingEl.getBoundingClientRect().top) / (vh * 0.56);
			progress = Math.min(1, Math.max(0, raw));
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<h2
	bind:this={headingEl}
	class={[
		'max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-swiss-ink',
		className
	]}
	aria-label={subtitle ? `${title} ${subtitle}` : title}
>
	{#each titleWords as word, i (i + word)}
		<span style:opacity={wordOpacity(i)} aria-hidden="true">{word}</span
		>{#if i < titleWords.length - 1}{' '}{/if}
	{/each}
	{#if subtitleWords.length}
		<span class="block text-swiss-muted">
			{#each subtitleWords as word, j (j + word)}
				<span style:opacity={wordOpacity(titleWords.length + j)} aria-hidden="true">{word}</span
				>{#if j < subtitleWords.length - 1}{' '}{/if}
			{/each}
		</span>
	{/if}
</h2>
