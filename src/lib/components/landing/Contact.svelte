<script lang="ts">
	import { aboutMe } from '#lib/data/config.ts';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let sent = $state(false);
	let copied = $state(false);

	const inputClass =
		'mt-2 w-full border border-swiss-border bg-swiss-bg px-4 py-3 text-sm text-swiss-ink placeholder:text-swiss-muted/60 transition-colors focus:border-swiss-accent focus:outline-none';
	const labelClass = 'text-xs font-medium tracking-wider text-swiss-muted uppercase';

	// Tanpa backend: buka aplikasi email dengan isi form yang sudah terisi
	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();

		const subject = encodeURIComponent(`Pesan dari ${name}`);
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
		Punya proyek menarik?<br />
		<span class="text-swiss-muted">Mari berdiskusi.</span>
	</h2>

	<form onsubmit={handleSubmit} class="mt-10 max-w-2xl space-y-5">
		<div class="grid gap-5 sm:grid-cols-2">
			<div>
				<label for="contact-name" class={labelClass}>Nama</label>
				<input
					id="contact-name"
					type="text"
					bind:value={name}
					required
					autocomplete="name"
					placeholder="Nama kamu"
					class={inputClass}
				/>
			</div>
			<div>
				<label for="contact-email" class={labelClass}>Email</label>
				<input
					id="contact-email"
					type="email"
					bind:value={email}
					required
					autocomplete="email"
					placeholder="kamu@email.com"
					class={inputClass}
				/>
			</div>
		</div>

		<div>
			<label for="contact-message" class={labelClass}>Pesan</label>
			<textarea
				id="contact-message"
				bind:value={message}
				required
				rows="5"
				placeholder="Ceritakan singkat soal proyekmu..."
				class="{inputClass} resize-y"
			></textarea>
		</div>

		<div class="flex flex-wrap items-center gap-4">
			<button
				type="submit"
				class="bg-swiss-accent px-5 py-2.5 text-sm font-medium text-swiss-bg transition-opacity hover:opacity-90"
			>
				Kirim Pesan
			</button>
			<button
				type="button"
				onclick={copyEmail}
				class="border border-swiss-border px-5 py-2.5 text-sm font-medium text-swiss-ink transition-colors hover:border-swiss-ink"
			>
				{copied ? 'Email Disalin!' : aboutMe.email}
			</button>
			<p class="text-xs text-swiss-muted" role="status" aria-live="polite">
				{sent ? 'Membuka aplikasi email kamu...' : ''}
			</p>
		</div>
	</form>
</section>