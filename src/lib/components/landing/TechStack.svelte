<script lang="ts">
	import Icon from '@iconify/svelte';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].tech);

	type TechMeta = { icon: string; color: string };

	const techIcons: Record<string, TechMeta> = {
		JavaScript: { icon: 'simple-icons:javascript', color: '#F7DF1E' },
		TypeScript: { icon: 'simple-icons:typescript', color: '#3178C6' },
		Python: { icon: 'simple-icons:python', color: '#3776AB' },
		PHP: { icon: 'simple-icons:php', color: '#777BB4' },
		Go: { icon: 'simple-icons:go', color: '#00ADD8' },
		React: { icon: 'simple-icons:react', color: '#61DAFB' },
		'Next.js': { icon: 'simple-icons:nextdotjs', color: '#FFFFFF' },
		SvelteKit: { icon: 'simple-icons:svelte', color: '#FF3E00' },
		Svelte: { icon: 'simple-icons:svelte', color: '#FF3E00' },
		'Node.js': { icon: 'simple-icons:nodedotjs', color: '#5FA04E' },
		Laravel: { icon: 'simple-icons:laravel', color: '#FF2D20' },
		FastAPI: { icon: 'simple-icons:fastapi', color: '#009688' },
		PostgreSQL: { icon: 'simple-icons:postgresql', color: '#4169E1' },
		MySQL: { icon: 'simple-icons:mysql', color: '#4479A1' },
		Supabase: { icon: 'simple-icons:supabase', color: '#3FCF8E' },
		Docker: { icon: 'simple-icons:docker', color: '#6172FF' },
		Nginx: { icon: 'simple-icons:nginx', color: '#009639' },
		Linux: { icon: 'simple-icons:linux', color: '#FCC624' },
		'GitHub Actions': { icon: 'simple-icons:githubactions', color: '#2088FF' },
		'Google Cloud': { icon: 'simple-icons:googlecloud', color: '#4285F4' },
		Cloudflare: { icon: 'simple-icons:cloudflare', color: '#F38020' },
		Git: { icon: 'simple-icons:git', color: '#F03C2E' },
		GitHub: { icon: 'simple-icons:github', color: '#FFFFFF' },
		GitLab: { icon: 'simple-icons:gitlab', color: '#FC6D26' },
		'VS Code': { icon: 'simple-icons:visualstudiocode', color: '#007ACC' },
		Yaak: { icon: 'simple-icons:yaak', color: '#814EDF' }
	};

	const fallback: TechMeta = { icon: 'lucide:code', color: '#FF460E' };
	const getMeta = (name: string): TechMeta => techIcons[name] ?? fallback;

	const techItems = $derived([...new Set(Object.values(aboutMe.techStack).flat())]);

	// bagi jadi 2 baris
	const half = $derived(Math.ceil(techItems.length / 2));
	const rows = $derived([
		{ items: techItems.slice(0, half), reverse: false },
		{ items: techItems.slice(half), reverse: true }
	]);
</script>

{#snippet card(item: string)}
	{@const meta = getMeta(item)}
	<li
		class="group flex h-17 w-20 shrink-0 flex-col items-center gap-1.5 border border-swiss-border bg-swiss-surface/40 px-2 py-2 transition-colors hover:border-swiss-accent/60"
		style={`--brand-color: ${meta.color};`}
	>
		<span
			class="flex text-swiss-muted transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-(--brand-color)"
		>
			<Icon icon={meta.icon} width="26" height="26" />
		</span>
		<span
			class="text-center text-[10px] leading-tight text-swiss-muted opacity-60 transition group-hover:text-swiss-ink group-hover:opacity-100"
		>
			{item}
		</span>
	</li>
{/snippet}

<section id="tech" class="scroll-mt-20 pb-24 lg:scroll-mt-12 lg:pb-32">
	<div class="mt-20 border-t border-swiss-border pt-16">
		<div class="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
			<div>
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{t.eyebrow}</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-swiss-ink">
					{t.title}
				</h2>
			</div>
			<span class="text-xs text-swiss-muted">{t.subtitle}</span>
		</div>

		<div class="marquee-mask flex flex-col gap-4 overflow-hidden">
			{#each rows as row, r (r)}
				<div class="marquee" class:reverse={row.reverse}>
					<div class="marquee-track">
						{#each [0, 1] as copy (copy)}
							<ul class="marquee-group" aria-hidden={copy === 1 ? 'true' : undefined}>
								{#each row.items as item (item)}
									{@render card(item)}
								{/each}
							</ul>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
