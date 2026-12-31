import type { Lang } from '#lib/i18n.svelte.ts';
import { projectsEn } from '#lib/data/projects-en.ts';

// PresentMate
import presentmateCover from '#lib/assets/project/presentmate/cover.webp';
import presentmate1 from '#lib/assets/project/presentmate/screenshot-1.webp';
import presentmate2 from '#lib/assets/project/presentmate/screenshot-2.webp';
import presentmate3 from '#lib/assets/project/presentmate/screenshot-3.webp';

// KanaOS
import kanaosCover from '#lib/assets/project/kanaOS/cover.webp';
import kanaos1 from '#lib/assets/project/kanaOS/screenshot-1.webp';
import kanaos2 from '#lib/assets/project/kanaOS/screenshot-2.webp';
import kanaos3 from '#lib/assets/project/kanaOS/screenshot-3.webp';

// JSONLive
import jsonliveCover from '#lib/assets/project/jsonlive/cover.webp';
import jsonlive1 from '#lib/assets/project/jsonlive/screenshot-1.webp';
import jsonlive2 from '#lib/assets/project/jsonlive/screenshot-2.webp';
import jsonlive3 from '#lib/assets/project/jsonlive/screenshot-3.webp';

// OceanShark
import oceansharkCover from '#lib/assets/project/oceanshark/cover.webp';
import oceanshark1 from '#lib/assets/project/oceanshark/screenshot-1.webp';
import oceanshark2 from '#lib/assets/project/oceanshark/screenshot-2.webp';
import oceanshark3 from '#lib/assets/project/oceanshark/screenshot-3.webp';

// OceanUptime
import oceanuptimeCover from '#lib/assets/project/oceanuptime/cover.webp';
import oceanuptime1 from '#lib/assets/project/oceanuptime/screenshot-1.webp';
import oceanuptime2 from '#lib/assets/project/oceanuptime/screenshot-2.webp';
import oceanuptime3 from '#lib/assets/project/oceanuptime/screenshot-3.webp';

// SIPENTA
import sipentaCover from '#lib/assets/project/sipenta/cover.webp';
import sipenta1 from '#lib/assets/project/sipenta/screenshot-1.webp';
import sipenta2 from '#lib/assets/project/sipenta/screenshot-2.webp';
import sipenta3 from '#lib/assets/project/sipenta/screenshot-3.webp';

// Dentalink
import dentalinkCover from '#lib/assets/project/dentalink/cover.webp';
import dentalink1 from '#lib/assets/project/dentalink/screenshot-1.webp';
import dentalink2 from '#lib/assets/project/dentalink/screenshot-2.webp';
import dentalinkPhoto1 from '#lib/assets/project/dentalink/photo-1.webp';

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
	featured: boolean;
	photo: string;
	screenshots?: string[];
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
		featured: true,
		photo: presentmateCover,
		screenshots: [presentmate1, presentmate2, presentmate3],
		title: 'PresentMate',
		year: '2026',
		role: 'Pengembang Full-Stack',
		client: 'Proyek Tugas Akhir',

		summary:
			'Platform pelatihan dan evaluasi presentasi berbantuan AI yang membantu mahasiswa berlatih, menilai penyampaian, dan menguji pemahaman materi presentasi.',

		overview:
			'PresentMate menggabungkan evaluasi performa presentasi, transkripsi ucapan, analisis isyarat visual melalui kamera, dan sesi tanya jawab yang mengacu pada dokumen materi. Aplikasi dikembangkan sebagai sistem full-stack: Next.js dan TypeScript pada sisi web, FastAPI pada backend, PostgreSQL dengan pgvector untuk penyimpanan dan pencarian konteks, Cloudflare R2 untuk penyimpanan berkas, serta Google Gemini untuk pemrosesan berbantuan AI. Materi yang digunakan dalam alur RAG dibatasi pada dokumen PDF.',

		problem:
			'Latihan presentasi secara mandiri sering tidak menyediakan evaluasi yang konsisten dan terstruktur. Pengguna juga membutuhkan cara untuk memeriksa pemahaman terhadap materi, bukan hanya menilai kelancaran berbicara. Sesi tanya jawab berbasis AI perlu merujuk pada materi yang dipelajari agar umpan balik tetap relevan dengan konteks presentasi.',

		solution:
			'Mengembangkan satu alur latihan yang menggabungkan evaluasi penyampaian dan tanya jawab berbasis materi. Evaluasi disusun berdasarkan rubrik dengan sembilan domain penilaian dan empat tingkat performa. Untuk tanya jawab, dokumen PDF diproses menjadi representasi yang dapat dicari melalui retrieval, kemudian konteks yang relevan digunakan sebagai dasar bagi Gemini dalam menyusun respons.',

		highlights: [
			'Merancang alur Retrieval-Augmented Generation (RAG) untuk menjawab pertanyaan berdasarkan isi dokumen PDF yang diunggah, bukan hanya mengandalkan konteks umum model.',
			'Menggunakan PostgreSQL dan pgvector untuk menyimpan serta melakukan pencarian embedding sebagai bagian dari proses retrieval.',
			'Mengintegrasikan Google Gemini untuk mendukung evaluasi presentasi dan sesi tanya jawab berbantuan AI.',
			'Mengembangkan transkripsi ucapan secara real-time menggunakan Web Speech API.',
			'Mengintegrasikan MediaPipe untuk mendeteksi isyarat visual seperti orientasi wajah dan aktivitas tangan selama latihan.',
			'Menghubungkan frontend Next.js dengan backend FastAPI, autentikasi Supabase, PostgreSQL, dan penyimpanan berkas Cloudflare R2.'
		],

		techStack: [
			'Next.js',
			'React',
			'TypeScript',
			'Python',
			'FastAPI',
			'Google Gemini API',
			'Supabase Auth',
			'PostgreSQL',
			'pgvector',
			'Cloudflare R2',
			'MediaPipe',
			'Web Speech API'
		],

		deliverables: [
			'Aplikasi web untuk latihan dan evaluasi presentasi',
			'Pemrosesan dokumen PDF sebagai sumber konteks RAG',
			'Sesi tanya jawab AI berbasis materi yang diunggah',
			'Evaluasi presentasi berdasarkan rubrik penilaian',
			'Fitur transkripsi ucapan dan analisis isyarat visual'
		],

		demo: 'https://presentmate.web.id',
		status: 'In Progress'
	},

	{
		slug: 'kanaos',
		featured: true,
		photo: kanaosCover,
		screenshots: [kanaos1, kanaos2, kanaos3],
		title: 'KanaOS',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Sumber Terbuka',

		summary:
			'Dashboard homelab ringan untuk memantau container Docker dan mengakses layanan self-hosted dari satu tempat, dengan fokus pada penggunaan resource yang efisien.',

		overview:
			'KanaOS merupakan dashboard dan launcher sederhana untuk lingkungan homelab. Aplikasi mengambil informasi container melalui Docker Engine API, lalu menyajikannya melalui antarmuka web. Frontend dibangun menggunakan SvelteKit, sedangkan backend menggunakan Go. Keduanya dikemas dalam satu container agar proses instalasi dan deployment tetap sederhana, dengan dukungan Docker Compose dan publikasi image melalui GitHub Container Registry (GHCR).',

		problem:
			'Mengelola beberapa layanan self-hosted sering mengharuskan pengguna berpindah antara terminal dan berbagai antarmuka. Di sisi lain, solusi homelab yang memiliki cakupan pengelolaan lebih luas dapat terasa berlebihan untuk kebutuhan pemantauan sederhana, terutama pada server dengan resource terbatas.',

		solution:
			'Membangun dashboard terpusat yang berfokus pada visibilitas container dan akses ke layanan homelab. KanaOS menggunakan backend Go untuk berkomunikasi dengan Docker Engine API dan frontend SvelteKit untuk menyajikan informasi dalam antarmuka yang ringkas. Aplikasi dirancang agar mudah dijalankan sebagai satu container tanpa menambah banyak komponen infrastruktur.',

		highlights: [
			'Mengintegrasikan Docker Engine API untuk mengambil informasi dan status container dari host Docker.',
			'Memisahkan tanggung jawab frontend SvelteKit dan backend Go dalam satu aplikasi yang dikemas sebagai satu container.',
			'Menyegarkan informasi metrik secara berkala setiap lima detik agar kondisi layanan dapat dipantau dari dashboard.',
			'Mengukur penggunaan memori sekitar 38 MiB saat idle pada container dengan memory limit 128 MiB.',
			'Menyediakan deployment melalui Docker Compose dan mendistribusikan image container melalui GHCR.',
			'Mengembangkan antarmuka responsif dengan pilihan tema terang dan gelap.'
		],

		techStack: [
			'SvelteKit',
			'Svelte',
			'TypeScript',
			'Go',
			'Docker Engine API',
			'Docker',
			'Docker Compose',
			'GHCR'
		],

		deliverables: [
			'Dashboard pemantauan homelab',
			'Integrasi dengan Docker Engine API',
			'Tampilan status dan metrik container',
			'Image container untuk deployment mandiri',
			'Konfigurasi deployment menggunakan Docker Compose'
		],

		demo: 'https://kanaos.revan.my.id',
		github: 'https://github.com/RevanandaXD/kanaOS',
		status: 'In Progress'
	},

	{
		slug: 'jsonlive',
		featured: false,
		photo: jsonliveCover,
		screenshots: [jsonlive1, jsonlive2, jsonlive3],
		title: 'JSONLive',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Pribadi',

		summary:
			'Perangkat bantu developer untuk mengubah data JSON menjadi endpoint REST API yang dapat digunakan frontend tanpa perlu membangun backend khusus.',

		overview:
			'JSONLive dibuat untuk menyediakan sumber data API secara praktis selama pengembangan aplikasi. Developer dapat menggunakan data JSON sebagai endpoint REST sehingga proses integrasi frontend, pengujian tampilan, dan pembuatan prototipe tidak harus menunggu backend dari proyek utama tersedia. Aplikasi menggunakan Next.js dan TypeScript, dengan PostgreSQL sebagai bagian dari stack penyimpanan serta Docker Compose untuk lingkungan deployment.',

		problem:
			'Saat mengembangkan frontend, developer sering membutuhkan endpoint yang mengembalikan struktur data tertentu. Membuat backend sementara hanya untuk menyediakan data pengujian menambah pekerjaan konfigurasi dan dapat memperlambat proses prototyping.',

		solution:
			'Membangun layanan yang menjembatani data JSON dengan endpoint REST API. Dengan pendekatan ini, data yang disiapkan dapat digunakan oleh aplikasi frontend melalui permintaan HTTP tanpa harus membuat server API baru untuk setiap kebutuhan prototipe.',

		highlights: [
			'Menyediakan endpoint REST API dari data JSON untuk kebutuhan integrasi frontend.',
			'Mengembangkan aplikasi menggunakan Next.js dan TypeScript.',
			'Menggunakan PostgreSQL dalam stack aplikasi untuk kebutuhan penyimpanan data.',
			'Mengemas layanan menggunakan Docker dan Docker Compose agar dapat dijalankan pada lingkungan yang konsisten.',
			'Memfokuskan produk pada kebutuhan developer saat melakukan pengujian dan pembuatan prototipe.'
		],

		techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Docker Compose'],

		deliverables: [
			'Aplikasi web JSONLive',
			'Endpoint REST API berbasis data JSON',
			'Layanan penyedia data untuk integrasi frontend',
			'Konfigurasi deployment berbasis container'
		],

		demo: 'https://jsonlive.revan.my.id'
	},

	{
		slug: 'oceanshark',
		featured: false,
		photo: oceansharkCover,
		screenshots: [oceanshark1, oceanshark2, oceanshark3],
		title: 'OceanShark',
		year: '2025',
		role: 'Full-Stack Developer',
		client: 'Layanan Digital untuk UMKM',

		summary:
			'Website layanan digital untuk membantu UMKM memulai kehadiran online melalui pembuatan website, pilihan template, dan optimasi SEO dengan paket yang mudah dipahami.',

		overview:
			'OceanShark merupakan website layanan pembuatan website dan kebutuhan digital untuk UMKM. Informasi layanan disusun dalam bentuk paket dan pilihan template agar calon klien dapat memahami cakupan pekerjaan, kisaran biaya, serta cara memulai konsultasi. Website juga menyediakan jalur komunikasi langsung melalui WhatsApp.',

		problem:
			'UMKM yang belum memiliki website sering menghadapi hambatan saat mencari layanan digital: cakupan pekerjaan dan biaya tidak selalu mudah dipahami, sementara istilah teknis dapat membuat proses konsultasi terasa rumit.',

		solution:
			'Membangun website layanan dengan bahasa yang mudah dipahami, pilihan paket yang transparan, katalog template, dan kontak WhatsApp. Pendekatan ini membantu calon klien mengenali opsi layanan sebelum memulai konsultasi atau pemesanan.',

		highlights: [
			'Menyusun paket layanan Mikro, pilihan template, dan layanan kustom agar opsi layanan lebih mudah dibandingkan.',
			'Menampilkan lebih dari sepuluh pilihan template sebagai referensi tampilan website.',
			'Menyajikan estimasi proses pengerjaan lima hingga tujuh hari untuk layanan yang tercantum.',
			'Menginformasikan cakupan layanan seperti hosting, domain, dan optimasi SEO.',
			'Mengintegrasikan tombol konsultasi dan pemesanan langsung melalui WhatsApp.'
		],

		techStack: ['Next.js', 'TypeScript', 'SEO', 'WhatsApp Integration'],

		deliverables: [
			'Website layanan digital untuk UMKM',
			'Halaman paket dan informasi harga',
			'Katalog template website',
			'Alur konsultasi dan pemesanan melalui WhatsApp',
			'Penyajian informasi layanan dan SEO'
		],

		demo: 'https://oceanshark.site'
	},

	{
		slug: 'oceanuptime',
		featured: true,
		photo: oceanuptimeCover,
		screenshots: [oceanuptime1, oceanuptime2, oceanuptime3],
		title: 'OceanUptime',
		year: '2026',
		role: 'Inisiator & Pengembang Full-Stack',
		client: 'Proyek Pribadi',

		summary:
			'Aplikasi pemantauan ketersediaan layanan yang menyajikan informasi kondisi endpoint dalam satu dashboard.',

		overview:
			'OceanUptime dikembangkan sebagai aplikasi untuk memusatkan informasi pemantauan layanan. Dashboard menyajikan data ketersediaan agar kondisi layanan dapat ditinjau dari satu tempat. Aplikasi menggunakan Next.js, React, dan TypeScript pada sisi web, serta Supabase untuk mendukung pengelolaan data.',

		problem:
			'Pemeriksaan layanan secara manual membuat pemantauan rutin dan pencatatan kondisi menjadi kurang praktis. Ketika informasi tersebar, pengguna juga perlu berpindah tempat untuk mengetahui kondisi layanan yang sedang dipantau.',

		solution:
			'Membangun dashboard terpusat untuk menampilkan informasi ketersediaan layanan dan mengelola data pemantauan. Supabase digunakan sebagai layanan backend data agar aplikasi dapat menyimpan dan mengambil informasi yang diperlukan oleh dashboard.',

		highlights: [
			'Mengembangkan antarmuka dashboard menggunakan Next.js, React, dan TypeScript.',
			'Mengintegrasikan Supabase untuk pengelolaan dan penyimpanan data aplikasi.',
			'Menyediakan tampilan terpusat untuk meninjau informasi pemantauan layanan.',
			'Mengembangkan proyek sebagai eksplorasi full-stack pada domain observabilitas dan ketersediaan layanan.'
		],

		techStack: ['Next.js', 'React', 'TypeScript', 'Supabase'],

		deliverables: [
			'Aplikasi web OceanUptime',
			'Dashboard informasi pemantauan',
			'Integrasi Supabase untuk pengelolaan data'
		],

		demo: 'https://oceanuptime.revan.my.id/',
		github: 'https://github.com/RevanandaXD/OceanUptime'
	},

	{
		slug: 'sipenta',
		featured: true,
		photo: sipentaCover,
		screenshots: [sipenta1, sipenta2, sipenta3],
		title: 'SIPENTA',
		year: '2026',
		role: 'Full-Stack Developer',
		client: 'Proyek Pembelajaran Berbasis Proyek',

		summary:
			'Aplikasi penjadwalan akademik untuk membantu pengelolaan kelas, dosen, dan ruangan serta mengurangi benturan jadwal.',

		overview:
			'SIPENTA dikembangkan sebagai aplikasi web untuk mendukung proses penyusunan jadwal akademik. Sistem menyediakan dashboard penjadwalan interaktif, fitur plotting dosen, validasi konflik, serta integrasi dengan mesin penjadwalan otomatis. Kontribusi saya berfokus pada pengembangan frontend dan backend, terutama pada fitur plotting dosen, integrasi sistem, dan perbaikan fungsionalitas.',

		problem:
			'Penyusunan jadwal akademik melibatkan banyak entitas yang saling berkaitan, seperti kelas, dosen, ruangan, dan waktu. Perubahan pada satu penempatan dapat memengaruhi jadwal lain sehingga proses penyusunan membutuhkan validasi dan pengelolaan yang terstruktur.',

		solution:
			'Mengembangkan fitur penjadwalan interaktif yang membantu pengguna mengatur penempatan dosen dan memeriksa konflik jadwal. Antarmuka drag-and-drop digunakan untuk mendukung pengaturan jadwal, sementara sistem terintegrasi dengan proses penjadwalan otomatis dan menyediakan ekspor hasil ke Excel.',

		highlights: [
			'Mengembangkan fitur plotting dosen pada frontend dan backend.',
			'Mengimplementasikan interaksi drag-and-drop untuk membantu pengaturan jadwal akademik.',
			'Mengembangkan validasi konflik jadwal agar benturan penempatan dapat diketahui.',
			'Berkontribusi pada integrasi backend dan perbaikan bug selama pengembangan sistem.',
			'Mengimplementasikan ekspor hasil penjadwalan ke format Excel.',
			'Berkontribusi pada perancangan alur antarmuka dashboard sesuai kebutuhan proses penjadwalan.'
		],

		techStack: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL'],

		deliverables: [
			'Aplikasi web pengelolaan jadwal akademik',
			'Dashboard penyusunan jadwal interaktif',
			'Fitur plotting dosen',
			'Validasi konflik jadwal',
			'Integrasi proses penjadwalan otomatis',
			'Ekspor hasil penjadwalan ke Excel'
		],

		demo: 'https://sipenta.informatikapolines.id/'
	},

	{
		slug: 'dentalink',
		featured: false,
		photo: dentalinkCover,
		screenshots: [dentalink1, dentalink2, dentalinkPhoto1],
		title: 'Dentalink',
		year: '2025',
		role: 'Pengembang Full-Stack',
		client: 'Proyek Pembelajaran Berbasis Proyek',

		summary:
			'Sistem manajemen klinik gigi yang terdiri dari dashboard web dan aplikasi Android untuk mendukung pengelolaan pasien, layanan dokter, dan janji temu.',

		overview:
			'Dentalink merupakan proyek kolaboratif berupa sistem web dan Android untuk mendukung alur administrasi klinik gigi. Sistem terdiri dari dashboard web untuk pengelolaan data klinik dan aplikasi Android sebagai antarmuka mobile. Backend dibangun menggunakan Laravel, sedangkan aplikasi Android dikembangkan menggunakan Flutter. Fitur yang dikerjakan mencakup pengelolaan data pasien, informasi dokter dan layanan, pemesanan janji temu, serta notifikasi melalui email.',

		problem:
			'Pengelolaan informasi pasien, dokter, layanan, dan jadwal kunjungan membutuhkan data yang saling terhubung. Jika proses tersebut tidak dikelola melalui sistem yang terintegrasi, administrasi dan pemesanan janji temu dapat menjadi kurang terstruktur.',

		solution:
			'Mengembangkan sistem yang menghubungkan dashboard web dengan aplikasi Android melalui backend Laravel. Dashboard mendukung pengelolaan data dan administrasi klinik, sedangkan aplikasi Android menyediakan akses melalui perangkat mobile. Fitur janji temu dilengkapi notifikasi email untuk membantu alur konfirmasi, serta validasi NIK pada proses pengelolaan data pasien.',

		highlights: [
			'Mengembangkan backend menggunakan Laravel sebagai pusat pengelolaan data dan logika aplikasi.',
			'Membangun dashboard web untuk mendukung pengelolaan data klinik.',
			'Mengembangkan aplikasi Android menggunakan Flutter sebagai antarmuka mobile Dentalink.',
			'Mengimplementasikan alur pemesanan dan pengelolaan janji temu.',
			'Mengintegrasikan pengiriman notifikasi email melalui SMTP.',
			'Menerapkan validasi NIK untuk membantu pemeriksaan data pasien.'
		],

		techStack: ['PHP', 'Laravel', 'Dart', 'Flutter', 'SMTP'],

		deliverables: [
			'Dashboard web manajemen klinik',
			'Aplikasi Android Dentalink',
			'Backend Laravel',
			'Pengelolaan data pasien, dokter, dan layanan',
			'Fitur pemesanan janji temu',
			'Notifikasi email dan validasi NIK'
		],

		demo: 'https://dentalink-ku.vercel.app'
	}
];

const featuredOrder = ['presentmate', 'sipenta', 'kanaos', 'oceanuptime'];

export const featuredProjects: Project[] = projects
	.filter((project) => project.featured)
	.sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug));

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
