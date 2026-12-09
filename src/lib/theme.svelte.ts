export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
	if (typeof document !== 'undefined') {
		if (document.documentElement.classList.contains('light')) return 'light';
		if (document.documentElement.classList.contains('dark')) return 'dark';
	}

	if (typeof window !== 'undefined') {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'light' || saved === 'dark') return saved;
	}

	return 'dark';
}

function applyToDocument(next: Theme) {
	if (typeof document === 'undefined') return;

	const root = document.documentElement;
	root.classList.toggle('light', next === 'light');
	root.classList.toggle('dark', next === 'dark');
	root.style.colorScheme = next;

	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', next === 'light' ? '#f6f6f3' : '#0a0a0a');
}

class ThemeStore {
	theme = $state<Theme>(getInitialTheme());

	constructor() {
		// Keep the browser chrome color in sync with the saved theme on first load.
		applyToDocument(this.theme);
	}

	setTheme(next: Theme) {
		this.theme = next;

		if (typeof document === 'undefined') return;

		applyToDocument(next);

		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// localStorage may be unavailable (e.g. private mode).
		}
	}

	toggle() {
		this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
	}
}

export const theme = new ThemeStore();
