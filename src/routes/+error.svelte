<script lang="ts">
	import { page } from '$app/state';

	const status = $derived(page.status);

	const content = $derived(
		status === 404
			? {
					title: 'Page not found',
					text: 'The page you are looking for does not exist, has been moved, or the link is incorrect.'
				}
			: status >= 500
				? {
						title: 'Something went wrong',
						text: 'An unexpected error occurred on the server. Please try again in a moment.'
					}
				: {
						title: 'Request failed',
						text: 'This request could not be completed.'
					}
	);
</script>

<svelte:head>
	<title>{status} — {content.title} | Revananda Islami Pasha</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="relative flex min-h-[70vh] flex-col justify-center px-6 py-20 lg:px-12">
	<p class="text-xs font-medium tracking-[0.18em] text-swiss-accent uppercase">Error {status}</p>

	<!-- svelte-ignore a11y_hidden -->
	<h1
		class="mt-4 text-[clamp(5rem,18vw,11rem)] leading-none font-semibold tracking-tighter text-swiss-border select-none"
		aria-hidden="true"
	>
		{status}
	</h1>

	<div class="mt-2 h-px w-16 bg-swiss-accent"></div>

	<h2 class="mt-8 text-2xl font-semibold tracking-tight text-swiss-ink">{content.title}</h2>
	<p class="mt-3 max-w-md text-sm leading-relaxed text-swiss-muted">{content.text}</p>

	{#if import.meta.env.DEV && page.error?.message}
		<pre
			class="mt-6 max-w-xl overflow-x-auto border border-swiss-border bg-swiss-surface/40 p-4 text-xs text-swiss-muted">{page
				.error.message}</pre>
	{/if}

	<div class="mt-8 flex flex-wrap gap-3">
		<a
			href="/"
			class="border border-swiss-accent bg-swiss-accent px-4 py-2 text-xs font-medium text-swiss-bg transition-opacity hover:opacity-90"
		>
			Back to home
		</a>
		<a
			href="/#work"
			class="border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-ink transition-colors hover:border-swiss-ink/40"
		>
			View projects
		</a>
		<button
			type="button"
			onclick={() => history.back()}
			class="border border-swiss-border px-4 py-2 text-xs font-medium text-swiss-muted transition-colors hover:border-swiss-ink/40 hover:text-swiss-ink"
		>
			&larr; Go back
		</button>
	</div>
</section>
