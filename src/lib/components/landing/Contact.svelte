<script lang="ts">
	import GithubIcon from '~icons/simple-icons/github';
	import LinkedinIcon from '~icons/simple-icons/linkedin';
	import InstagramIcon from '~icons/simple-icons/instagram';
	import CheckIcon from '~icons/lucide/check';
	import CopyIcon from '~icons/lucide/copy';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';
	import ScrollHeading from '#lib/components/ScrollHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';

	const t = $derived(translations[i18n.lang].contact);
	const socialLinks = [
		{ label: 'GitHub', icon: GithubIcon, href: aboutMe.mediaSocial.github },
		{ label: 'LinkedIn', icon: LinkedinIcon, href: aboutMe.mediaSocial.linkedin },
		{ label: 'Instagram', icon: InstagramIcon, href: aboutMe.mediaSocial.instagram }
	].filter((link) => Boolean(link.href));

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let sent = $state(false);
	let copied = $state(false);

	const inputClass =
		'mt-2 block w-full rounded-xl border border-swiss-border bg-swiss-bg/90 px-3.5 py-2.5 text-sm text-swiss-ink placeholder:text-swiss-muted/60 transition-colors focus:border-swiss-accent focus:outline-none';
	const labelClass = 'block text-sm font-medium text-swiss-ink';

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();

		const subject = encodeURIComponent(`${t.mailSubjectPrefix} ${name}`);
		const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
		window.location.href = `mailto:${aboutMe.email}?subject=${subject}&body=${body}`;

		sent = true;
		setTimeout(() => (sent = false), 4000);
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(aboutMe.email);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			window.location.href = `mailto:${aboutMe.email}`;
		}
	}
</script>

<section
	id="contact"
	class="relative left-1/2 w-screen -translate-x-1/2 scroll-mt-24 overflow-hidden border-y border-swiss-border bg-swiss-surface"
>
	<!-- Subtle Swiss grid pattern -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-swiss-ink)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-swiss-ink)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_20%,black,transparent_85%)] bg-size-[32px_32px] opacity-[0.045]"
	></div>

	<!-- Soft accent glow following theme color -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-swiss-accent/10 blur-3xl"
	></div>

	<div class="relative mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-24 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<ScrollHeading title={t.headingLine1} subtitle={t.headingLine2} />

			<dl class="mt-10 space-y-6 text-sm" use:reveal={{ y: 20, duration: 0.8 }}>
				<div>
					<dt class="text-swiss-muted">{t.emailLabel}</dt>
					<dd class="mt-1">
						<button
							type="button"
							onclick={copyEmail}
							aria-live="polite"
							class="inline-flex max-w-full cursor-pointer items-center gap-2 font-medium text-swiss-ink transition-colors hover:text-swiss-accent"
						>
							<span class="truncate">{copied ? t.emailCopied : aboutMe.email}</span>
							{#if copied}
								<CheckIcon width="14" height="14" />
							{:else}
								<CopyIcon width="14" height="14" />
							{/if}
						</button>
					</dd>
				</div>
				<div>
					<dt class="text-swiss-muted">{i18n.lang === 'id' ? 'Lokasi' : 'Location'}</dt>
					<dd class="mt-1 font-medium text-swiss-ink">{aboutMe.city}, {aboutMe.country}</dd>
				</div>
			</dl>

			{#if socialLinks.length}
				<div class="mt-6 flex flex-wrap gap-6">
					{#each socialLinks as link (link.label)}
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 text-sm text-swiss-muted transition-colors hover:text-swiss-accent"
						>
							<link.icon width="14" height="14" />
							{link.label}
						</a>
					{/each}
				</div>
			{/if}
		</div>

		<form
			onsubmit={handleSubmit}
			class="space-y-5 lg:col-span-7"
			use:reveal={{ y: 20, duration: 0.8, delay: 0.1 }}
		>
			<div class="grid gap-5 sm:grid-cols-2">
				<label class={labelClass}>
					{t.nameLabel}
					<input
						type="text"
						bind:value={name}
						required
						autocomplete="name"
						placeholder={t.namePlaceholder}
						class={inputClass}
					/>
				</label>
				<label class={labelClass}>
					{t.emailLabel}
					<input
						type="email"
						bind:value={email}
						required
						autocomplete="email"
						placeholder={t.emailPlaceholder}
						class={inputClass}
					/>
				</label>
			</div>

			<label class={labelClass}>
				{t.messageLabel}
				<textarea
					bind:value={message}
					required
					rows="6"
					placeholder={t.messagePlaceholder}
					class="{inputClass} resize-y"></textarea>
			</label>

			<button
				type="submit"
				class="w-full cursor-pointer rounded-full bg-swiss-ink px-8 py-3 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent hover:text-white sm:w-auto"
			>
				{t.sendButton}
			</button>

			{#if sent}
				<p class="text-sm text-swiss-accent" role="status">{t.openingEmail}</p>
			{/if}
		</form>
	</div>
</section>
