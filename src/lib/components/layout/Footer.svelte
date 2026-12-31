<script lang="ts">
	import GithubIcon from '~icons/simple-icons/github';
	import LinkedinIcon from '~icons/simple-icons/linkedin';
	import InstagramIcon from '~icons/simple-icons/instagram';
	import WakatimeIcon from '~icons/simple-icons/wakatime';
	import ArrowUpRightIcon from '~icons/lucide/arrow-up-right';
	import ArrowUpIcon from '~icons/lucide/arrow-up';
	import DownloadIcon from '~icons/lucide/download';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import { scrollToTop } from '#lib/scroll.ts';

	const year = new Date().getFullYear();
	const wordmark = aboutMe.name.split(' ')[0];
	const t = $derived(translations[i18n.lang]);

	const navLinks = $derived([
		{ label: t.nav.about, href: '/#about' },
		{ label: t.nav.experience, href: '/#experience' },
		{ label: t.nav.work, href: '/#work' },
		{ label: t.project.viewAll, href: '/project' },
		{ label: t.nav.tech, href: '/#tech' },
		{ label: t.nav.activity, href: '/#activity' },
		{ label: t.nav.certificates, href: '/#certificates' },
		{ label: t.nav.contact, href: '/#contact' }
	]);

	const socialLinks = [
		{ label: 'GitHub', icon: GithubIcon, href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: LinkedinIcon, href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: InstagramIcon, href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: WakatimeIcon, href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));

	function backToTop() {
		scrollToTop();
	}
</script>

<footer
	class="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-swiss-surface"
>
	<div class="mx-auto max-w-7xl px-6 pt-12 sm:pt-14">
		<!-- Top columns -->
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-8" use:reveal={{ y: 20, duration: 0.8 }}>
			<!-- Brand / Contact -->
			<div class="lg:col-span-6">
				<a
					href="/#home"
					class="inline-flex items-center text-base font-semibold tracking-tight text-swiss-ink transition-colors hover:text-swiss-accent"
				>
					{aboutMe.name}
				</a>
				<p class="mt-3 max-w-sm text-sm leading-relaxed text-swiss-muted">
					{aboutMe.passion} · {aboutMe.city}, {aboutMe.country}
				</p>

				<div class="mt-6 flex flex-wrap items-center gap-3">
					<a
						href={`mailto:${aboutMe.email}`}
						class="group inline-flex items-center gap-2 rounded-full border border-swiss-border bg-swiss-surface px-4 py-2 text-sm font-medium text-swiss-ink transition-all duration-300 hover:border-swiss-accent hover:text-swiss-accent"
					>
						<span>{aboutMe.email}</span>
						<ArrowUpRightIcon
							class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						/>
					</a>

					{#if aboutMe.resumeUrl}
						<a
							href={aboutMe.resumeUrl}
							download="CV_Revananda_Islami_Pasha.pdf"
							class="group inline-flex items-center gap-2 rounded-full border border-swiss-border px-4 py-2 text-sm text-swiss-muted transition-all duration-300 hover:border-swiss-ink/40 hover:text-swiss-ink"
						>
							<DownloadIcon class="h-3.5 w-3.5" />
							<span>{t.footer.downloadCv}</span>
						</a>
					{/if}
				</div>
			</div>

			<!-- Navigation -->
			<div class="lg:col-span-3">
				<h3 class="text-xs font-medium tracking-[0.14em] text-swiss-muted uppercase">
					{t.footer.navigation}
				</h3>
				<ul class="mt-4 space-y-2.5">
					{#each navLinks as link (link.href)}
						<li>
							<a
								href={link.href}
								class="inline-flex items-center text-sm text-swiss-ink/80 transition-colors duration-200 hover:text-swiss-accent"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Socials -->
			<div class="lg:col-span-3">
				<h3 class="text-xs font-medium tracking-[0.14em] text-swiss-muted uppercase">
					{t.footer.connect}
				</h3>
				<ul class="mt-4 space-y-2.5">
					{#each socialLinks as link (link.label)}
						<li>
							<a
								href={link.href}
								target="_blank"
								rel="me noopener noreferrer"
								class="group inline-flex items-center gap-2.5 text-sm text-swiss-ink/80 transition-colors duration-200 hover:text-swiss-ink"
							>
								<link.icon
									class="h-4 w-4 text-swiss-muted transition-colors group-hover:text-swiss-accent"
								/>
								<span>{link.label}</span>
								<ArrowUpRightIcon
									class="h-3 w-3 text-swiss-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-swiss-accent group-hover:opacity-100"
								/>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Meta bar -->
		<div
			class="mt-10 flex flex-col gap-4 text-xs text-swiss-muted sm:flex-row sm:items-center sm:justify-between"
		>
			<p>&copy; {year} {aboutMe.name}</p>

			<button
				type="button"
				onclick={backToTop}
				class="group inline-flex w-fit cursor-pointer items-center gap-2 text-xs text-swiss-muted transition-colors duration-200 hover:text-swiss-ink"
				aria-label={t.footer.backToTop}
			>
				<span>{t.footer.backToTop}</span>
				<span
					class="inline-flex h-6 w-6 items-center justify-center rounded-full border border-swiss-border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-swiss-accent group-hover:text-swiss-accent"
				>
					<ArrowUpIcon class="h-3 w-3" />
				</span>
			</button>
		</div>

		<!-- Compact large decorative wordmark -->
		<div
			aria-hidden="true"
			class="pointer-events-none mt-8 -mb-1 overflow-hidden text-center select-none sm:mt-10"
			use:reveal={{ y: 16, duration: 0.9, delay: 0.08 }}
		>
			<p
				class="footer-wordmark text-[clamp(3.6rem,15.5vw,13.5rem)] leading-[0.88] font-semibold tracking-tighter whitespace-nowrap"
			>
				{wordmark}<span class="text-swiss-accent/70">.</span>
			</p>
		</div>
	</div>
</footer>

<style>
	.footer-wordmark {
		font-family: var(--font-sans);
		color: color-mix(in srgb, var(--color-swiss-ink) 16%, transparent);
		mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
		-webkit-mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
	}
</style>
