export type Lang = 'id' | 'en';

const STORAGE_KEY = 'portfolio-lang';

class I18nStore {
	lang = $state<Lang>('id');

	/** Panggil sekali di onMount layout utama. */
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
			headline: 'Service as a Software, Kerja Jadi Lebih Efisien',
			bio: 'Software Developer dari Semarang. Saya tidak menjual aplikasi, saya menyediakan layanan yang membuat proses klien lebih efisien, dengan software sebagai medianya. Dibangun full-stack dan dijalankan sendiri dengan Docker dan Linux.',
			ctaAbout: 'Tentang Saya',
			ctaContact: 'Hubungi Saya'
		},
		about: {
			eyebrow: 'Tentang Saya',
			profilePhoto: 'Foto Profil',
			basedIn: 'Domisili',
			focus: 'Peran',
			email: 'Email',
			headline: 'Yang Saya Jual Layanannya, Software Medianya',
			p1Before:
				'Saya menyediakan Service as a Software. Artinya fokus saya bukan menjual aplikasi, tapi memahami kebutuhan dan proses kerja klien, lalu ',
			p1Highlight: 'membuatnya jauh lebih efisien lewat software',
			p1After: '.',
			p2Before:
				'Berbeda dengan developer yang berhenti di kode selesai, saya lanjut sampai layanan online dan stabil, dengan deployment dan self-hosting menggunakan Docker dan Linux agar klien ',
			p2Highlight: 'tinggal memakai hasilnya, hemat biaya, dan tetap berjalan baik setelah dirilis',
			p2After: '.',
			focusAreasTitle: 'Bidang Keahlian',
			educationTitle: 'Pendidikan',
			focusAreas: [
				'Service as a Software',
				'Pengembangan Web Full-Stack',
				'Backend dan Arsitektur API',
				'Deployment, Self-Hosting, dan DevOps'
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
			subtitle: 'Layanan dan sistem yang saya bangun dan jalankan sendiri.',
			countSuffix: 'proyek pilihan',
			viewDetails: 'Lihat detail',
			visitWebsite: 'Kunjungi Website',
			demoWebsite: 'Demo Website',
			github: 'GitHub',
			listTitle: 'Proyek Pilihan',
			listDescription:
				'Kumpulan layanan dan proyek yang saya bangun, deploy, dan jalankan sendiri.',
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
			headingLine1: 'Punya proses yang ingin dibuat lebih efisien?',
			headingLine2: 'Mari berdiskusi.',
			nameLabel: 'Nama',
			namePlaceholder: 'Nama Anda',
			emailLabel: 'Email',
			emailPlaceholder: 'anda@email.com',
			messageLabel: 'Pesan',
			messagePlaceholder: 'Ceritakan secara singkat tentang kebutuhan Anda...',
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
			headline: 'Service as a Software, Work Made More Efficient',
			bio: 'Software developer from Semarang. I do not sell applications, I provide a service that makes client workflows more efficient, with software as the medium. Built full-stack and run by myself with Docker and Linux.',
			ctaAbout: 'About Me',
			ctaContact: 'Contact Me'
		},
		about: {
			eyebrow: 'About Me',
			profilePhoto: 'Profile Photo',
			basedIn: 'Based In',
			focus: 'Role',
			email: 'Email',
			headline: 'I Sell the Service, Software Is the Medium',
			p1Before:
				'I provide Service as a Software. That means my focus is not selling an application, but understanding client needs and workflows, then ',
			p1Highlight: 'making them far more efficient through software',
			p1After: '.',
			p2Before:
				'Unlike developers who stop when the code is done, I take the service all the way online and keep it stable, with deployment and self-hosting on Docker and Linux so clients ',
			p2Highlight: 'simply use the result, cost-efficiently, long after release',
			p2After: '.',
			focusAreasTitle: 'Focus Areas',
			educationTitle: 'Education',
			focusAreas: [
				'Service as a Software',
				'Full-Stack Web Development',
				'Backend and API Architecture',
				'Deployment, Self-Hosting, and DevOps'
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
			subtitle: 'Services and systems I build and run myself.',
			countSuffix: 'selected projects',
			viewDetails: 'View details',
			visitWebsite: 'Visit Website',
			demoWebsite: 'Live Demo',
			github: 'GitHub',
			listTitle: 'Selected Projects',
			listDescription: "Services and projects I've built, deployed, and run myself.",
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
			headingLine1: 'Have a workflow you want to make more efficient?',
			headingLine2: "Let's talk.",
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email',
			emailPlaceholder: 'you@email.com',
			messageLabel: 'Message',
			messagePlaceholder: 'Tell me briefly about what you need...',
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