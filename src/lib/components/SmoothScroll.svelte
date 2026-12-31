<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import Lenis from 'lenis';
	import { setLenis } from '#lib/scroll.ts';

	const anchorOffset = -88;
	let lenis: Lenis | undefined;
	let pendingHash: string | null = null;

	function scrollToHash(hash: string) {
		const id = hash.replace(/^#/, '');
		const target = id ? document.getElementById(id) : null;

		if (lenis) {
			lenis.resize();
			if (target) {
				lenis.scrollTo(target, { offset: anchorOffset });
			} else if (!id) {
				lenis.scrollTo(0, { immediate: true });
			}
		} else if (target) {
			target.scrollIntoView({ behavior: 'smooth' });
		}
	}

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		lenis = new Lenis({
			autoRaf: true,
			lerp: 0.085,
			smoothWheel: true,
			wheelMultiplier: 0.9,
			anchors: { offset: anchorOffset },
			respectReducedMotion: true,
			allowNestedScroll: true
		});
		setLenis(lenis);

		if (pendingHash !== null) {
			const hash = pendingHash;
			pendingHash = null;
			requestAnimationFrame(() => scrollToHash(hash));
		}

		return () => {
			lenis?.destroy();
			lenis = undefined;
			setLenis(undefined);
		};
	});

	afterNavigate(({ to }) => {
		const hash = to?.url.hash ?? '';
		if (!lenis) {
			pendingHash = hash;
			return;
		}
		pendingHash = null;
		requestAnimationFrame(() => scrollToHash(hash));
	});
</script>
