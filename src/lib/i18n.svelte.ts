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
			about: 'Tentang',
			experience: 'Pengalaman',
			work: 'Proyek',
			tech: 'Teknologi',
			activity: 'Aktivitas',
			certificates: 'Sertifikat',
			contact: 'Kontak'
		},
		devNotice: {
			title: 'Sedang dalam pengembangan',
			description: 'Portofolio ini masih disempurnakan. Beberapa bagian mungkin berubah.',
			dismiss: 'Tutup'
		},
		hero: {
			eyebrow: 'Portofolio',
			headline: 'Dari Kode hingga Infrastruktur.',
			bio: 'Fullstack Developer asal Semarang. Saya membangun aplikasi dari frontend hingga backend, sekaligus menangani deployment dan self-hosting dengan Docker dan Linux agar operasional klien berjalan efisien dan sistem tetap andal.',
			ctaCv: 'Unduh CV',
			ctaContact: 'Hubungi Saya'
		},
		about: {
			eyebrow: 'Tentang Saya',
			profilePhoto: 'Foto Profil',
			basedIn: 'Domisili',
			focus: 'Peran',
			email: 'Email',
			headline: 'Dari Kebutuhan Klien hingga Sistem Siap Pakai',
			p1Before: 'Saya memulai dari memahami kebutuhan dan proses kerja klien, lalu ',
			p1Highlight: 'membangun solusi yang membuat proses tersebut lebih efisien',
			p1After: '.',
			p2Before:
				'Dengan kemampuan full-stack, saya mengerjakan frontend, backend, dan API, kemudian menangani deployment serta self-hosting menggunakan Docker dan Linux agar aplikasi ',
			p2Highlight: 'siap digunakan, hemat biaya operasional, dan tetap stabil setelah dirilis',
			p2After: '.',
			focusAreasTitle: 'Fokus Keahlian',
			educationTitle: 'Pendidikan',
			focusAreas: [
				'Pengembangan Web Full-Stack',
				'Backend & Arsitektur API',
				'Server, Cloud & Self-Hosting',
				'Docker, Linux & DevOps'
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
		experience: {
			eyebrow: 'Pengalaman',
			title: 'Klien & Tim.',
			subtitle: 'Mengerjakan produk klien dan kolaborasi tim kampus.',
			clientLabel: 'Proyek Klien',
			teamLabel: 'Kolaborasi Tim',
			contributionsLabel: 'Kontribusi utama',
			viewProject: 'Lihat proyek'
		},
		project: {
			title: 'Proyek Pilihan.',
			subtitle: 'Web dan sistem yang saya bangun sendiri.',
			countSuffix: 'proyek',
			viewDetails: 'Lihat detail',
			visitWebsite: 'Kunjungi Situs',
			demoWebsite: 'Lihat Demo',
			github: 'GitHub',
			listTitle: 'Proyek Pilihan',
			listDescription: 'Proyek yang saya bangun, deploy, dan kelola sendiri.',
			backToProjects: 'Kembali ke Proyek',
			detailEyebrow: 'Detail Proyek',
			client: 'Klien',
			role: 'Peran',
			year: 'Tahun',
			sourceCode: 'Kode Sumber',
			viewAll: 'Lihat semua proyek',
			catalogEyebrow: 'Katalog',
			catalogTitle: 'Arsip & Eksperimen.',
			catalogDescription: 'Semua proyek klien, kolaborasi tim, hingga eksperimen open-source.',
			indexLabel: 'Daftar isi',
			totalSuffix: 'proyek',
			selectedHeading: 'Karya Pilihan',
			archiveHeading: 'Arsip & Kolaborasi',
			archiveDescription: 'Proyek lain yang masih bisa dieksplorasi.',
			statusLabels: {
				Completed: 'Selesai',
				'In Progress': 'Dalam Proses',
				Archived: 'Diarsipkan'
			}
		},
		tech: {
			title: 'Teknologi.',
			subtitle: 'Bahasa, framework, dan perangkat harian saya.',
			groups: {
				interface: {
					title: 'Antarmuka Website',
					description: 'Bagian yang dilihat dan digunakan pengguna'
				},
				backend: {
					title: 'Sistem Backend',
					description: 'Mengolah data dan logika aplikasi'
				},
				storage: {
					title: 'Penyimpanan Data',
					description: 'Tempat data disimpan dan dicari'
				},
				deployment: {
					title: 'Server, Cloud & Deployment',
					description: 'Menjaga aplikasi tetap online dan stabil'
				},
				tools: {
					title: 'Alat Kerja',
					description: 'Dipakai sehari-hari untuk mengelola kode'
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
			reviews: 'Code review',
			unavailable: 'Data GitHub belum bisa dimuat.'
		},
		certificates: {
			title: 'Sertifikat.',
			subtitle: 'Pelatihan dan kredensial yang telah diraih.',
			countSuffix: 'sertifikat',
			placeholder: 'Sertifikat',
			viewCredential: 'Lihat kredensial'
		},
		contact: {
			headingLine1: 'Punya proyek atau ide?',
			headingLine2: 'Mari ngobrol.',
			nameLabel: 'Nama',
			namePlaceholder: 'Nama Anda',
			emailLabel: 'Email',
			emailPlaceholder: 'anda@email.com',
			messageLabel: 'Pesan',
			messagePlaceholder: 'Ceritakan singkat tentang proyek Anda...',
			sendButton: 'Kirim Pesan',
			emailCopied: 'Email disalin!',
			openingEmail: 'Membuka aplikasi email...',
			mailSubjectPrefix: 'Pesan dari'
		},
		footer: {
			getInTouch: 'Hubungi Saya',
			navigation: 'Navigasi',
			connect: 'Terhubung',
			downloadCv: 'Unduh CV',
			backToTop: 'Ke atas',
			builtWithCare: 'Dibuat dengan cermat'
		}
	},
	en: {
		nav: {
			home: 'Home',
			about: 'About',
			experience: 'Experience',
			work: 'Projects',
			tech: 'Tech Stack',
			activity: 'Activity',
			certificates: 'Certificates',
			contact: 'Contact'
		},
		devNotice: {
			title: 'Work in progress',
			description: 'This portfolio is still being refined. Some parts may change.',
			dismiss: 'Dismiss'
		},
		hero: {
			eyebrow: 'Portfolio',
			headline: 'From Code to Infrastructure.',
			bio: 'Fullstack Developer based in Semarang. I build applications from frontend to backend, and handle deployment and self-hosting with Docker and Linux to streamline client operations and keep systems reliable.',
			ctaCv: 'Download CV',
			ctaContact: 'Get in Touch'
		},
		about: {
			eyebrow: 'About Me',
			profilePhoto: 'Profile Photo',
			basedIn: 'Based In',
			focus: 'Role',
			email: 'Email',
			headline: 'From Client Needs to Running Systems',
			p1Before: 'I start by understanding client needs and workflows, then ',
			p1Highlight: 'build solutions that make those processes more efficient',
			p1After: '.',
			p2Before:
				'With full-stack capabilities across frontend, backend, and APIs, I also handle deployment and self-hosting using Docker and Linux so applications stay ',
			p2Highlight: 'ready to use, cost-efficient to operate, and stable after release',
			p2After: '.',
			focusAreasTitle: 'Focus Areas',
			educationTitle: 'Education',
			focusAreas: [
				'Full-Stack Web Development',
				'Backend & API Architecture',
				'Servers, Cloud & Self-Hosting',
				'Docker, Linux & DevOps'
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
		experience: {
			eyebrow: 'Experience',
			title: 'Clients & Teams.',
			subtitle: 'Shipping client products and campus team collaborations.',
			clientLabel: 'Client Work',
			teamLabel: 'Team Collaboration',
			contributionsLabel: 'Key contributions',
			viewProject: 'View project'
		},
		project: {
			title: 'Selected Projects.',
			subtitle: 'Web apps and systems I built myself.',
			countSuffix: 'projects',
			viewDetails: 'View details',
			visitWebsite: 'Visit Site',
			demoWebsite: 'Live Demo',
			github: 'GitHub',
			listTitle: 'Selected Projects',
			listDescription: "Projects I've built, deployed, and maintained myself.",
			backToProjects: 'Back to Projects',
			detailEyebrow: 'Project Detail',
			client: 'Client',
			role: 'Role',
			year: 'Year',
			sourceCode: 'Source Code',
			viewAll: 'View all projects',
			catalogEyebrow: 'Catalog',
			catalogTitle: 'Archive & Experiments.',
			catalogDescription: 'All client apps, team collaborations, and open-source experiments.',
			indexLabel: 'Contents',
			totalSuffix: 'projects',
			selectedHeading: 'Selected Works',
			archiveHeading: 'Archive & Collaborations',
			archiveDescription: 'Other projects kept here to explore.',
			statusLabels: {
				Completed: 'Completed',
				'In Progress': 'In Progress',
				Archived: 'Archived'
			}
		},
		tech: {
			title: 'Tech Stack.',
			subtitle: 'Languages, frameworks, and tools I use daily.',
			groups: {
				interface: {
					title: 'Frontend & UI',
					description: 'What users see and interact with'
				},
				backend: {
					title: 'Backend Systems',
					description: 'Handles data and application logic'
				},
				storage: {
					title: 'Data Storage',
					description: 'Where data is stored and queried'
				},
				deployment: {
					title: 'Servers, Cloud & Deployment',
					description: 'Keeps apps online and running smoothly'
				},
				tools: {
					title: 'Daily Tools',
					description: 'Used daily to write and manage code'
				}
			}
		},
		activity: {
			title: 'GitHub Activity.',
			subtitle: 'Code contributions and consistency across the year.',
			viewProfile: 'View GitHub profile',
			totalContributions: 'Total contributions',
			commits: 'Commits',
			pullRequests: 'Pull requests',
			reviews: 'Code reviews',
			unavailable: 'GitHub data is currently unavailable.'
		},
		certificates: {
			title: 'Certificates.',
			subtitle: 'Structured courses and earned credentials.',
			countSuffix: 'certificates',
			placeholder: 'Certificate',
			viewCredential: 'View credential'
		},
		contact: {
			headingLine1: 'Have a project in mind?',
			headingLine2: "Let's talk.",
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email',
			emailPlaceholder: 'you@email.com',
			messageLabel: 'Message',
			messagePlaceholder: 'Tell me briefly about your project...',
			sendButton: 'Send Message',
			emailCopied: 'Email copied!',
			openingEmail: 'Opening email app...',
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