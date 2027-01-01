<script lang="ts">
	import type { ContributionLevel, ContributionWeek } from '#lib/data/github.ts';
	import { i18n } from '#lib/i18n.svelte.ts';

	let {
		weeks,
		total,
		year: selectedYear,
		years,
		onYearChange
	}: {
		weeks: ContributionWeek[];
		total: number;
		year?: number;
		years?: number[];
		onYearChange?: (year: number) => void;
	} = $props();

	const level: Record<ContributionLevel, string> = {
		NONE: 'bg-swiss-border/40',
		FIRST_QUARTILE: 'bg-swiss-accent/25',
		SECOND_QUARTILE: 'bg-swiss-accent/50',
		THIRD_QUARTILE: 'bg-swiss-accent/75',
		FOURTH_QUARTILE: 'bg-swiss-accent'
	};

	const isId = $derived(i18n.lang === 'id');
	const locale = $derived(isId ? 'id-ID' : 'en-US');
	const word = $derived(isId ? 'kontribusi' : 'contributions');
	const format = (date: string, options: Intl.DateTimeFormatOptions) =>
		new Date(date).toLocaleDateString(locale, { ...options, timeZone: 'UTC' });

	const displayWeeks = $derived.by(() => {
		const y = selectedYear ?? Number(weeks[0]?.contributionDays[0]?.date.slice(0, 4));
		if (!y) return weeks;
		const map = new Map<string, ContributionWeek['contributionDays'][number]>();
		for (const w of weeks) for (const d of w.contributionDays) map.set(d.date, d);

		const result: ContributionWeek[] = [];
		let week: ContributionWeek['contributionDays'] = [];
		const cursor = new Date(Date.UTC(y, 0, 1));
		const end = new Date(Date.UTC(y, 11, 31));

		while (cursor <= end) {
			const iso = cursor.toISOString().slice(0, 10);
			week.push(map.get(iso) ?? { date: iso, contributionCount: 0, contributionLevel: 'NONE' });
			if (cursor.getUTCDay() === 6 || cursor.getTime() === end.getTime()) {
				result.push({ contributionDays: week });
				week = [];
			}
			cursor.setUTCDate(cursor.getUTCDate() + 1);
		}
		return result;
	});

	const months = $derived.by(() => {
		const starts: { label: string; column: number }[] = [];
		let previous = '';
		displayWeeks.forEach((week, i) => {
			const date = week.contributionDays[0]?.date;
			if (!date) return;
			const key = date.slice(0, 7);
			if (key !== previous) {
				starts.push({ label: format(date, { month: 'short' }), column: i });
				previous = key;
			}
		});
		return starts.filter((m, i) => (starts[i + 1]?.column ?? displayWeeks.length) - m.column >= 2);
	});

	const dayLabels = $derived(
		[1, 3, 5].map((day) => ({ day, label: format(`2026-01-0${4 + day}`, { weekday: 'short' }) }))
	);

	const year = $derived(selectedYear ?? Number(weeks[0]?.contributionDays[0]?.date.slice(0, 4)));
	let active = $state<{ date: string; contributionCount: number } | null>(null);

	const describe = (day: { date: string; contributionCount: number }) =>
		`${day.contributionCount} ${word}, ${format(day.date, { day: 'numeric', month: 'long' })}`;

	let scroller = $state<HTMLDivElement>();

	$effect(() => {
		displayWeeks.length;
		if (scroller) scroller.scrollLeft = scroller.scrollWidth;
	});
</script>

<div class="border border-swiss-border bg-swiss-surface/40 p-4 sm:p-6">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
			<p class="text-sm font-medium text-swiss-ink">
				{total.toLocaleString(locale)} {word}
			</p>
			<p class="h-4 text-xs text-swiss-muted" aria-live="polite">
				{active ? describe(active) : ''}
			</p>
		</div>

		{#if years?.length && onYearChange}
			<label class="inline-flex items-center gap-2 text-xs text-swiss-muted">
				<span>{isId ? 'Tahun' : 'Year'}</span>
				<select
					class="border border-swiss-border bg-swiss-bg px-2 py-1 text-xs text-swiss-ink outline-none transition-colors focus:border-swiss-accent"
					value={year}
					onchange={(e) => onYearChange(Number((e.currentTarget as HTMLSelectElement).value))}
				>
					{#each years as y (y)}
						<option value={y}>{y}</option>
					{/each}
				</select>
			</label>
		{:else if year}
			<span class="text-xs text-swiss-muted">{year}</span>
		{/if}
	</div>

	<div
		bind:this={scroller}
		data-lenis-prevent
		class="mt-5 overflow-x-auto overscroll-x-contain pb-2"
		style="scrollbar-width: thin; scrollbar-color: var(--color-swiss-border) transparent;"
	>
		<div
			class="grid gap-0.75 text-[10px] leading-none text-swiss-muted"
			style:grid-template-columns="2rem repeat({displayWeeks.length}, 0.875rem)"
			role="img"
			aria-label="GitHub contribution calendar"
			onpointerleave={() => (active = null)}
		>
			{#each months as month (month.column)}
				<span class="pb-1 whitespace-nowrap" style="grid-row: 1; grid-column: {month.column + 2}">
					{month.label}
				</span>
			{/each}

			{#each dayLabels as item (item.day)}
				<span class="self-center" style="grid-column: 1; grid-row: {item.day + 2}">
					{item.label}
				</span>
			{/each}

			{#each displayWeeks as week, i (i)}
				{#each week.contributionDays as day (day.date)}
					<div
						class="aspect-square rounded-xs hover:ring-1 hover:ring-swiss-ink {level[day.contributionLevel]}"
						style="grid-column: {i + 2}; grid-row: {new Date(day.date).getUTCDay() + 2}"
						title={describe(day)}
						role="presentation"
						onpointerenter={() => (active = day)}
					></div>
				{/each}
			{/each}
		</div>
	</div>

	<div class="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-swiss-muted">
		{isId ? 'Sedikit' : 'Less'}
		{#each Object.values(level) as color (color)}
			<span class="size-3 rounded-xs {color}"></span>
		{/each}
		{isId ? 'Banyak' : 'More'}
	</div>
</div>