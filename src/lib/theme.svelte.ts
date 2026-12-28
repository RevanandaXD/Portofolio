export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function themeByTime(): Theme {
	const hour = new Date().getHours();
	return hour >= 6 && hour < 18 ? 'light' : 'dark';
}

function getSavedTheme(): Theme | null {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		return saved === 'light' || saved === 'dark' ? saved : null;
	} catch {
		return null;
	}
}

function applyToDocument(next: Theme) {
	const root = document.documentElement;
	root.classList.toggle('light', next === 'light');
	root.classList.toggle('dark', next === 'dark');
	root.style.colorScheme = next;

	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', next === 'light' ? '#f6f6f3' : '#0a0a0a');
}

class ThemeStore {
	theme = $state<Theme>('dark');
	#timer: ReturnType<typeof setInterval> | undefined;
	init() {
		this.theme = getSavedTheme() ?? themeByTime();
		applyToDocument(this.theme);

		this.#timer = setInterval(() => {
			if (getSavedTheme()) return;
			const next = themeByTime();
			if (next !== this.theme) {
				this.theme = next;
				applyToDocument(next);
			}
		}, 60_000);
	}

	setTheme(next: Theme) {
		this.theme = next;
		applyToDocument(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			
		}
	}

	toggle() {
		this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
	}
}

export const theme = new ThemeStore();