<script lang="ts">
	import GithubIcon from '~icons/simple-icons/github';
	import LinkedinIcon from '~icons/simple-icons/linkedin';
	import InstagramIcon from '~icons/simple-icons/instagram';
	import MailIcon from '~icons/lucide/mail';
	import CheckIcon from '~icons/lucide/check';
	import CopyIcon from '~icons/lucide/copy';
	import SendIcon from '~icons/lucide/send';
	import CheckCircle2Icon from '~icons/lucide/check-circle-2';
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].contact);
	const eyebrow = $derived(translations[i18n.lang].nav.contact);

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
		'mt-2 w-full rounded-[6px] border border-swiss-border bg-swiss-bg/80 px-3.5 py-2.5 text-sm text-swiss-ink transition-colors placeholder:text-swiss-muted/70 hover:border-swiss-muted focus:border-swiss-accent focus:outline-none focus:ring-1 focus:ring-swiss-accent';
	const labelClass = 'block text-xs font-medium tracking-wide text-swiss-ink';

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

<section id="contact" class="scroll-mt-24 border-t border-swiss-border pt-20 pb-24 lg:scroll-mt-24">
	<div class="grid items-start gap-12 lg:grid-cols-12">
		<!-- Left: Heading, direct email, location & socials -->
		<div class="lg:col-span-5">
			<div class="flex items-center gap-3">
				<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">{eyebrow}</p>
				<span class="h-px w-10 bg-swiss-border" aria-hidden="true"></span>
			</div>

			<h2
				class="mt-4 text-3xl leading-[1.15] font-semibold tracking-tight text-swiss-ink sm:text-4xl"
			>
				{t.headingLine1}<br />
				<span class="text-swiss-muted">{t.headingLine2}</span>
			</h2>

			<!-- Click-to-copy email card -->
			<button
				type="button"
				onclick={copyEmail}
				aria-live="polite"
				class="group mt-8 flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] border px-4 py-3 text-left transition-colors {copied
					? 'border-swiss-accent bg-swiss-accent/10 text-swiss-accent'
					: 'border-swiss-border bg-swiss-surface/60 text-swiss-ink hover:border-swiss-accent hover:bg-swiss-surface'}"
			>
				<span class="flex min-w-0 items-center gap-3">
					<MailIcon width="16" height="16" class="shrink-0 text-swiss-accent" />
					<span class="truncate text-sm font-medium">
						{copied ? t.emailCopied : aboutMe.email}
					</span>
				</span>
				<span
					class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] border border-swiss-border bg-swiss-bg text-swiss-muted transition-colors group-hover:border-swiss-accent/40 group-hover:text-swiss-ink"
				>
					{#if copied}
						<CheckIcon width="13" height="13" />
					{:else}
						<CopyIcon width="13" height="13" />
					{/if}
				</span>
			</button>

			<!-- Location & social links -->
			<div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-swiss-border pt-5">
				<div class="flex items-center gap-2 text-xs text-swiss-muted">
					<span class="relative flex h-2 w-2" aria-hidden="true">
						<span
							class="absolute inline-flex h-full w-full animate-ping rounded-full bg-swiss-accent opacity-60 motion-reduce:animate-none"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-swiss-accent"></span>
					</span>
					<span>{aboutMe.city}, {aboutMe.country}</span>
				</div>

				{#if socialLinks.length}
					<div class="flex items-center gap-1.5">
						{#each socialLinks as link (link.label)}
							<a
								href={link.href}
								target="_blank"
								rel="noreferrer"
								aria-label={link.label}
								title={link.label}
								class="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-swiss-border bg-swiss-surface/50 text-swiss-muted transition-colors hover:border-swiss-ink hover:text-swiss-ink"
							>
								<link.icon width="14" height="14" />
							</a>
						{/each}
					</div>
				{/if}
			</div>
		</div>

		<!-- Right: High-contrast bordered form card -->
		<form
			onsubmit={handleSubmit}
			class="space-y-5 rounded-[12px] border border-swiss-border bg-swiss-surface/65 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7"
		>
			<div class="grid gap-5 sm:grid-cols-2">
				<div>
					<label for="contact-name" class={labelClass}>{t.nameLabel}</label>
					<input
						id="contact-name"
						type="text"
						bind:value={name}
						required
						autocomplete="name"
						placeholder={t.namePlaceholder}
						class={inputClass}
					/>
				</div>
				<div>
					<label for="contact-email" class={labelClass}>{t.emailLabel}</label>
					<input
						id="contact-email"
						type="email"
						bind:value={email}
						required
						autocomplete="email"
						placeholder={t.emailPlaceholder}
						class={inputClass}
					/>
				</div>
			</div>

			<div>
				<label for="contact-message" class={labelClass}>{t.messageLabel}</label>
				<textarea
					id="contact-message"
					bind:value={message}
					required
					rows="4"
					placeholder={t.messagePlaceholder}
					class="{inputClass} resize-y"
				></textarea>
			</div>

			<div class="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
				<button
					type="submit"
					class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-swiss-ink px-6 py-2.5 text-sm font-medium text-swiss-bg transition-colors hover:bg-swiss-accent hover:text-white sm:w-auto"
				>
					<span>{t.sendButton}</span>
					<SendIcon width="14" height="14" />
				</button>

				{#if sent}
					<p
						class="inline-flex items-center gap-1.5 text-xs font-medium text-swiss-accent"
						role="status"
					>
						<CheckCircle2Icon width="14" height="14" />
						<span>{t.openingEmail}</span>
					</p>
				{/if}
			</div>
		</form>
	</div>
</section>