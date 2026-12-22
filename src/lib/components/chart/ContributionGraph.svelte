<script lang="ts">
	import type { ContributionLevel, ContributionWeek } from '#lib/data/github.ts';
	import { i18n } from '#lib/i18n.svelte.ts';

	let { weeks, total }: { weeks: ContributionWeek[]; total: number } = $props();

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

	// tanggal 'YYYY-MM-DD' dibaca sebagai UTC, jadi diformat dan dihitung dalam UTC juga
	const format = (date: string, options: Intl.DateTimeFormatOptions) =>
		new Date(date).toLocaleDateString(locale, { ...options, timeZone: 'UTC' });

	const months = $derived.by(() => {
		const starts: { label: string; column: number }[] = [];
		let previous = '';
		weeks.forEach((week, i) => {
			const date = week.contributionDays[0].date;
			if (date.slice(0, 7) !== previous) {
				starts.push({ label: format(date, { month: 'short' }), column: i });
				previous = date.slice(0, 7);
			}
		});
		// buang label yang terlalu sempit supaya tidak bertabrakan
		return starts.filter((m, i) => (starts[i + 1]?.column ?? weeks.length) - m.column >= 3);
	});

	// 4 Januari 2026 = Minggu, dipakai untuk membuat nama Sen, Rab, Jum
	const dayLabels = $derived(
		[1, 3, 5].map((day) => ({ day, label: format(`2026-01-0${4 + day}`, { weekday: 'short' }) }))
	);

	const year = $derived(weeks[0]?.contributionDays[0]?.date.slice(0, 4));
	let active = $state<{ date: string; contributionCount: number } | null>(null);

	const describe = (day: { date: string; contributionCount: number }) =>
		`${day.contributionCount} ${word}, ${format(day.date, { day: 'numeric', month: 'long' })}`;

	// mulai dari minggu terbaru
	const scrollToEnd = (node: HTMLElement) => {
		node.scrollLeft = node.scrollWidth;
	};
</script>

<div class="border border-swiss-border bg-swiss-surface/40 p-4 sm:p-6">
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<p class="text-sm font-medium text-swiss-ink">
			{total} {word}{year ? ` ${isId ? 'di' : 'in'} ${year}` : ''}
		</p>
		<p class="h-4 text-xs text-swiss-muted" aria-live="polite">
			{active ? describe(active) : ''}
		</p>
	</div>

	<div
		data-lenis-prevent
		class="mt-5 overflow-x-auto overscroll-x-contain pb-2"
		style="scrollbar-width: thin; scrollbar-color: var(--color-swiss-border) transparent;"
		{@attach scrollToEnd}
	>
		<div
			class="grid min-w-160 gap-0.75 text-[10px] leading-none text-swiss-muted"
			style:grid-template-columns="2rem repeat({weeks.length}, minmax(0, 1fr))"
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

			{#each weeks as week, i (i)}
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