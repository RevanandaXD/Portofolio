import kanaos from '#lib/assets/project/KanaOS.webp';
import presentmate from '#lib/assets/project/Presentmate.webp';
import jsonlive from '#lib/assets/project/jsonlive.webp';
import sipenta from '#lib/assets/project/sipenta.webp';
import oceanshark from '#lib/assets/project/oceanshark.webp';
import dentalink from '#lib/assets/project/dentalink.webp';
import oceanuptime from '#lib/assets/project/oceanuptime.webp';
import { projectsEn } from '#lib/data/projects-en.ts';
import type { Lang } from '#lib/i18n.svelte.ts';

export function localizeProject(project: Project, lang: Lang): Project {
	if (lang === 'id') return project;
	const en = projectsEn[project.slug];
	if (!en) return project;
	return {
		...project,
		role: en.role ?? project.role,
		client: en.client ?? project.client,
		summary: en.summary,
		overview: en.overview,
		problem: en.problem,
		solution: en.solution,
		highlights: en.highlights
	};
}

export type ProjectStatus = 'Completed' | 'In Progress' | 'Archived';

export const projectStatusLabels: Record<ProjectStatus, string> = {
	Completed: 'Selesai',
	'In Progress': 'Dalam Pengembangan',
	Archived: 'Diarsipkan'
};

export interface Project {
	slug: string;
	photo: string;
	title: string;
	year: string;
	role: string;
	client: string;

	summary: string;
	overview: string;
	problem: string;
	solution: string;

	highlights: string[];
	techStack?: string[];
	deliverables: string[];

	github?: string;
	demo?: string;
	status?: ProjectStatus;
}

export const projects: Project[] = [
	{
		slug: 'presentmate',
		photo: presentmate,
		title: 'PresentMate',
		year: '2026',
		role: 'Pengembang Full-Stack',
		client: 'Proyek Tugas Akhir',

		summary:
			'Platform pelatihan presentasi berbantuan AI untuk membantu mahasiswa berlatih, mengevaluasi performa, dan meningkatkan keterampilan presentasi.',

		overview:
			'Sistem latihan presentasi interaktif yang menggabungkan pemrosesan materi, RAG, pengenalan ucapan, dan deteksi aktivitas berbasis kamera. Hasil latihan dilengkapi umpan balik AI serta sesi tanya jawab yang mengacu pada materi yang diunggah.',

		problem:
			'Latihan mandiri sering kali tidak disertai umpan balik yang terstruktur. Mahasiswa juga membutuhkan cara untuk menguji pemahaman materi sekaligus mengevaluasi penyampaian presentasi.',

		solution:
			'Mengembangkan platform yang mengevaluasi aspek penyampaian dan memberikan umpan balik sesuai materi presentasi. RAG digunakan agar sesi tanya jawab AI memiliki konteks dari dokumen yang diunggah.',

		highlights: [
			'Menerapkan RAG untuk mendukung tanya jawab berdasarkan materi presentasi',
			'Mengintegrasikan Google Gemini untuk evaluasi dan sesi tanya jawab berbantuan AI',
			'Mengembangkan transkripsi ucapan secara real-time serta deteksi orientasi wajah dan aktivitas tangan',
			'Membangun aplikasi full-stack dengan Next.js, FastAPI, Supabase, dan PostgreSQL'
		],

		techStack: [
			'Next.js',
			'TypeScript',
			'Python',
			'FastAPI',
			'Google Gemini API',
			'Supabase',
			'PostgreSQL',
			'pgvector',
			'Cloudflare R2',
			'MediaPipe',
			'Web Speech API'
		],

		deliverables: [
			'Aplikasi Web Full-Stack',
			'Evaluasi Presentasi Berbantuan AI',
			'Tanya Jawab Berbasis Materi',
			'Pengenalan Ucapan Real-Time'
		],

		demo: 'https://presentmate.web.id',
		status: 'In Progress'
	},

	{
		slug: 'jsonlive',
		photo: jsonlive,
		title: 'JSONLive',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Pribadi',

		summary:
			'Perangkat bantu pengembangan untuk mengubah data JSON menjadi endpoint REST API tanpa perlu menyiapkan backend terpisah.',

		overview:
			'JSONLive mempermudah penyediaan data API untuk integrasi frontend, pengujian, dan pembuatan prototipe. Data JSON dapat digunakan sebagai endpoint yang siap diakses oleh aplikasi lain.',

		problem:
			'Pengembangan frontend sering membutuhkan endpoint API untuk pengujian dan prototipe. Menyiapkan backend khusus hanya untuk menyediakan data contoh dapat menambah waktu konfigurasi.',

		solution:
			'Membangun layanan yang menyajikan data JSON melalui endpoint REST API sehingga pengembang dapat menggunakannya tanpa membuat backend dari awal.',

		highlights: [
			'Mengubah data JSON menjadi endpoint REST API yang dapat diakses',
			'Menyediakan sumber data praktis untuk integrasi frontend',
			'Mendukung kebutuhan pengujian dan pembuatan prototipe aplikasi',
			'Mengurangi konfigurasi backend untuk kebutuhan penyajian data sederhana'
		],

		techStack: ['NextJS', 'Postgres', 'TypeScript', 'Docker', 'Docker Compose'],

		deliverables: [
			'Aplikasi Web',
			'Endpoint REST API',
			'Pemrosesan Data JSON',
			'Perangkat Bantu Pengembangan'
		],

		demo: 'https://jsonlive.revan.my.id'
	},

	{
		slug: 'kanaos',
		photo: kanaos,
		title: 'KanaOS',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Sumber Terbuka',

		summary:
			'Dashboard ringan untuk memantau container dan mengelola layanan self-hosted melalui integrasi Docker.',

		overview:
			'KanaOS mengumpulkan informasi container dari Docker Engine API dan menampilkannya melalui dashboard web. Antarmukanya dirancang sederhana dan responsif agar status layanan dapat diperiksa dari satu tempat.',

		problem:
			'Pemantauan beberapa layanan self-hosted sering mengharuskan pengguna membuka antarmuka yang berbeda. Hal ini membuat pemeriksaan status container menjadi kurang praktis.',

		solution:
			'Membangun dashboard terpusat dengan backend Go dan frontend SvelteKit untuk menampilkan informasi container Docker dalam satu antarmuka.',

		highlights: [
			'Mengintegrasikan Docker Engine API untuk mengambil informasi container',
			'Mengembangkan backend menggunakan Go dan antarmuka web dengan SvelteKit',
			'Berjalan dengan sekitar 38 MiB RAM saat idle pada limit memori 128 MiB',
			'Menerapkan tampilan responsif dengan pilihan tema terang dan gelap',
			'Dipublikasikan sebagai image di GHCR dan dijalankan dengan Docker Compose'
		],

		techStack: ['SvelteKit', 'Svelte', 'TypeScript', 'Go', 'Docker', 'Docker Compose'],

		deliverables: [
			'Dashboard Self-Hosted',
			'Integrasi Docker API',
			'Pemantauan Container',
			'Deployment Docker Compose'
		],

		demo: 'https://kanaos.revan.my.id',
		github: 'https://github.com/RevanandaXD/kanaOS',
		status: 'In Progress'
	},

	{
		slug: 'oceanshark',
		photo: oceanshark,
		title: 'OceanShark',
		year: '2025',
		role: 'Full-Stack Developer',
		client: 'Klien UMKM',

		summary:
			'Jasa pembuatan website dan SEO untuk UMKM, dengan paket layanan transparan dan fokus pada pertumbuhan bisnis klien.',

		overview:
			'OceanShark adalah layanan transformasi digital untuk UMKM. Situs ini menampilkan layanan pembuatan website, optimasi SEO, dan sistem informasi bisnis, lengkap dengan paket harga, template, dan kontak langsung via WhatsApp.',

		problem:
			'Banyak UMKM belum memiliki website dan kesulitan menjelaskan kebutuhan digital mereka tanpa jargon teknis.',

		solution:
			'Membangun website jasa dengan penjelasan bahasa sehari-hari, paket harga transparan mulai Rp50.000, dan alur kontak langsung ke WhatsApp agar UMKM mudah memulai.',

		highlights: [
			'Menyediakan paket Layanan Mikro, Pilih Template, dan Kustom',
			'Menampilkan 10+ template modern dengan proses 5-7 hari',
			'Menyertakan hosting, domain, dan optimasi SEO',
			'Mengintegrasikan pemesanan dan konsultasi via WhatsApp'
		],

		techStack: ['Next.js', 'TypeScript', 'SEO'],

		deliverables: [
			'Website Jasa untuk UMKM',
			'Katalog Paket dan Harga',
			'Integrasi WhatsApp',
			'Optimasi SEO'
		],

		demo: 'https://oceanshark.site'
	},

	{
		slug: 'oceanuptime',
		photo: oceanuptime,
		title: 'OceanUptime',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Pribadi',

		summary:
			'Platform pemantauan untuk membantu memeriksa ketersediaan layanan melalui satu dashboard.',

		overview:
			'OceanUptime berfokus pada pemantauan layanan dan pengelolaan data terkait. Aplikasi ini menggunakan Supabase sebagai layanan backend untuk mendukung penyimpanan dan pengelolaan data pemantauan.',

		problem:
			'Pemeriksaan ketersediaan layanan secara manual menyulitkan pemantauan rutin dan pencatatan kondisi layanan.',

		solution:
			'Membangun platform terpusat untuk menyajikan informasi ketersediaan layanan dan mengelola data pemantauan.',

		highlights: [
			'Mengembangkan fitur pemantauan ketersediaan layanan',
			'Mengintegrasikan Supabase untuk pengelolaan data aplikasi',
			'Menyediakan dashboard terpusat untuk melihat informasi pemantauan'
		],

		techStack: ['Nextjs', 'React', 'Typescript', 'Supabase'],
		github: 'https://github.com/RevanandaXD/OceanUptime',

		deliverables: ['Aplikasi Pemantauan Layanan', 'Integrasi Supabase', 'Dashboard Pemantauan']
	},

	{
		slug: 'sipenta',
		photo: sipenta,
		title: 'SIPENTA',
		year: '2026',
		role: 'Fullstack Developer & UI/UX Lead',
		client: 'Proyek Pembelajaran Berbasis Proyek',

		summary:
			'Aplikasi web untuk membantu penyusunan jadwal akademik dan mengelola penempatan kelas, dosen, serta ruangan.',

		overview:
			'SIPENTA dikembangkan untuk mempermudah proses penyusunan jadwal akademik melalui antarmuka penjadwalan interaktif. Kontribusi mencakup perancangan UI/UX, pengembangan frontend dan backend, khususnya pada fitur plotting dosen, serta perbaikan dan integrasi sistem.',

		problem:
			'Penyusunan jadwal akademik melibatkan banyak kelas, dosen, ruangan, dan batasan waktu. Proses tersebut membutuhkan pengelolaan yang terstruktur untuk mengurangi benturan jadwal.',

		solution:
			'Mengembangkan aplikasi penjadwalan dengan antarmuka drag-and-drop, fitur plotting dosen, validasi konflik jadwal, serta integrasi dengan mesin penjadwalan otomatis.',

		highlights: [
			'Memimpin perancangan UI/UX dashboard dan pengembangan frontend',
			'Mengembangkan fitur plotting dosen pada frontend dan backend',
			'Mengimplementasikan penjadwalan interaktif berbasis drag-and-drop',
			'Mengembangkan validasi konflik jadwal',
			'Membantu integrasi backend dan perbaikan bug sistem',
			'Mengimplementasikan ekspor hasil penjadwalan ke Excel'
		],

		techStack: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL'],

		deliverables: [
			'Aplikasi Pengelolaan Jadwal Akademik',
			'Interactive Timetable Builder',
			'Fitur Plotting Dosen',
			'Validasi Konflik Jadwal',
			'Ekspor Laporan Excel'
		],

		demo: 'https://sipenta.informatikapolines.id/'
	},

	{
		slug: 'dentalink',
		photo: dentalink,
		title: 'Dentalink',
		year: '2025',
		role: 'Pengembang Full-Stack',
		client: 'Proyek Pembelajaran Berbasis Proyek',

		summary:
			'Aplikasi manajemen klinik gigi untuk menghubungkan pengelolaan pasien, layanan dokter, dan janji temu.',

		overview:
			'Dentalink merupakan proyek kolaboratif berupa aplikasi web dan mobile untuk mendukung administrasi klinik gigi. Sistem menggunakan backend Laravel dan aplikasi mobile Flutter.',

		problem:
			'Pengelolaan data pasien, layanan dokter, dan jadwal kunjungan membutuhkan proses administrasi yang saling terhubung agar pemesanan lebih tertata.',

		solution:
			'Berkontribusi mengembangkan backend dan aplikasi mobile dengan fitur pemesanan janji temu, pengelolaan data pasien, serta notifikasi melalui email.',

		highlights: [
			'Mengembangkan fungsionalitas backend menggunakan Laravel',
			'Membangun aplikasi mobile menggunakan Flutter',
			'Mengimplementasikan pemesanan janji temu dan notifikasi email melalui SMTP',
			'Menerapkan validasi Nomor Induk Kependudukan (NIK)'
		],

		techStack: ['PHP', 'Laravel', 'Dart', 'Flutter', 'SMTP'],

		deliverables: [
			'Backend Laravel',
			'Aplikasi Mobile Flutter',
			'Pengelolaan Janji Temu',
			'Notifikasi dan Konfirmasi Email'
		],

		demo: 'https://dentalink-ku.vercel.app'
	}
];

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
