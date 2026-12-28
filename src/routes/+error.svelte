<script lang="ts">
	import { page } from '$app/state';

	const status = $derived(page.status);

	const content = $derived(
		status === 404
			? {
					title: 'Page not found',
					text: 'This link is broken or the page has moved.'
				}
			: status >= 500
				? {
						title: 'Something went wrong',
						text: 'The server hit an error. Try again in a moment.'
					}
				: {
						title: 'Request failed',
						text: 'This request could not be completed.'
					}
	);
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="relative z-50 flex min-h-svh flex-col items-center justify-center px-6 text-center">
	<h1 class="text-7xl font-semibold tracking-tight text-swiss-ink">{status}</h1>
	<p class="mt-4 text-lg font-medium text-swiss-ink">{content.title}</p>
	<p class="mt-2 max-w-sm text-sm leading-relaxed text-swiss-muted">{content.text}</p>

	{#if import.meta.env.DEV && page.error?.message}
		<pre
			class="mt-6 max-w-full overflow-x-auto border border-swiss-border p-4 text-left text-xs text-swiss-muted">{page
				.error.message}</pre>
	{/if}

	<a
		href="/"
		class="mt-8 text-sm font-medium text-swiss-ink underline decoration-swiss-accent decoration-2 underline-offset-8 transition-colors hover:text-swiss-accent"
	>
		Back to home
	</a>
</main>
