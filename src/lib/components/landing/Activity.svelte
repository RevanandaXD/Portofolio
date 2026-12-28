<script lang="ts">
	import ContributionGraph from '#lib/components/chart/ContributionGraph.svelte';
	import type { Contributions } from '#lib/data/github.ts';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';

	let contrib = $state<Contributions | null>(null);
	let loaded = $state(false);

	const t = $derived(translations[i18n.lang].activity);

	const stats = $derived(
		contrib
			? [
					{
						label: t.totalContributions,
						value: contrib.contributionCalendar.totalContributions
					},
					{ label: t.commits, value: contrib.totalCommitContributions },
					{ label: t.pullRequests, value: contrib.totalPullRequestContributions },
					{ label: t.reviews, value: contrib.totalPullRequestReviewContributions }
				]
			: []
	);

	$effect(() => {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 10000);

		fetch('/api/contributions', { signal: controller.signal })
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				contrib = data;
			})
			.catch(() => {
				/* fallback to unavailable */
			})
			.finally(() => {
				clearTimeout(timer);
				loaded = true;
			});

		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	});
</script>

<section id="activity" class="scroll-mt-24 py-20 lg:py-24">
	<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<ScrollHeading title={t.title} subtitle={t.subtitle} />
		<a
			href={aboutMe.mediaSocial.github}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-1.5 text-sm text-swiss-muted transition-colors hover:text-swiss-accent"
		>
			{t.viewProfile}
			<ArrowUpRightIcon class="h-3.5 w-3.5" />
		</a>
	</div>

	<div use:reveal={{ y: 20, duration: 0.8, delay: 0.08 }}>
		{#if contrib}
			<dl class="mb-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
				{#each stats as stat (stat.label)}
					<div class="flex flex-col-reverse justify-end">
						<dt class="mt-1 text-sm text-swiss-muted">{stat.label}</dt>
						<dd class="text-3xl font-semibold tracking-tight text-swiss-ink">
							{stat.value.toLocaleString(i18n.lang === 'id' ? 'id-ID' : 'en-US')}
						</dd>
					</div>
				{/each}
			</dl>

			<ContributionGraph
				weeks={contrib.contributionCalendar.weeks}
				total={contrib.contributionCalendar.totalContributions}
			/>
		{:else}
			<p class="py-4 text-sm text-swiss-muted" role="status">
				{#if loaded}
					{t.unavailable}
				{:else}
					{i18n.lang === 'id' ? 'Memuat data kontribusi...' : 'Loading contributions...'}
				{/if}
			</p>
		{/if}
	</div>
</section>
