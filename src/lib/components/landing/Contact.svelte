<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].contact);

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let sent = $state(false);
	let copied = $state(false);

	const inputClass =
		'mt-2 w-full border border-swiss-muted/40 bg-swiss-surface px-4 py-3 text-sm text-swiss-ink placeholder:text-swiss-muted/70 transition-colors hover:border-swiss-muted/70 focus:border-swiss-accent focus:ring-1 focus:ring-swiss-accent/40 focus:outline-none';
	const labelClass = 'text-xs font-medium tracking-wider text-swiss-ink/70 uppercase';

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
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			window.location.href = `mailto:${aboutMe.email}`;
		}
	}
</script>

<section id="contact" class="scroll-mt-20 border-t border-swiss-border pt-20 lg:scroll-mt-12">
	<h2 class="text-3xl font-semibold tracking-tight text-swiss-ink sm:text-4xl">
		{t.headingLine1}<br />
		<span class="text-swiss-muted">{t.headingLine2}</span>
	</h2>

	<form onsubmit={handleSubmit} class="mt-10 w-full space-y-5">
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
				rows="5"
				placeholder={t.messagePlaceholder}
				class="{inputClass} resize-y"></textarea>
		</div>

		<div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
			<button
				type="submit"
				class="w-full bg-swiss-accent px-6 py-3 text-sm font-medium text-swiss-bg transition-opacity hover:opacity-90 sm:w-auto"
			>
				{t.sendButton}
			</button>
			<button
				type="button"
				onclick={copyEmail}
				class="w-full border border-swiss-muted/40 bg-swiss-surface px-6 py-3 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink sm:w-auto"
			>
				{copied ? t.emailCopied : aboutMe.email}
			</button>
			<p class="text-xs text-swiss-muted" role="status" aria-live="polite">
				{sent ? t.openingEmail : ''}
			</p>
		</div>
	</form>
</section>
