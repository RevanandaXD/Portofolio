<script lang="ts">
	import { theme } from '#lib/theme.svelte.ts';

	const fill = $derived(theme.transition.target === 'light' ? '#f4f2ec' : '#0a0a0a');
	const accent = $derived(theme.transition.target === 'light' ? '#d93b08' : '#ff460e');
</script>

{#if theme.transition.active}
	{#key theme.transition.id}
		<div aria-hidden="true" class="pointer-events-none fixed inset-0 z-[110] overflow-hidden">
			{#if theme.transition.mode === 'circle'}
				<!-- 1. Lingkaran halus dari kiri bawah (gaya Noctalia) -->
				<div class="circle-accent absolute inset-0" style:background-color={accent}></div>
				<div class="circle-sheet absolute inset-0" style:background-color={fill}></div>
			{:else}
				<!-- 2. Kotak halus menyapu dari bawah ke atas (gaya Noctalia) -->
				<div class="rect-accent absolute inset-0" style:background-color={accent}></div>
				<div class="rect-sheet absolute inset-0" style:background-color={fill}></div>
			{/if}
		</div>
	{/key}
{/if}

<style>
	/* ---------- 1. Circle expand (slow & silky) ---------- */
	.circle-accent {
		clip-path: circle(0% at 0% 100%);
		animation: circle-wipe 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}

	.circle-sheet {
		clip-path: circle(0% at 0% 100%);
		animation: circle-wipe 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards;
	}

	@keyframes circle-wipe {
		0% {
			clip-path: circle(0% at 0% 100%);
			opacity: 1;
		}
		48% {
			clip-path: circle(155% at 0% 100%);
			opacity: 1;
		}
		62% {
			clip-path: circle(155% at 0% 100%);
			opacity: 1;
		}
		100% {
			clip-path: circle(155% at 0% 100%);
			opacity: 0;
		}
	}

	/* ---------- 2. Rect wipe (slow & silky bottom-to-top) ---------- */
	.rect-accent {
		clip-path: inset(100% 0% 0% 0%);
		animation: rect-wipe 1.26s cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}

	.rect-sheet {
		clip-path: inset(100% 0% 0% 0%);
		animation: rect-wipe 1.26s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards;
	}

	@keyframes rect-wipe {
		0% {
			clip-path: inset(100% 0% 0% 0%);
			opacity: 1;
		}
		46% {
			clip-path: inset(0% 0% 0% 0%);
			opacity: 1;
		}
		60% {
			clip-path: inset(0% 0% 0% 0%);
			opacity: 1;
		}
		100% {
			clip-path: inset(0% 0% 100% 0%);
			opacity: 1;
		}
	}
</style>
