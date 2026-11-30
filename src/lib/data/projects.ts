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
		summary: 'Website portofolio minimalis untuk studio desain independen di Jakarta.',
		overview:
			'Merancang ulang kehadiran digital Studio Kinetik dengan pendekatan editorial yang tenang. Fokus utama adalah menampilkan karya visual mereka tanpa gangguan elemen antarmuka yang berlebihan.',
		highlights: [
			'Tata letak grid yang konsisten di layar desktop maupun mobile',
			'Tipografi bersih dengan kontras tinggi pada latar gelap',
			'Transisi halaman yang halus dan waktu muat cepat'
		],
		deliverables: ['UI Design', 'Responsive Web', 'SvelteKit Build']
	},
	{
		slug: 'jurnal-ruang',
		title: 'Jurnal Ruang',
		year: '2025',
		role: 'UI/UX & Frontend',
		client: 'Jurnal Ruang Media',
		summary: 'Platform majalah digital dengan fokus pada kenyamanan membaca dan tipografi.',
		overview:
			'Jurnal Ruang membutuhkan pengalaman membaca artikel panjang yang nyaman di mata. Kami menyusun hierarki teks yang jelas, lebar kolom optimal, dan navigasi antar-edisi yang intuitif.',
		highlights: [
			'Skala tipografi yang dioptimalkan untuk artikel panjang',
			'Sistem arsip edisi berdasarkan topik dan tahun',
			'Mode gelap bawaan untuk kenyamanan membaca malam hari'
		],
		deliverables: ['Design System', 'Reading Experience', 'Frontend']
	},
	{
		slug: 'arsip-visual',
		title: 'Arsip Visual',
		year: '2025',
		role: 'Creative Direction',
		client: 'Kolektif Arsip',
		summary: 'Galeri kurasi fotografi dan karya visual dengan navigasi yang tenang.',
		overview:
			'Membangun ruang pamer digital untuk ratusan arsip fotografi lokal. Setiap halaman pameran disusun menyerupai buku katalog dengan keterangan karya yang ringkas dan presisi.',
		highlights: [
			'Penyajian gambar beresolusi tinggi dengan lazy loading',
			'Navigasi antar-koleksi yang sederhana dan cepat',
			'Keterangan kuratorial yang terstruktur rapi'
		],
		deliverables: ['Art Direction', 'Web Gallery', 'Interactive Layout']
	},
	{
		slug: 'kopi-senja',
		title: 'Kopi Senja',
		year: '2024',
		role: 'Brand & Website',
		client: 'Kopi Senja Roastery',
		summary: 'Identitas digital dan halaman pemesanan sederhana untuk roastery lokal.',
		overview:
			'Membantu roastery independen memperkenalkan profil rasa biji kopi mereka secara online melalui katalog yang ringkas dan alur pemesanan yang langsung terhubung ke WhatsApp.',
		highlights: [
			'Katalog produk dengan catatan rasa dan asal biji kopi',
			'Alur pemesanan ringkas tanpa proses checkout yang rumit',
			'Identitas visual yang selaras dengan kemasan fisik'
		],
		deliverables: ['Brand Identity', 'Landing Page', 'Product Catalog']
	}
];

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}

