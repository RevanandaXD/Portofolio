<script lang="ts">
	import pkg from '../../../../package.json';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	type SectionId = 'home' | 'about' | 'work' | 'tech' | 'activity' | 'certificates' | 'contact';

	interface NavItem {
		id: string;
		label: string;
		href: string;
	}

	const sectionIds: SectionId[] = [
		'home',
		'about',
		'work',
		'tech',
		'activity',
		'certificates',
		'contact'
	];

	const t = $derived(translations[i18n.lang]);

	const navItems = $derived<NavItem[]>([
		{ id: 'home', label: t.nav.home, href: '/' },
		{ id: 'about', label: t.nav.about, href: '/#about' },
		{ id: 'work', label: t.nav.work, href: '/#work' },
		{ id: 'tech', label: t.nav.tech, href: '/#tech' },
		{ id: 'activity', label: t.nav.activity, href: '/#activity' },
		{ id: 'certificates', label: t.nav.certificates, href: '/#certificates' },
		{ id: 'contact', label: t.nav.contact, href: '/#contact' }
	]);

	const socialLinks = [
		{ label: 'GitHub', icon: 'simple-icons:github', href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: 'simple-icons:linkedin', href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: 'simple-icons:instagram', href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: 'simple-icons:wakatime', href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));

	const navItemClass =
		'relative before:absolute before:top-1/2 before:left-[3.5px] before:h-[calc(100%_+_var(--gap))] before:w-px before:bg-swiss-border last:before:hidden';

	function isSectionId(value: string): value is SectionId {
		return sectionIds.includes(value as SectionId);
	}

	function sectionFromHash(hash: string): SectionId | null {
		const id = hash.replace(/^#/, '');
		return isSectionId(id) ? id : null;
	}

	function sectionFromHref(href: string): SectionId | null {
		const [, hash] = href.split('#');
		return hash ? sectionFromHash(hash) : null;
	}

	let activeSection = $state<SectionId>(sectionFromHash(page.url.hash) ?? 'home');
	let mobileMenuOpen = $state(false);

	const activeId = $derived(
		page.url.pathname.startsWith('/project') || page.url.pathname.startsWith('/work')
			? 'work'
			: activeSection
	);

	$effect(() => {
		if (page.url.pathname !== '/') return;

		const hashSection = sectionFromHash(page.url.hash);
		if (hashSection) activeSection = hashSection;

		const sections = sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) activeSection = entry.target.id as SectionId;
				}
			},
			{ rootMargin: '-25% 0px -60% 0px', threshold: 0 }
		);

		for (const section of sections) {
			observer.observe(section);
		}

		return () => observer.disconnect();
	});

	function handleNavClick(item: NavItem) {
		mobileMenuOpen = false;

		const section = sectionFromHref(item.href);
		if (section) activeSection = section;
	}
</script>

{#snippet navLink(item: NavItem, sizeClass: string)}
	{@const isActive = activeId === item.id}
	<a
		href={item.href}
		onclick={() => handleNavClick(item)}
		aria-current={isActive ? 'location' : undefined}
		class="group flex items-center gap-3 py-1 font-medium transition-colors duration-200 {sizeClass} {isActive
			? 'text-swiss-ink'
			: 'text-swiss-muted hover:text-swiss-ink'}"
	>
		<span
			class="relative z-10 h-2 w-2 shrink-0 rounded-full border transition-colors duration-200 {isActive
				? 'border-swiss-accent bg-swiss-accent'
				: 'border-swiss-border bg-swiss-bg group-hover:border-swiss-muted'}"
			aria-hidden="true"
		></span>
		<span>{item.label}</span>
	</a>
{/snippet}

<!-- Mobile Header + Navigation -->
<div class="sticky top-0 z-[60] lg:hidden">
	<header
		class="flex items-center justify-between border-b border-swiss-border bg-swiss-bg px-6 py-4"
	>
		<a
			href="/#home"
			class="min-w-0 truncate pr-3 text-sm font-semibold tracking-tight text-swiss-ink"
		>
			{aboutMe.name}
		</a>

		<div class="flex shrink-0 items-center gap-2">
			<button
				type="button"
				onclick={() => i18n.toggle()}
				aria-label="Toggle language"
				class="border border-swiss-border px-2 py-1 text-[11px] font-medium tracking-wider text-swiss-muted uppercase transition-colors hover:border-swiss-ink hover:text-swiss-ink"
			>
				<span class={i18n.lang === 'id' ? 'text-swiss-accent' : ''}>ID</span>
				<span class="mx-1 text-swiss-border">/</span>
				<span class={i18n.lang === 'en' ? 'text-swiss-accent' : ''}>EN</span>
			</button>

			{#if aboutMe.resumeUrl}
				<a
					href={aboutMe.resumeUrl}
					download="CV_Revananda_Islami_Pasha.pdf"
					aria-label="Download CV"
					class="inline-flex items-center gap-1 border border-swiss-border px-2 py-1 text-[11px] font-medium tracking-wider text-swiss-ink uppercase transition-colors hover:border-swiss-accent hover:text-swiss-accent"
				>
					<Icon icon="lucide:download" width="12" height="12" />
					<span>CV</span>
				</a>
			{/if}

			<button
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-navigation"
				aria-label="Toggle menu"
				class="text-swiss-muted transition-colors hover:text-swiss-ink"
			>
				<Icon icon={mobileMenuOpen ? 'lucide:x' : 'lucide:menu'} width="20" height="20" />
			</button>
		</div>
	</header>

	{#if mobileMenuOpen}
		<nav
			id="mobile-navigation"
			aria-label="Mobile Navigation"
			class="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-swiss-border bg-swiss-bg px-6 py-6"
		>
			<ul class="flex flex-col gap-(--gap) [--gap:1rem]">
				{#each navItems as item (item.id)}
					<li class={navItemClass}>{@render navLink(item, 'text-base')}</li>
				{/each}
			</ul>

			<div class="mt-6 flex items-center gap-4 border-t border-swiss-border pt-4">
				{#each socialLinks as link (link.label)}
					<a
						href={link.href}
						target="_blank"
						rel="noreferrer"
						aria-label={link.label}
						class="text-swiss-muted transition-colors hover:text-swiss-ink"
					>
						<Icon icon={link.icon} width="18" height="18" />
					</a>
				{/each}
			</div>
		</nav>
	{/if}
</div>

<!-- Desktop Sidebar -->
<aside
	class="hidden border-r border-swiss-border bg-swiss-bg lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:px-8 lg:py-12"
>
	<div>
		<a href="/#home" class="block">
			<h2 class="text-lg font-semibold tracking-tight text-swiss-ink">{aboutMe.name}</h2>
			<p class="mt-1 text-sm text-swiss-muted">{aboutMe.passion}</p>
		</a>

		<nav aria-label="Primary Navigation" class="mt-14">
			<ul class="flex flex-col gap-(--gap) [--gap:0.75rem]">
				{#each navItems as item (item.id)}
					<li class={navItemClass}>{@render navLink(item, 'text-sm')}</li>
				{/each}
			</ul>
		</nav>
	</div>

	<div class="space-y-4">
		<div class="flex flex-wrap items-center gap-2">
			<button
				type="button"
				onclick={() => i18n.toggle()}
				aria-label="Toggle language"
				class="inline-flex items-center border border-swiss-border px-2.5 py-1 text-[11px] font-medium tracking-wider text-swiss-muted uppercase transition-colors hover:border-swiss-ink hover:text-swiss-ink"
			>
				<span class={i18n.lang === 'id' ? 'text-swiss-accent' : ''}>ID</span>
				<span class="mx-1.5 text-swiss-border">/</span>
				<span class={i18n.lang === 'en' ? 'text-swiss-accent' : ''}>EN</span>
			</button>
			{#if aboutMe.resumeUrl}
				<a
					href={aboutMe.resumeUrl}
					download="CV_Revananda_Islami_Pasha.pdf"
					class="inline-flex items-center gap-1.5 border border-swiss-border px-2.5 py-1 text-[11px] font-medium tracking-wider text-swiss-ink uppercase transition-colors hover:border-swiss-accent hover:text-swiss-accent"
				>
					<Icon icon="lucide:download" width="12" height="12" />
					<span>CV</span>
				</a>
			{/if}
		</div>
		<p class="text-xs text-swiss-muted">{aboutMe.city}, {aboutMe.country}</p>
		<div class="flex flex-wrap gap-4">
			{#each socialLinks as link (link.label)}
				<a
					href={link.href}
					target="_blank"
					rel="noreferrer"
					aria-label={link.label}
					class="text-swiss-muted transition-colors hover:text-swiss-ink"
				>
					<Icon icon={link.icon} width="18" height="18" />
				</a>
			{/each}
		</div>
	</div>
</aside>
