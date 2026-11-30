export interface Project {
	slug: string;
	title: string;
	year: string;
	role: string;
	client: string;
	summary: string;
	overview: string;
	highlights: string[];
	deliverables: string[];
}

export const projects: Project[] = [
	{
		slug: 'studio-kinetik',
		title: 'Studio Kinetik',
		year: '2026',
		role: 'Web Design & Development',
		client: 'Studio Kinetik Jakarta',
		summary: 'A minimalist portfolio website for an independent design studio in Jakarta.',
		overview:
			'Redesigned Studio Kinetik’s digital presence with a calm editorial approach. The main focus was showcasing their visual work without the distraction of excessive interface elements.',
		highlights: [
			'Consistent grid layout on both desktop and mobile',
			'Clean typography with high contrast on a dark background',
			'Smooth page transitions and fast load times'
		],
		deliverables: ['UI Design', 'Responsive Web', 'SvelteKit Build']
	},
	{
		slug: 'jurnal-ruang',
		title: 'Jurnal Ruang',
		year: '2025',
		role: 'UI/UX & Frontend',
		client: 'Jurnal Ruang Media',
		summary: 'A digital magazine platform focused on reading comfort and typography.',
		overview:
			'Jurnal Ruang needed a comfortable reading experience for long-form articles. We established a clear text hierarchy, optimal column widths, and intuitive navigation between issues.',
		highlights: [
			'Type scale optimized for long-form articles',
			'Issue archive system organized by topic and year',
			'Built-in dark mode for comfortable night reading'
		],
		deliverables: ['Design System', 'Reading Experience', 'Frontend']
	},
	{
		slug: 'arsip-visual',
		title: 'Arsip Visual',
		year: '2025',
		role: 'Creative Direction',
		client: 'Kolektif Arsip',
		summary: 'A curated gallery of photography and visual work with calm navigation.',
		overview:
			'Built a digital exhibition space for hundreds of local photography archives. Each exhibition page is laid out like a catalog book, with concise and precise captions.',
		highlights: [
			'High-resolution image delivery with lazy loading',
			'Simple, fast navigation between collections',
			'Neatly structured curatorial captions'
		],
		deliverables: ['Art Direction', 'Web Gallery', 'Interactive Layout']
	},
	{
		slug: 'kopi-senja',
		title: 'Kopi Senja',
		year: '2024',
		role: 'Brand & Website',
		client: 'Kopi Senja Roastery',
		summary: 'Digital identity and a simple ordering page for a local roastery.',
		overview:
			'Helped an independent roastery introduce their coffee flavor profiles online through a compact catalog and an ordering flow that connects directly to WhatsApp.',
		highlights: [
			'Product catalog with tasting notes and bean origins',
			'Streamlined ordering flow without a complicated checkout',
			'Visual identity aligned with the physical packaging'
		],
		deliverables: ['Brand Identity', 'Landing Page', 'Product Catalog']
	}
];

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
