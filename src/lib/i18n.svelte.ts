export type Lang = 'id' | 'en';

const STORAGE_KEY = 'portfolio-lang';

class I18nStore {
	lang = $state<Lang>('id');
	init() {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'id' || saved === 'en') {
			this.lang = saved;
		}
		document.documentElement.lang = this.lang;
	}

	setLang(next: Lang) {
		this.lang = next;
		localStorage.setItem(STORAGE_KEY, next);
		document.documentElement.lang = next;
	}

	toggle() {
		this.setLang(this.lang === 'id' ? 'en' : 'id');
	}

	get t() {
		return translations[this.lang];
	}
}

export const i18n = new I18nStore();

export const translations = {
	id: {
		nav: {
			home: 'Beranda',
			about: 'Tentang Saya',
			work: 'Proyek',
			tech: 'Teknologi',
			activity: 'Aktivitas',
			certificates: 'Sertifikat',
			contact: 'Kontak'
		},
		devNotice: {
			title: 'Sedang dalam pengembangan',
			description:
				'Portofolio ini masih dalam tahap pengembangan. Beberapa bagian mungkin masih berubah.',
			dismiss: 'Tutup pemberitahuan'
		},
		hero: {
			eyebrow: 'Portofolio',
			headline: 'Membangun Aplikasi Web, Menjalankannya Sampai Stabil',
			bio: 'Full-Stack Developer dari Semarang. Saya membangun aplikasi web dari frontend hingga backend, lalu menangani deployment dan self-hosting dengan Docker dan Linux, agar proses klien berjalan lebih efisien dan sistem tetap andal setelah dirilis.',
			ctaAbout: 'Tentang Saya',
			ctaContact: 'Hubungi Saya'
		},
		about: {
			eyebrow: 'Tentang Saya',
			profilePhoto: 'Foto Profil',
			basedIn: 'Domisili',
			focus: 'Peran',
			email: 'Email',
			headline: 'Dari Kebutuhan Klien sampai Sistem Berjalan',
			p1Before: 'Saya memulai dari memahami kebutuhan dan proses kerja klien, lalu ',
			p1Highlight: 'membangun solusi yang membuat proses tersebut lebih efisien',
			p1After: '.',
			p2Before:
				'Dengan kemampuan full-stack, saya mengerjakan frontend, backend, dan API, kemudian menangani deployment serta self-hosting menggunakan Docker dan Linux agar aplikasi ',
			p2Highlight: 'siap digunakan, hemat biaya operasional, dan tetap stabil setelah dirilis',
			p2After: '.',
			focusAreasTitle: 'Bidang Keahlian',
			educationTitle: 'Pendidikan',
			focusAreas: [
				'Pengembangan Web Full-Stack',
				'Backend dan Arsitektur API',
				'Deployment dan Self-Hosting',
				'Docker, Linux, dan DevOps'
			],
			experiences: [
				{
					period: '2024 — Sekarang',
					role: 'Mahasiswa Politeknik Negeri Semarang',
					scoreLabel: 'IPK'
				},
				{
					period: '2021 — 2024',
					role: 'Siswa SMA Negeri 5 Semarang',
					scoreLabel: 'Nilai'
				}
			]
		},
		project: {
			title: 'Proyek Pilihan.',
			subtitle: 'Aplikasi web dan sistem yang saya bangun dan jalankan sendiri.',
			countSuffix: 'proyek pilihan',
			viewDetails: 'Lihat detail',
			visitWebsite: 'Kunjungi Website',
			demoWebsite: 'Demo Website',
			github: 'GitHub',
			listTitle: 'Proyek Pilihan',
			listDescription:
				'Kumpulan proyek yang saya bangun, deploy, dan jalankan sendiri.',
			backToProjects: 'Kembali ke Proyek',
			detailEyebrow: 'Detail Proyek',
			client: 'Klien',
			role: 'Peran',
			year: 'Tahun',
			sourceCode: 'Kode Sumber'
		},
		tech: {
			title: 'Teknologi.',
			subtitle: 'Bahasa, framework, dan perangkat sehari-hari.',
			groups: {
				interface: {
					title: 'Tampilan Website',
					description: 'Bagian yang dilihat dan diklik pengguna'
				},
				backend: {
					title: 'Sistem di Balik Layar',
					description: 'Memproses data dan aturan aplikasi'
				},
				storage: {
					title: 'Penyimpanan Data',
					description: 'Tempat data disimpan dan dicari'
				},
				deployment: {
					title: 'Server dan Publikasi',
					description: 'Membuat aplikasi online dan tetap berjalan'
				},
				tools: {
					title: 'Alat Kerja',
					description: 'Dipakai sehari-hari untuk menulis dan mengelola kode'
				}
			}
		},
		activity: {
			title: 'Aktivitas GitHub.',
			subtitle: 'Kontribusi kode dan konsistensi sepanjang tahun.',
			viewProfile: 'Lihat profil GitHub',
			totalContributions: 'Total kontribusi',
			commits: 'Commit',
			pullRequests: 'Pull request',
			reviews: 'Ulasan',
			unavailable: 'Data kontribusi GitHub sedang tidak tersedia saat ini.'
		},
		certificates: {
			title: 'Sertifikat.',
			subtitle: 'Pembelajaran terstruktur dan kredensial yang diraih.',
			countSuffix: 'sertifikat',
			placeholder: 'Sertifikat',
			viewCredential: 'Lihat kredensial'
		},
		contact: {
			headingLine1: 'Punya proyek atau proses yang ingin dibuat lebih efisien?',
			headingLine2: 'Mari berdiskusi.',
			nameLabel: 'Nama',
			namePlaceholder: 'Nama Anda',
			emailLabel: 'Email',
			emailPlaceholder: 'anda@email.com',
			messageLabel: 'Pesan',
			messagePlaceholder: 'Ceritakan secara singkat tentang proyek Anda...',
			sendButton: 'Kirim Pesan',
			emailCopied: 'Email disalin!',
			openingEmail: 'Membuka aplikasi email Anda...',
			mailSubjectPrefix: 'Pesan dari'
		},
		footer: {
			getInTouch: 'Hubungi Saya',
			navigation: 'Navigasi',
			connect: 'Terhubung',
			downloadCv: 'Unduh CV',
			backToTop: 'Kembali ke atas',
			builtWithCare: 'Dibangun dengan penuh perhatian'
		}
	},
	en: {
		nav: {
			home: 'Home',
			about: 'About Me',
			work: 'Projects',
			tech: 'Tech Stack',
			activity: 'Activity',
			certificates: 'Certificates',
			contact: 'Contact'
		},
		devNotice: {
			title: 'Work in progress',
			description: 'This portfolio is still under development. Some sections may still change.',
			dismiss: 'Dismiss notice'
		},
		hero: {
			eyebrow: 'Portfolio',
			headline: 'Building Web Applications and Running Them Reliably',
			bio: 'Full-stack developer from Semarang. I build web applications from frontend to backend, then handle deployment and self-hosting with Docker and Linux, so client workflows run more efficiently and systems stay reliable after release.',
			ctaAbout: 'About Me',
			ctaContact: 'Contact Me'
		},
		about: {
			eyebrow: 'About Me',
			profilePhoto: 'Profile Photo',
			basedIn: 'Based In',
			focus: 'Role',
			email: 'Email',
			headline: 'From Client Needs to a Running System',
			p1Before: 'I start by understanding client needs and workflows, then ',
			p1Highlight: 'build solutions that make those workflows more efficient',
			p1After: '.',
			p2Before:
				'With full-stack experience across frontend, backend, and APIs, I also handle deployment and self-hosting with Docker and Linux so applications ',
			p2Highlight: 'stay ready to use, cost-efficient, and stable long after release',
			p2After: '.',
			focusAreasTitle: 'Focus Areas',
			educationTitle: 'Education',
			focusAreas: [
				'Full-Stack Web Development',
				'Backend and API Architecture',
				'Deployment and Self-Hosting',
				'Docker, Linux, and DevOps'
			],
			experiences: [
				{
					period: '2024 — Present',
					role: 'Student at Politeknik Negeri Semarang',
					scoreLabel: 'GPA'
				},
				{
					period: '2021 — 2024',
					role: 'Student at SMA Negeri 5 Semarang',
					scoreLabel: 'Score'
				}
			]
		},
		project: {
			title: 'Selected Projects.',
			subtitle: 'Web applications and systems I build and run myself.',
			countSuffix: 'selected projects',
			viewDetails: 'View details',
			visitWebsite: 'Visit Website',
			demoWebsite: 'Live Demo',
			github: 'GitHub',
			listTitle: 'Selected Projects',
			listDescription: "Projects I've built, deployed, and run myself.",
			backToProjects: 'Back to Projects',
			detailEyebrow: 'Project Detail',
			client: 'Client',
			role: 'Role',
			year: 'Year',
			sourceCode: 'Source Code'
		},
		tech: {
			title: 'Tech Stack.',
			subtitle: 'Languages, frameworks, and everyday tools.',
			groups: {
				interface: {
					title: 'Website Interface',
					description: 'What users see and click'
				},
				backend: {
					title: 'Behind the Scenes',
					description: 'Processes data and application logic'
				},
				storage: {
					title: 'Data Storage',
					description: 'Where data is stored and searched'
				},
				deployment: {
					title: 'Servers and Deployment',
					description: 'Gets the app online and keeps it running'
				},
				tools: {
					title: 'Work Tools',
					description: 'Used daily to write and manage code'
				}
			}
		},
		activity: {
			title: 'GitHub Activity.',
			subtitle: 'Code contributions and consistency throughout the year.',
			viewProfile: 'View GitHub profile',
			totalContributions: 'Total contributions',
			commits: 'Commits',
			pullRequests: 'Pull requests',
			reviews: 'Reviews',
			unavailable: 'GitHub contribution data is unavailable right now.'
		},
		certificates: {
			title: 'Certificates.',
			subtitle: 'Structured learning and earned credentials.',
			countSuffix: 'certificates',
			placeholder: 'Certificate',
			viewCredential: 'View credential'
		},
		contact: {
			headingLine1: 'Have a project or a workflow to make more efficient?',
			headingLine2: "Let's talk.",
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email',
			emailPlaceholder: 'you@email.com',
			messageLabel: 'Message',
			messagePlaceholder: 'Tell me briefly about your project...',
			sendButton: 'Send Message',
			emailCopied: 'Email copied!',
			openingEmail: 'Opening your email app...',
			mailSubjectPrefix: 'Message from'
		},
		footer: {
			getInTouch: 'Get in Touch',
			navigation: 'Navigation',
			connect: 'Connect',
			downloadCv: 'Download CV',
			backToTop: 'Back to top',
			builtWithCare: 'Built with care'
		}
	}
} as const;

export type Translation = (typeof translations)[Lang];