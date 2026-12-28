<script lang="ts">
	import { page } from '$app/state';
	import GithubIcon from '~icons/simple-icons/github';
	import LinkedinIcon from '~icons/simple-icons/linkedin';
	import InstagramIcon from '~icons/simple-icons/instagram';
	import WakatimeIcon from '~icons/simple-icons/wakatime';
	import SunIcon from '~icons/lucide/sun';
	import MoonIcon from '~icons/lucide/moon';
	import ArrowUpRightIcon from '~icons/lucide/arrow-up-right';
	import XIcon from '~icons/lucide/x';
	import MenuIcon from '~icons/lucide/menu';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { theme } from '#lib/theme.svelte.ts';

	const sectionIds = [
		'home',
		'about',
		'work',
		'tech',
		'activity',
		'certificates',
		'contact'
	] as const;
	type SectionId = (typeof sectionIds)[number];

	const t = $derived(translations[i18n.lang]);
	const navItems = $derived(
		sectionIds.map((id) => ({ id, label: t.nav[id], href: id === 'home' ? '/' : `/#${id}` }))
	);

	const socialLinks = [
		{ label: 'GitHub', icon: GithubIcon, href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: LinkedinIcon, href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: InstagramIcon, href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: WakatimeIcon, href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));

	let menuOpen = $state(false);

	function sectionFromHash(hash: string): SectionId | null {
		const id = hash.replace(/^#/, '') as SectionId;
		return sectionIds.includes(id) ? id : null;
	}

	let activeSection = $state<SectionId>(sectionFromHash(page.url.hash) ?? 'home');

	const activeId = $derived(
		page.url.pathname.startsWith('/project') || page.url.pathname.startsWith('/work')
			? 'work'
			: activeSection
	);

	$effect(() => {
		if (page.url.pathname !== '/') return;

		const hashSection = sectionFromHash(page.url.hash);
		if (hashSection) activeSection = hashSection;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) activeSection = entry.target.id as SectionId;
				}
			},
			{ rootMargin: '-25% 0px -60% 0px' }
		);
		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	});

	function go(id: SectionId) {
		activeSection = id;
		menuOpen = false;
	}
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<header
	class="sticky top-3 z-60 mx-3 overflow-hidden rounded-xl border border-swiss-border bg-swiss-bg/90 backdrop-blur-md sm:top-4 sm:mx-4 lg:mx-auto lg:max-w-6xl lg:rounded-full lg:px-4"
>
	<div class="flex h-14 items-center justify-between gap-4 px-4 sm:px-5">
		<a
			href="/#home"
			onclick={() => go('home')}
			class="min-w-0 truncate text-[15px] font-semibold tracking-tight text-swiss-ink transition-colors hover:text-swiss-accent"
		>
			{aboutMe.name}<span class="ml-1 inline-block h-1 w-1 rounded-full bg-swiss-accent" aria-hidden="true"></span>
		</a>

		<nav aria-label="Primary Navigation" class="hidden h-full lg:block">
			<ul class="flex h-full items-center gap-5 xl:gap-6">
				{#each navItems as item (item.id)}
					<li class="h-full">
						<a
							href={item.href}
							onclick={() => go(item.id)}
							aria-current={activeId === item.id ? 'location' : undefined}
							class="flex h-full items-center border-b-2 text-[13px] transition-colors hover:text-swiss-ink {activeId === item.id
								? 'border-swiss-accent text-swiss-ink'
								: 'border-transparent text-swiss-muted'}"
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="flex shrink-0 items-center gap-3 text-[11px] font-medium tracking-[0.16em] uppercase sm:gap-4">
			<button
				type="button"
				onclick={() => i18n.toggle()}
				aria-label="Toggle language"
				class="text-swiss-muted transition-colors hover:text-swiss-ink"
			>
				<span class={i18n.lang === 'id' ? 'text-swiss-ink' : ''}>ID</span>
				<span class="mx-0.5 text-swiss-border">/</span>
				<span class={i18n.lang === 'en' ? 'text-swiss-ink' : ''}>EN</span>
			</button>

			<button
				type="button"
				onclick={() => theme.toggle()}
				aria-label="Toggle theme"
				class="p-1 text-swiss-muted transition-colors hover:text-swiss-ink"
			>
				<span class="theme-icon-sun" aria-hidden="true">
					<SunIcon width="15" height="15" />
				</span>
				<span class="theme-icon-moon" aria-hidden="true">
					<MoonIcon width="15" height="15" />
				</span>
			</button>

			{#if aboutMe.resumeUrl}
				<a
					href={aboutMe.resumeUrl}
					download="CV_Revananda_Islami_Pasha.pdf"
					class="hidden items-center gap-1.5 rounded-full border border-swiss-border px-3.5 py-1.5 text-swiss-ink transition-colors hover:border-swiss-accent sm:inline-flex"
				>
					CV <ArrowUpRightIcon width="12" height="12" />
				</a>
			{/if}

			<button
				type="button"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="mobile-navigation"
				aria-label="Toggle menu"
				class="inline-flex p-1 text-swiss-muted transition-colors hover:text-swiss-ink lg:hidden"
			>
				{#if menuOpen}
					<XIcon width="20" height="20" />
				{:else}
					<MenuIcon width="20" height="20" />
				{/if}
			</button>
		</div>
	</div>

	{#if menuOpen}
		<nav
			id="mobile-navigation"
			aria-label="Mobile Navigation"
			class="max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-swiss-border px-4 py-4 sm:px-5 lg:hidden"
		>
			<ul class="flex flex-col">
				{#each navItems as item (item.id)}
					<li>
						<a
							href={item.href}
							onclick={() => go(item.id)}
							aria-current={activeId === item.id ? 'location' : undefined}
							class="flex items-center justify-between py-2.5 text-sm transition-colors {activeId === item.id
								? 'text-swiss-accent'
								: 'text-swiss-muted hover:text-swiss-ink'}"
						>
							<span>{item.label}</span>
							{#if activeId === item.id}
								<span class="h-1 w-1 rounded-full bg-swiss-accent" aria-hidden="true"></span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>

			<div class="mt-4 flex items-center gap-4 border-t border-swiss-border pt-4">
				{#each socialLinks as link (link.label)}
					<a
						href={link.href}
						target="_blank"
						rel="noreferrer"
						aria-label={link.label}
						class="text-swiss-muted transition-colors hover:text-swiss-ink"
					>
						<link.icon width="17" height="17" />
					</a>
				{/each}
				{#if aboutMe.resumeUrl}
					<a
						href={aboutMe.resumeUrl}
						download="CV_Revananda_Islami_Pasha.pdf"
						class="ml-auto inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] text-swiss-muted uppercase transition-colors hover:text-swiss-ink sm:hidden"
					>
						CV <ArrowUpRightIcon width="12" height="12" />
					</a>
				{/if}
			</div>
		</nav>
	{/if}
</header>
