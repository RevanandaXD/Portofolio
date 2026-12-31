import { animate, inView, stagger } from 'motion';

type RevealOptions = {
	/** delay in seconds */
	delay?: number;
	/** duration in seconds */
	duration?: number;
	/** translate Y distance in px */
	y?: number;
	/** translate X distance in px */
	x?: number;
	/** starting scale */
	scale?: number;
	/** starting blur in px (0 = none, keep small for perf) */
	blur?: number;
	/** whether to trigger only once */
	once?: boolean;
	/** intersection amount (0-1) */
	amount?: number;
	/** stagger children selector instead of animating node itself */
	staggerChildren?: string;
	/** stagger delay between children */
	staggerDelay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

function cleanup(targets: HTMLElement[]) {
	for (const el of targets) {
		el.style.willChange = '';
		el.style.opacity = '';
		el.style.transform = '';
		el.style.filter = '';
	}
}

/**
 * Svelte action: reveal element on scroll into view with a subtle fade + lift.
 * Plays once by default so content stays readable while scrolling (`once: true`).
 * Animates only transform & opacity for smooth 60fps on all devices.
 */
export function reveal(node: HTMLElement, opts: RevealOptions = {}) {
	const {
		delay = 0,
		duration = 0.8,
		y = 28,
		x = 0,
		scale = 1,
		blur = 0,
		once = true,
		amount = 0.1,
		staggerChildren,
		staggerDelay = 0.08
	} = opts;

	if (prefersReducedMotion()) {
		return { destroy() {} };
	}

	const targets = staggerChildren
		? (Array.from(node.querySelectorAll<HTMLElement>(staggerChildren)) as HTMLElement[])
		: [node];

	if (targets.length === 0) return { destroy() {} };

	const resetTargets = () => {
		for (const el of targets) {
			el.style.opacity = '0';
			el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
			if (blur > 0) el.style.filter = `blur(${blur}px)`;
			el.style.willChange = 'opacity, transform';
		}
	};

	resetTargets();

	let hasPlayed = false;
	let isVisible = false;
	let animId = 0;
	let activeAnim: ReturnType<typeof animate> | null = null;

	const stopObserver = inView(
		node,
		() => {
			if (hasPlayed && once) return;
			hasPlayed = true;
			isVisible = true;

			const myId = ++animId;
			activeAnim?.stop();

			const keyframes = {
				opacity: [0, 1],
				transform: [
					`translate3d(${x}px, ${y}px, 0) scale(${scale})`,
					'translate3d(0px, 0px, 0) scale(1)'
				],
				...(blur > 0 ? { filter: [`blur(${blur}px)`, 'blur(0px)'] } : {})
			} as any;

			const anim = staggerChildren
				? animate(targets, keyframes, {
						duration,
						delay: stagger(staggerDelay, { startDelay: delay }),
						ease: EASE_OUT
					})
				: animate(node, keyframes, {
						duration,
						delay,
						ease: EASE_OUT
					});

			activeAnim = anim;
			anim.finished.then(
				() => {
					if (myId === animId && isVisible) cleanup(targets);
				},
				() => {}
			);

			if (once) {
				stopObserver();
				return;
			}

			return () => {
				isVisible = false;
				animId++;
				activeAnim?.stop();
				activeAnim = null;
				resetTargets();
			};
		},
		{ amount: amount as any }
	);

	return {
		destroy() {
			stopObserver();
			animId++;
			activeAnim?.stop();
			activeAnim = null;
		}
	};
}

/**
 * Staged hero reveal: animates direct children marked with [data-hero] in sequence.
 */
export function heroStagger(
	node: HTMLElement,
	opts: { selector?: string; baseDelay?: number } = {}
) {
	const { selector = '[data-hero]', baseDelay = 0.15 } = opts;

	if (prefersReducedMotion()) {
		return { destroy() {} };
	}

	const items = Array.from(node.querySelectorAll<HTMLElement>(selector));
	if (items.length === 0) return { destroy() {} };

	for (const el of items) {
		el.style.opacity = '0';
		el.style.transform = 'translate3d(0px, 32px, 0)';
		el.style.willChange = 'opacity, transform';
	}

	const animation = animate(
		items,
		{
			opacity: [0, 1],
			transform: ['translate3d(0px, 32px, 0)', 'translate3d(0px, 0px, 0)']
		} as any,
		{
			duration: 0.9,
			delay: stagger(0.16, { startDelay: baseDelay }),
			ease: EASE_OUT
		}
	);

	animation.finished.then(() => cleanup(items));

	return {
		destroy() {
			animation.stop();
		}
	};
}

/**
 * Simple animate-on-mount for page/detail headers.
 */
export function pageEnter(
	node: HTMLElement,
	opts: { delay?: number; duration?: number; y?: number } = {}
) {
	const { delay = 0, duration = 0.85, y = 24 } = opts;
	if (prefersReducedMotion()) return { destroy() {} };

	node.style.opacity = '0';
	node.style.transform = `translate3d(0px, ${y}px, 0)`;
	node.style.willChange = 'opacity, transform';

	const animation = animate(
		node,
		{
			opacity: [0, 1],
			transform: [`translate3d(0px, ${y}px, 0)`, 'translate3d(0px, 0px, 0)']
		} as any,
		{ duration, delay, ease: EASE_OUT }
	);
	animation.finished.then(() => cleanup([node]));
	return {
		destroy() {
			animation.stop();
		}
	};
}
