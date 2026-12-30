<script lang="ts">
	import { onMount } from 'svelte';
	import { aboutMe } from '#lib/data/config.ts';

	const brand = aboutMe.name.split(' ')[0];
	let visible = $state(true);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			visible = false;
			return;
		}

		const timer = setTimeout(() => {
			visible = false;
		}, 1250);

		return () => clearTimeout(timer);
	});
</script>

{#if visible}
	<div
		aria-hidden="true"
		class="intro-overlay pointer-events-none fixed inset-0 z-100 overflow-hidden"
	>
		<div class="intro-white absolute inset-0 bg-[#f5f5f4]"></div>
		<div class="intro-orange absolute inset-0 flex items-center justify-center bg-swiss-accent px-6">
			<p
				class="intro-label font-sans text-[clamp(2.25rem,8vw,5.5rem)] leading-none font-semibold tracking-[-0.04em] text-[#f5f5f4]"
			>
				{brand}.
			</p>
		</div>
	</div>
{/if}

<style>
	.intro-orange {
		transform: translate3d(0, 100%, 0);
		animation: wipe-orange 1.15s cubic-bezier(0.76, 0, 0.24, 1) forwards;
	}

	.intro-white {
		transform: translate3d(0, 100%, 0);
		animation: wipe-white 1.15s cubic-bezier(0.76, 0, 0.24, 1) forwards;
	}

	.intro-label {
		opacity: 0;
		transform: translate3d(0, 24px, 0);
		animation: label-rise 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}

	/* Orange naik dari bawah menutup layar, jeda sebentar, lalu menyapu keluar ke atas */
	@keyframes wipe-orange {
		0% {
			transform: translate3d(0, 100%, 0);
		}
		34% {
			transform: translate3d(0, 0%, 0);
		}
		54% {
			transform: translate3d(0, 0%, 0);
		}
		92%,
		100% {
			transform: translate3d(0, -100%, 0);
		}
	}

	/* Panel putih menyusul tepat di belakang orange lalu ikut membuka website */
	@keyframes wipe-white {
		0%,
		10% {
			transform: translate3d(0, 100%, 0);
		}
		44% {
			transform: translate3d(0, 0%, 0);
		}
		62% {
			transform: translate3d(0, 0%, 0);
		}
		100% {
			transform: translate3d(0, -100%, 0);
		}
	}

	@keyframes label-rise {
		0%,
		10% {
			opacity: 0;
			transform: translate3d(0, 24px, 0);
		}
		34%,
		54% {
			opacity: 1;
			transform: translate3d(0, 0, 0);
		}
		78%,
		100% {
			opacity: 0;
			transform: translate3d(0, -32px, 0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.intro-orange,
		.intro-white,
		.intro-label {
			animation: none;
		}
	}
</style>
