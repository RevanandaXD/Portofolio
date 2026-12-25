<script lang="ts">
	import ContributionGraph from '#lib/components/chart/ContributionGraph.svelte';
	import type { Contributions } from '#lib/data/github.ts';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import FirstContributionIcon from '~icons/pajamas/first-contribution';
	import CommitIcon from '~icons/pajamas/commit';
	import MergeRequestIcon from '~icons/pajamas/merge-request';
	import ReviewListIcon from '~icons/pajamas/review-list';

	let contrib = $state<Contributions | null>(null);
	let loaded = $state(false);

	const t = $derived(translations[i18n.lang].activity);

	const stats = $derived(
		contrib
			? [
					{
						icon: FirstContributionIcon,
						label: t.totalContributions,
						value: contrib.contributionCalendar.totalContributions
					},
					{
						icon: CommitIcon,
						label: t.commits,
						value: contrib.totalCommitContributions
					},
					{
						icon: MergeRequestIcon,
						label: t.pullRequests,
						value: contrib.totalPullRequestContributions
					},
					{
						icon: ReviewListIcon,
						label: t.reviews,
						value: contrib.totalPullRequestReviewContributions
					}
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

<section id="activity" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
		<div>
			<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
				{t.title}
			</h2>
		</div>
		<a
			href={aboutMe.mediaSocial.github}
			target="_blank"
			rel="noreferrer"
			class="text-xs text-swiss-muted transition-colors hover:text-swiss-accent"
		>
			{t.viewProfile} &rarr;
		</a>
	</div>

	{#if contrib}
		<ContributionGraph
			weeks={contrib.contributionCalendar.weeks}
			total={contrib.contributionCalendar.totalContributions}
		/>

		<div class="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
			{#each stats as stat (stat.label)}
				<div class="flex items-center gap-3 border border-swiss-border bg-swiss-surface/40 p-3.5 sm:gap-4 sm:p-4">
					<div class="flex h-9 w-9 shrink-0 items-center justify-center border border-swiss-border bg-swiss-bg text-swiss-muted sm:h-10 sm:w-10">
						<stat.icon class="h-4 w-4" />
					</div>
					<div class="min-w-0">
						<p class="text-[10px] tracking-[0.12em] text-swiss-muted uppercase sm:text-[11px]">{stat.label}</p>
						<p class="mt-1 text-lg font-semibold tracking-tight text-swiss-ink sm:text-xl">{stat.value}</p>
					</div>
				</div>
			{/each}
		</div>
	{:else if loaded}
		<div class="border border-swiss-border bg-swiss-surface/40 p-6 text-sm text-swiss-muted">
			{t.unavailable}
		</div>
	{:else}
		<div class="border border-swiss-border bg-swiss-surface/40 p-6 text-sm text-swiss-muted">
			{i18n.lang === 'id' ? 'Memuat data kontribusi...' : 'Loading contributions...'}
		</div>
	{/if}
</section>
