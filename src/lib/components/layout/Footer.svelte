<script lang="ts">
	import Icon from '@iconify/svelte';
	import { aboutMe } from '#lib/data/config.ts';

	const year = new Date().getFullYear();
	const wordmark = aboutMe.name.split(' ')[0];

	const socialLinks = [
		{ label: 'GitHub', icon: 'simple-icons:github', href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: 'simple-icons:linkedin', href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: 'simple-icons:instagram', href: aboutMe.mediaSocial.instagram },
		{ label: 'WakaTime', icon: 'simple-icons:wakatime', href: aboutMe.mediaSocial.wakatime }
	].filter((link) => Boolean(link.href));
</script>

<footer
	class="relative mt-20 overflow-hidden border-t border-swiss-border pt-12 pb-8 sm:pt-16"
>
	<div class="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
		<!-- Identity -->
		<div>
			<p class="text-base font-semibold tracking-tight text-swiss-ink">{aboutMe.name}</p>
			<p class="mt-1 text-xs text-swiss-muted">
				&copy; {year}
				{aboutMe.name} &middot; {aboutMe.city}, {aboutMe.country}
			</p>
			<a
				href={`mailto:${aboutMe.email}`}
				class="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-swiss-accent transition-opacity hover:opacity-80"
			>
				<Icon icon="lucide:mail" class="h-3.5 w-3.5" />
				<span>{aboutMe.email}</span>
			</a>
		</div>

		<!-- Socials -->
		<ul class="flex items-center gap-1.5">
			{#each socialLinks as link (link.label)}
				<li>
					<a
						href={link.href}
						target="_blank"
						rel="me noopener noreferrer"
						aria-label={link.label}
						title={link.label}
						class="group flex h-10 w-10 items-center justify-center border border-swiss-border text-swiss-muted transition-colors hover:border-swiss-accent hover:text-swiss-accent"
					>
						<Icon
							icon={link.icon}
							class="h-4 w-4 transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none"
						/>
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<!-- Oversized gradient wordmark -->
	<div
		aria-hidden="true"
		class="pointer-events-none mt-12 -mb-3 flex w-full justify-center overflow-hidden select-none sm:mt-16 sm:-mb-4"
	>
		<p
			class="bg-linear-to-b from-swiss-accent via-swiss-accent/40 to-transparent bg-clip-text font-pixel text-[9vw] leading-[1.1] text-transparent uppercase sm:text-[9.5vw] lg:text-[96px]"
		>
			{wordmark}
		</p>
	</div>
</footer>
