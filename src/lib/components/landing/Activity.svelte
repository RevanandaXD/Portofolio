<script module lang="ts">
	import type { Contributions } from '#lib/data/github.ts';

	// Hidup selama tab belum di-refresh, tidak hilang saat komponen di-unmount
	const cache = new Map<number, Promise<Contributions | null>>();

	function load(year: number) {
		let request = cache.get(year);

		if (!request) {
			request = fetch(`/api/contributions?year=${year}`, {
				signal: AbortSignal.timeout(10000)
			})
				.then((res) => (res.ok ? (res.json() as Promise<Contributions>) : null))
				.catch(() => null)
				.then((data) => {
					// yang gagal tidak disimpan, supaya bisa dicoba lagi
					if (!data) cache.delete(year);
					return data;
				});
			cache.set(year, request);
		}

		return request;
	}
</script>

<script lang="ts">
	import ContributionGraph from '#lib/components/chart/ContributionGraph.svelte';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import ArrowUpRightIcon from '~icons/akar-icons/arrow-up-right';

	const currentYear = new Date().getFullYear();
	const years = Array.from({ length: Math.max(1, currentYear - 2024) }, (_, i) => currentYear - i);

	let year = $state(currentYear);
	let shown = $state.raw<{ year: number; data: Contributions } | null>(null);
	let failed = $state(false);

	const contrib = $derived(shown?.data ?? null);
	const loading = $derived(!failed && shown?.year !== year);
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
		const selected = year;
		let active = true;

		load(selected).then((data) => {
			if (!active) return;

			if (data) {
				shown = { year: selected, data };
				// prefetch tahun sebelumnya
				if (years.includes(selected - 1)) load(selected - 1);
			} else {
				failed = true;
				// balik ke tahun terakhir yang berhasil
				if (shown) year = shown.year;
			}
		});

		return () => {
			active = false;
		};
	});

	function changeYear(next: number) {
		failed = false;
		year = next;
	}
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
			<div class:opacity-60={loading} class="transition-opacity duration-200" aria-busy={loading}>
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
					{year}
					{years}
					onYearChange={changeYear}
				/>
			</div>

			{#if failed}
				<p class="mt-3 text-sm text-swiss-muted" role="status">{t.unavailable}</p>
			{/if}
		{:else}
			<p class="py-4 text-sm text-swiss-muted" role="status">
				{#if failed}
					{t.unavailable}
				{:else}
					{i18n.lang === 'id' ? 'Memuat data kontribusi...' : 'Loading contributions...'}
				{/if}
			</p>
		{/if}
	</div>
</section>