<script lang="ts">
	import ContributionGraph from '#lib/components/chart/ContributionGraph.svelte';
	import type { Contributions } from '#lib/data/github.ts';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	let { contrib }: { contrib: Contributions | null } = $props();

	const t = $derived(translations[i18n.lang].activity);

	const stats = $derived(
		contrib
			? [
					{ label: t.totalContributions, value: contrib.contributionCalendar.totalContributions },
					{ label: t.commits, value: contrib.totalCommitContributions },
					{ label: t.pullRequests, value: contrib.totalPullRequestContributions },
					{ label: t.reviews, value: contrib.totalPullRequestReviewContributions }
				]
			: []
	);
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
			{t.unavailable}
		</div>
	{/if}
</section>
