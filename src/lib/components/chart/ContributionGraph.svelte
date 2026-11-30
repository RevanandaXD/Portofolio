<script lang="ts">
	import type { ContributionLevel, ContributionWeek } from '#lib/data/github.ts';

	let { weeks, total }: { weeks: ContributionWeek[]; total: number } = $props();

	const level: Record<ContributionLevel, string> = {
		NONE: 'bg-swiss-border/40',
		FIRST_QUARTILE: 'bg-swiss-accent/25',
		SECOND_QUARTILE: 'bg-swiss-accent/50',
		THIRD_QUARTILE: 'bg-swiss-accent/75',
		FOURTH_QUARTILE: 'bg-swiss-accent'
	};

	const months = $derived(
		weeks.flatMap((week, i) => {
			const date = new Date(week.contributionDays[0].date);
			const current = date.getMonth();
			const previous = i > 0 ? new Date(weeks[i - 1].contributionDays[0].date).getMonth() : -1;

			if (current === previous) return [];

			const next = weeks.findIndex(
				(w, j) => j > i && new Date(w.contributionDays[0].date).getMonth() !== current
			);
			const span = (next === -1 ? weeks.length : next) - i;

			if (span < 3) return [];

			return [{ label: date.toLocaleString('en', { month: 'short' }), index: i, span }];
		})
	);

	const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
	const year = $derived(weeks[0]?.contributionDays[0]?.date.slice(0, 4));

	let scroller = $state<HTMLElement>();

	$effect(() => {
		if (scroller) scroller.scrollLeft = scroller.scrollWidth;
	});
</script>

<div class="border border-swiss-border bg-swiss-surface/40 p-6">
	<p class="text-sm font-medium text-swiss-ink">
		{total} contributions{#if year} in {year}{/if}
	</p>

	<div class="mt-5 flex gap-3">
		<div class="flex shrink-0 flex-col gap-0.75 pt-6 text-[10px] leading-3 text-swiss-muted">
			{#each dayLabels as label, i (i)}
				<span class="h-3 w-7">{label}</span>
			{/each}
		</div>

		<!-- area yang bisa di-scroll -->
		<div
			bind:this={scroller}
			class="min-w-0 flex-1 overflow-x-auto pb-2"
			style="scrollbar-width: thin; scrollbar-color: var(--color-swiss-border) transparent;"
		>
			<div class="min-w-[640px]">
				<div
					class="mb-2 grid h-4 gap-[3px] text-[10px] leading-4 text-swiss-muted"
					style="grid-template-columns: repeat({weeks.length}, minmax(0, 1fr))"
				>
					{#each months as month (month.index)}
						<span
							class="whitespace-nowrap"
							style="grid-column: {month.index + 1} / span {month.span}">{month.label}</span
						>
					{/each}
				</div>

				<div class="flex gap-[3px]" role="img" aria-label="GitHub contribution calendar">
					{#each weeks as week, i (i)}
						<div class="flex flex-1 flex-col gap-[3px]">
							{#each week.contributionDays as day (day.date)}
								<div
									class="h-3 w-full rounded-[2px] {level[day.contributionLevel]}"
									title="{day.contributionCount} contributions on {day.date}"
								></div>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<div class="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-swiss-muted">
		Less
		{#each Object.values(level) as color (color)}
			<span class="size-3 rounded-[2px] {color}"></span>
		{/each}
		More
	</div>
</div>