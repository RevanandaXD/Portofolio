<script lang="ts">
	import GithubIcon from '~icons/simple-icons/github';
	import LinkedinIcon from '~icons/simple-icons/linkedin';
	import InstagramIcon from '~icons/simple-icons/instagram';
	import WakatimeIcon from '~icons/simple-icons/wakatime';
	import ArrowUpRightIcon from '~icons/lucide/arrow-up-right';
	import ArrowUpIcon from '~icons/lucide/arrow-up';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const year = new Date().getFullYear();
	const wordmark = aboutMe.name.split(' ')[0];
	const t = $derived(translations[i18n.lang]);

	const socialLinks = [
		{ label: 'GitHub', icon: GithubIcon, href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: LinkedinIcon, href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: InstagramIcon, href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: WakatimeIcon, href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));

	function backToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer class="relative mt-24 overflow-hidden border-t border-swiss-border pt-10 sm:pt-14">
	<div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
		<!-- Identity / Contact -->
		<div class="max-w-md">
			<p class="font-mono text-[10px] tracking-[0.18em] text-swiss-muted/70 uppercase">
				{t.footer.getInTouch}
			</p>
			<a
				href={`mailto:${aboutMe.email}`}
				class="group mt-4 inline-flex items-center gap-3 text-lg font-medium tracking-tight text-swiss-ink transition-colors duration-300 hover:text-swiss-accent sm:text-xl"
			>
				<span>{aboutMe.email}</span>
				<span
					class="inline-flex h-8 w-8 items-center justify-center border border-swiss-border text-swiss-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-swiss-accent group-hover:text-swiss-accent"
					aria-hidden="true"
				>
					<ArrowUpRightIcon class="h-4 w-4" />
				</span>
			</a>
			<p class="mt-5 text-sm leading-relaxed text-swiss-muted">
				{aboutMe.city}, {aboutMe.country}
			</p>
		</div>

		<!-- Socials + Back to top -->
		<div class="flex items-end justify-between gap-8 lg:flex-col lg:items-end">
			<ul class="flex items-center gap-5">
				{#each socialLinks as link (link.label)}
					<li>
						<a
							href={link.href}
							target="_blank"
							rel="me noopener noreferrer"
							aria-label={link.label}
							title={link.label}
							class="group inline-flex items-center gap-2 text-sm text-swiss-muted transition-colors duration-300 hover:text-swiss-ink"
						>
							<link.icon
								class="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
							/>
							<span class="hidden text-[13px] sm:inline">{link.label}</span>
						</a>
					</li>
				{/each}
			</ul>

			<button
				type="button"
				onclick={backToTop}
				class="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-swiss-muted uppercase transition-colors duration-300 hover:text-swiss-ink"
				aria-label={t.footer.backToTop}
			>
				<span>{t.footer.backToTop}</span>
				<span class="transition-transform duration-300 group-hover:-translate-y-1">
					<ArrowUpIcon class="h-3.5 w-3.5" />
				</span>
			</button>
		</div>
	</div>

	<div
		class="mt-10 flex flex-col gap-3 border-t border-swiss-border pt-5 text-[11px] tracking-[0.04em] text-swiss-muted sm:flex-row sm:items-center sm:justify-between"
	>
		<p>&copy; {year} {aboutMe.name}</p>
	</div>

	<div
		aria-hidden="true"
		class="pointer-events-none mt-10 select-none sm:mt-14"
	>
		<p
			class="footer-wordmark text-[clamp(3.5rem,14vw,11rem)] leading-[0.82] font-semibold tracking-[-0.05em] text-swiss-ink/[0.07]"
		>
			{wordmark}<span class="text-swiss-accent/20">.</span>
		</p>
	</div>
</footer>

<style>
	.footer-wordmark {
		font-family: var(--font-sans);
	}
</style>
