<script lang="ts">
	import Icon from '@iconify/svelte';
	import { isDevelopmentMode } from '#lib/data/config.ts';
	import { i18n, translations } from '#lib/i18n.svelte.ts';

	const t = $derived(translations[i18n.lang].devNotice);
	let dismissed = $state(false);
</script>

{#if isDevelopmentMode && !dismissed}
	<div
		role="status"
		aria-live="polite"
		class="fixed top-16 right-4 z-50 flex max-w-xs items-start gap-3 border border-swiss-border bg-swiss-surface/95 px-4 py-3 shadow-lg backdrop-blur-md lg:top-4"
	>
		<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-swiss-accent" aria-hidden="true"
		></span>

		<div class="min-w-0">
			<p class="text-xs font-semibold tracking-wide text-swiss-ink">{t.title}</p>
			<p class="mt-1 text-xs leading-relaxed text-swiss-muted">
				{t.description}
			</p>
		</div>

		<button
			type="button"
			onclick={() => (dismissed = true)}
			aria-label={t.dismiss}
			class="-mt-1 -mr-1 shrink-0 p-1 text-swiss-muted transition-colors hover:text-swiss-ink"
		>
			<Icon icon="lucide:x" width="14" height="14" />
		</button>
	</div>
{/if}
