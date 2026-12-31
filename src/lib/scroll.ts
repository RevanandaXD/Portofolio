import type Lenis from 'lenis';

let instance: Lenis | undefined;

export function setLenis(next: Lenis | undefined) {
	instance = next;
}

export function scrollToTop() {
	if (instance) {
		instance.scrollTo(0);
	} else {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
}
