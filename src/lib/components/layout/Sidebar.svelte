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
	import PanelLeftCloseIcon from '~icons/lucide/panel-left-close';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { theme } from '#lib/theme.svelte.ts';

	type SectionId = 'home' | 'about' | 'experience' | 'work' | 'tech' | 'activity' | 'certificates' | 'contact';

	interface NavItem {
		id: string;
		label: string;
		href: string;
	}

	const sectionIds: SectionId[] = [
		'home',
		'about',
		'experience',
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
		{ id: 'experience', label: t.nav.experience, href: '/#experience' },
		{ id: 'work', label: t.nav.work, href: '/#work' },
		{ id: 'tech', label: t.nav.tech, href: '/#tech' },
		{ id: 'activity', label: t.nav.activity, href: '/#activity' },
		{ id: 'certificates', label: t.nav.certificates, href: '/#certificates' },
		{ id: 'contact', label: t.nav.contact, href: '/#contact' }
	]);

	const socialLinks = [
		{ label: 'GitHub', icon: GithubIcon, href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: LinkedinIcon, href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: InstagramIcon, href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: WakatimeIcon, href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));

	let { open = $bindable(true) }: { open?: boolean } = $props();

	let mobileMenuOpen = $state(false);
	let hoveredId = $state<string | null>(null);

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

	const activeId = $derived(
		page.url.pathname.startsWith('/project') || page.url.pathname.startsWith('/work')
			? 'work'
			: activeSection
	);

	const displayItem = $derived.by(() => {
		const targetId = hoveredId ?? activeId;
		const index = navItems.findIndex((item) => item.id === targetId);
		const item = index >= 0 ? navItems[index] : navItems[0];
		return { index: Math.max(index, 0), label: item?.label ?? '' };
	});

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

	function indexLabel(index: number): string {
		return String(index + 1).padStart(2, '0');
	}
</script>

{#snippet navLink(item: NavItem, index: number, sizeClass: string)}
	{@const isActive = activeId === item.id}
	{@const isHovered = hoveredId === item.id}
	<a
		href={item.href}
		onclick={() => handleNavClick(item)}
		onmouseenter={() => (hoveredId = item.id)}
		onmouseleave={() => (hoveredId = null)}
		onfocus={() => (hoveredId = item.id)}
		onblur={() => (hoveredId = null)}
		aria-current={isActive ? 'location' : undefined}
		class="group relative flex items-center gap-4 py-1.5 {sizeClass}"
	>
		<!-- active/hover indicator line -->
		<span
			class="absolute top-1/2 -left-5 h-px -translate-y-1/2 bg-swiss-accent transition-all duration-300 ease-out {isActive || isHovered
				? 'w-3 opacity-100'
				: 'w-0 opacity-0'}"
			aria-hidden="true"
		></span>

		<span
			class="w-5 shrink-0 font-mono text-[10px] tracking-[0.08em] transition-all duration-300 {isActive
				? 'translate-x-0 text-swiss-accent'
				: isHovered
					? 'translate-x-0 text-swiss-muted'
					: 'text-swiss-muted/60'}"
			aria-hidden="true"
		>
			{indexLabel(index)}
		</span>

		<span
			class="flex-1 transition-all duration-300 ease-out {isActive
				? 'translate-x-0 text-swiss-ink'
				: isHovered
					? 'translate-x-1 text-swiss-ink'
					: 'translate-x-0 text-swiss-muted'}"
		>
			{item.label}
		</span>

		<span
			class="shrink-0 transition-all duration-300 ease-out {isActive || isHovered
				? 'translate-x-0 text-swiss-accent opacity-100'
				: '-translate-x-2 opacity-0'}"
			aria-hidden="true"
		>
			<ArrowUpRightIcon width="13" height="13" />
		</span>
	</a>
{/snippet}

{#snippet themeToggle()}
	<button
		type="button"
		onclick={() => theme.toggle()}
		aria-label="Toggle theme"
		title="Toggle theme"
		class="inline-flex items-center justify-center p-1 text-swiss-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-swiss-ink"
	>
		<span class="theme-icon-sun" aria-hidden="true">
			<SunIcon width="15" height="15" />
		</span>
		<span class="theme-icon-moon" aria-hidden="true">
			<MoonIcon width="15" height="15" />
		</span>
	</button>
{/snippet}

<!-- Mobile Header + Navigation -->
<div class="sticky top-0 z-60 lg:hidden">
	<header
		class="flex items-center justify-between bg-swiss-bg px-6 py-4"
	>
		<a
			href="/#home"
			class="flex min-w-0 items-center gap-2 truncate pr-3 text-sm font-medium tracking-tight text-swiss-ink transition-colors duration-300 hover:text-swiss-accent"
		>
			<span class="truncate">{aboutMe.name}</span>
		</a>

		<div class="flex shrink-0 items-center gap-3">
			{@render themeToggle()}

			<button
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-navigation"
				aria-label="Toggle menu"
				class="text-swiss-muted transition-all duration-300 hover:rotate-90 hover:text-swiss-ink {mobileMenuOpen
					? 'rotate-90 text-swiss-ink'
					: ''}"
			>
				{#if mobileMenuOpen}
					<XIcon width="20" height="20" />
				{:else}
					<MenuIcon width="20" height="20" />
				{/if}
			</button>
		</div>
	</header>

	{#if mobileMenuOpen}
		<nav
			id="mobile-navigation"
			aria-label="Mobile Navigation"
			class="scene-enter max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-swiss-bg px-6 py-8"
		>
			<div class="mb-8 flex items-end justify-between">
				<p class="font-mono text-[10px] tracking-[0.18em] text-swiss-muted/70 uppercase">Navigation</p>
				{#key displayItem.index}
					<p class="scene-number font-mono text-4xl leading-none font-medium tracking-tight text-swiss-ink/[0.06]">
						{indexLabel(displayItem.index)}
					</p>
				{/key}
			</div>

			<ul class="flex flex-col gap-3">
				{#each navItems as item, i (item.id)}
					<li class="scene-item" style:animation-delay="{i * 35}ms">
						{@render navLink(item, i, 'text-base')}
					</li>
				{/each}
			</ul>

			<div class="mt-10 flex items-end justify-between gap-6 border-t border-swiss-border pt-6">
				<div class="flex flex-col gap-4">
					<ul class="flex items-center gap-4">
						{#each socialLinks as link (link.label)}
							<li>
								<a
									href={link.href}
									target="_blank"
									rel="noreferrer"
									aria-label={link.label}
									class="inline-flex text-swiss-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-swiss-ink"
								>
									<link.icon width="17" height="17" />
								</a>
							</li>
						{/each}
					</ul>
					{#if aboutMe.resumeUrl}
						<a
							href={aboutMe.resumeUrl}
							download="CV_Revananda_Islami_Pasha.pdf"
							class="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-swiss-muted uppercase transition-colors duration-300 hover:text-swiss-ink"
						>
							<span>CV</span>
							<span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
								<ArrowUpRightIcon width="12" height="12" />
							</span>
						</a>
					{/if}
				</div>

				<button
					type="button"
					onclick={() => i18n.toggle()}
					aria-label="Toggle language"
					class="text-[11px] font-medium tracking-[0.16em] text-swiss-muted uppercase transition-colors duration-300 hover:text-swiss-ink"
				>
					<span class={i18n.lang === 'id' ? 'text-swiss-ink' : ''}>ID</span>
					<span class="mx-1 text-swiss-border">/</span>
					<span class={i18n.lang === 'en' ? 'text-swiss-ink' : ''}>EN</span>
				</button>
			</div>
		</nav>
	{/if}
</div>

<!-- Desktop Sidebar -->
{#if open}
<aside
	class="group/sidebar relative hidden overflow-hidden border-r border-swiss-border bg-swiss-bg lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:px-8 lg:py-10 xl:px-10"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute top-8 right-6 select-none"
	>
		{#key displayItem.index}
			<p class="scene-number font-mono text-[7rem] leading-none font-medium tracking-tighter text-swiss-ink/[0.035] xl:text-[8rem]">
				{indexLabel(displayItem.index)}
			</p>
		{/key}
	</div>

	<div class="relative">
		<!-- Identity -->
		<div class="flex items-start justify-between gap-4">
			<a href="/#home" class="group block min-w-0">
				<p class="text-[15px] font-medium tracking-tight text-swiss-ink transition-colors duration-300 group-hover:text-swiss-accent">
					{aboutMe.name}
				</p>
				<div class="mt-2 flex items-center gap-3">
					<p class="text-[13px] leading-relaxed text-swiss-muted transition-colors duration-300">
						{aboutMe.passion}
					</p>
				</div>
			</a>
			<button
				type="button"
				onclick={() => (open = false)}
				aria-label="Hide sidebar"
				title="Hide sidebar"
				class="mt-0.5 inline-flex shrink-0 items-center justify-center text-swiss-muted/70 transition-colors duration-300 hover:text-swiss-ink"
			>
				<PanelLeftCloseIcon width="16" height="16" />
			</button>
		</div>

		<!-- Navigation -->
		<nav aria-label="Primary Navigation" class="mt-16">
			<div class="mb-6 flex items-center justify-between gap-4">
				<p class="font-mono text-[10px] tracking-[0.18em] text-swiss-muted/70 uppercase">
					Index
				</p>
				{#key displayItem.label}
					<p class="scene-label max-w-[10rem] truncate text-right font-mono text-[10px] tracking-[0.14em] text-swiss-muted/60 uppercase">
						{displayItem.label}
					</p>
				{/key}
			</div>
			<ul class="flex flex-col gap-1">
				{#each navItems as item, i (item.id)}
					<li>{@render navLink(item, i, 'text-[13px]')}</li>
				{/each}
			</ul>
		</nav>
	</div>

	<div class="relative mt-16 flex flex-col gap-8">
		<div class="flex flex-col gap-3">
			<p class="font-mono text-[10px] tracking-[0.18em] text-swiss-muted/70 uppercase">
				{aboutMe.city}, {aboutMe.country}
			</p>
			<ul class="flex items-center gap-4">
				{#each socialLinks as link (link.label)}
					<li>
						<a
							href={link.href}
							target="_blank"
							rel="noreferrer"
							aria-label={link.label}
							class="inline-flex text-swiss-muted transition-all duration-300 hover:-translate-y-1 hover:text-swiss-ink"
						>
							<link.icon width="16" height="16" />
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<div class="flex items-center justify-between gap-4 border-t border-swiss-border pt-5 text-[11px] font-medium tracking-[0.16em] uppercase">
			<div class="flex items-center gap-4">
				<button
					type="button"
					onclick={() => i18n.toggle()}
					aria-label="Toggle language"
					class="text-swiss-muted transition-colors duration-300 hover:text-swiss-ink"
				>
					<span class="transition-colors duration-300 {i18n.lang === 'id' ? 'text-swiss-ink' : ''}">ID</span>
					<span class="mx-1 text-swiss-border">/</span>
					<span class="transition-colors duration-300 {i18n.lang === 'en' ? 'text-swiss-ink' : ''}">EN</span>
				</button>
				{@render themeToggle()}
			</div>

			{#if aboutMe.resumeUrl}
				<a
					href={aboutMe.resumeUrl}
					download="CV_Revananda_Islami_Pasha.pdf"
					class="group inline-flex items-center gap-1.5 text-swiss-muted transition-colors duration-300 hover:text-swiss-ink"
				>
					<span>CV</span>
					<span class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
						<ArrowUpRightIcon width="12" height="12" />
					</span>
				</a>
			{/if}
		</div>
	</div>
</aside>
{/if}

<style>
	.scene-number {
		transition:
			opacity 280ms ease,
			transform 280ms ease;
		animation: scene-fade 320ms ease;
	}

	.scene-label {
		animation: scene-label 240ms ease;
	}

	.scene-enter {
		animation: scene-enter 260ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.scene-item {
		animation: scene-item 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	@keyframes scene-fade {
		from {
			opacity: 0;
			transform: translateY(8px) scale(0.98);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@keyframes scene-enter {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes scene-item {
		from {
			opacity: 0;
			transform: translateX(-10px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes scene-label {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.scene-number,
		.scene-enter,
		.scene-item,
		.scene-label {
			animation: none !important;
			transition: none !important;
		}
	}
</style>
