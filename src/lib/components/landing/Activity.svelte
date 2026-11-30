<script lang="ts">
	import ContributionGraph from '#lib/components/chart/ContributionGraph.svelte';
	import type { Contributions } from '#lib/data/github.ts';
	import { aboutMe } from '#lib/data/config.ts';

	let { contrib }: { contrib: Contributions | null } = $props();

	const stats = $derived(
		contrib
			? [
					{ label: 'Total contributions', value: contrib.contributionCalendar.totalContributions },
					{ label: 'Commits', value: contrib.totalCommitContributions },
					{ label: 'Pull requests', value: contrib.totalPullRequestContributions },
					{ label: 'Reviews', value: contrib.totalPullRequestReviewContributions }
				]
			: []
	);
</script>

<section id="activity" class="scroll-mt-20 border-t border-swiss-border py-20 lg:scroll-mt-12">
	<div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
		<div>
			<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Activity</p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
				GitHub Contributions
			</h2>
		</div>
		<a
			href={aboutMe.mediaSocial.github}
			target="_blank"
			rel="noreferrer"
			class="text-xs text-swiss-muted transition-colors hover:text-swiss-accent"
		>
			View GitHub profile &rarr;
		</a>
	</div>

	{#if contrib}
		<ContributionGraph
			weeks={contrib.contributionCalendar.weeks}
			total={contrib.contributionCalendar.totalContributions}
		/>

		<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
			{#each stats as stat (stat.label)}
				<div class="border border-swiss-border bg-swiss-surface/40 p-4">
					<p class="text-xs tracking-wider text-swiss-muted uppercase">{stat.label}</p>
					<p class="mt-2 text-xl font-semibold text-swiss-ink">{stat.value}</p>
				</div>
			{/each}
		</div>
	{:else}
		<div class="border border-swiss-border bg-swiss-surface/40 p-6 text-sm text-swiss-muted">
			GitHub contribution data is unavailable right now.
		</div>
	{/if}
</section>
