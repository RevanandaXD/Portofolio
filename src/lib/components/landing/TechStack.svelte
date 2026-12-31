<script lang="ts">
	import { techIcons } from '#lib/data/technology.ts';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import ScrollHeading from '../ScrollHeading.svelte';

	type TechGroupKey = keyof (typeof translations)['id']['tech']['groups'];

	interface TechGroup {
		key: TechGroupKey;
		techs: string[];
	}

	const t = $derived(translations[i18n.lang].tech);
	const items = [...new Set(Object.values(aboutMe.techStack).flat())];

	const primaryGroups: TechGroup[] = [
		{
			key: 'interface',
			techs: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Svelte', 'SvelteKit']
		},
		{
			key: 'backend',
			techs: ['Node.js', 'Python', 'PHP', 'Go', 'Laravel', 'FastAPI']
		},
		{
			key: 'storage',
			techs: ['PostgreSQL', 'MySQL', 'Supabase', 'Cloudflare R2', 'Appwrite']
		},
		{
			key: 'deployment',
			techs: ['Docker', 'Nginx', 'Linux', 'GitHub Actions', 'Google Cloud', 'Cloudflare']
		}
	];

	const groupedTechs = new Set(primaryGroups.flatMap((group) => group.techs));
	const allGroups: TechGroup[] = [
		...primaryGroups,
		{
			key: 'tools',
			techs: items.filter((name) => !groupedTechs.has(name))
		}
	];

	const rows = $derived(
		allGroups
			.map((group) => ({
				key: group.key,
				...t.groups[group.key],
				items: group.techs.filter((name) => items.includes(name))
			}))
			.filter((group) => group.items.length > 0)
	);
</script>

<section
	id="tech"
	class="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-24 bg-swiss-surface"
>
	<div class="mx-auto max-w-7xl px-6 py-20 lg:py-24">
		<div class="mb-12" use:reveal={{ y: 20, duration: 0.8 }}>
			<ScrollHeading title={t.title} subtitle={t.subtitle} />
		</div>

		<div class="space-y-10">
			{#each rows as row, i (row.key)}
				<div
					class="grid gap-4 md:grid-cols-12 md:gap-8"
					use:reveal={{ y: 20, duration: 0.75, delay: i * 0.05 }}
				>
					<div class="md:col-span-4">
						<h3 class="text-base font-semibold text-swiss-ink">{row.title}</h3>
						<p class="mt-1 text-sm text-swiss-muted">{row.description}</p>
					</div>

					<ul
						class="grid grid-cols-2 content-start gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-4 md:col-span-8"
					>
						{#each row.items as name (name)}
							{@const meta = techIcons[name]}
							<li class="flex min-w-0 items-center gap-2 text-sm text-swiss-ink sm:text-base">
								{#if meta}
									<span
										class="flex h-4.5 w-4.5 shrink-0 items-center justify-center sm:h-5.5 sm:w-5.5"
										style:color={meta.color}
										aria-hidden="true"
									>
										<meta.icon class="h-full w-full" />
									</span>
								{/if}
								{name}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>
