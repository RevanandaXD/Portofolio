export type Lang = 'id' | 'en';

const STORAGE_KEY = 'portfolio-lang';

function getInitialLang(): Lang {
	if (typeof window !== 'undefined') {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'id' || saved === 'en') return saved;
	}
	return 'id';
}

class I18nStore {
	lang = $state<Lang>(getInitialLang());

	setLang(next: Lang) {
		this.lang = next;
		if (typeof window !== 'undefined') {
			localStorage.setItem(STORAGE_KEY, next);
			document.documentElement.lang = next;
		}
	}

	toggle() {
		this.setLang(this.lang === 'id' ? 'en' : 'id');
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
			headline: 'Membangun Aplikasi Web dan Infrastruktur Digital',
			bio: 'Saya Revananda Islami Pasha, pengembang perangkat lunak dari Semarang, Indonesia. Saya berfokus pada pengembangan aplikasi web serta pengelolaan infrastruktur, mulai dari antarmuka frontend dan API backend hingga containerisasi, deployment, dan self-hosting menggunakan Docker dan Linux.',
			ctaAbout: 'Tentang Saya',
			ctaContact: 'Hubungi Saya'
		},
		about: {
			eyebrow: 'Tentang Saya',
			profilePhoto: 'Foto Profil',
			basedIn: 'Domisili',
			focus: 'Fokus',
			email: 'Email',
			headline: 'Mengembangkan Perangkat Lunak dari Antarmuka hingga Infrastruktur',
			p1Before:
				'Pengembangan aplikasi bukan hanya tentang tampilan, tetapi juga bagaimana sistem di baliknya bekerja. Karena itu, perhatian tidak hanya tertuju pada antarmuka, tetapi juga pada ',
			p1Highlight: 'performa dan keandalan aplikasi di lingkungan produksi',
			p1After: '.',
			p2Before:
				'Di sisi frontend, fokus ada pada tata letak yang rapi, tipografi yang nyaman dibaca, dan antarmuka yang mudah digunakan. Sementara di sisi backend dan infrastruktur, eksplorasi mencakup self-hosting dan otomatisasi deployment menggunakan Docker dan Linux agar aplikasi ',
			p2Highlight: 'tetap andal setelah dirilis',
			p2After: '.',
			focusAreasTitle: 'Bidang Keahlian',
			educationTitle: 'Pendidikan',
			focusAreas: [
				'Pengembangan Web Full-Stack',
				'Backend dan Arsitektur API',
				'DevOps dan Infrastruktur Cloud',
				'Linux dan Containerisasi'
			],
			experiences: [{ period: '2024 — Sekarang', role: 'Mahasiswa Politeknik Negeri Semarang' }]
		},
		project: {
			eyebrow: 'Proyek',
			title: 'Proyek & Eksperimen',
			countSuffix: 'proyek pilihan',
			viewDetails: 'Lihat detail',
			visitWebsite: 'Kunjungi Website',
			demoWebsite: 'Demo Website',
			github: 'GitHub',
			listTitle: 'Proyek Pilihan',
			listDescription:
				'Kumpulan proyek yang saya bangun di bidang pengembangan web, desain, dan produk.',
			backToProjects: 'Kembali ke Proyek',
			detailEyebrow: 'Detail Proyek',
			client: 'Klien',
			role: 'Peran',
			year: 'Tahun',
			sourceCode: 'Kode Sumber'
		},
		tech: {
			eyebrow: 'Teknologi',
			title: 'Alat & Teknologi',
			subtitle: 'Perangkat utama untuk membangun & merilis aplikasi',
			categories: {
				languages: 'Bahasa Pemrograman',
				frontend: 'Frontend',
				backend: 'Backend',
				database: 'Basis Data',
				devops: 'DevOps',
				tools: 'Alat'
			}
		},
		activity: {
			eyebrow: 'Aktivitas',
			title: 'Kontribusi GitHub',
			viewProfile: 'Lihat profil GitHub',
			totalContributions: 'Total kontribusi',
			commits: 'Commit',
			pullRequests: 'Pull request',
			reviews: 'Ulasan',
			unavailable: 'Data kontribusi GitHub sedang tidak tersedia saat ini.'
		},
		certificates: {
			eyebrow: 'Sertifikat',
			title: 'Sertifikasi & Pembelajaran',
			countSuffix: 'sertifikat',
			placeholder: 'Sertifikat',
			viewCredential: 'Lihat kredensial'
		},
		contact: {
			headingLine1: 'Punya proyek menarik?',
			headingLine2: 'Mari berdiskusi.',
			nameLabel: 'Nama',
			namePlaceholder: 'Nama Anda',
			emailLabel: 'Email',
			emailPlaceholder: 'anda@email.com',
			messageLabel: 'Pesan',
			messagePlaceholder: 'Ceritakan secara singkat tentang proyek Anda...',
			sendButton: 'Kirim Pesan',
			emailCopied: 'Email Disalin!',
			openingEmail: 'Membuka aplikasi email Anda...',
			mailSubjectPrefix: 'Pesan dari'
		},
		footer: {
			getInTouch: 'Hubungi Saya',
			backToTop: 'Kembali ke atas',
			builtWithCare: 'Dibuat dengan sepenuh hati'
		}
	},
	en: {
		nav: {
			home: 'Home',
			about: 'About Me',
			work: 'Project',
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
			headline: 'Building Web Applications and Digital Infrastructure',
			bio: "I'm Revananda Islami Pasha, a software developer from Semarang, Indonesia. I focus on web application development and infrastructure management, from frontend interfaces and backend APIs to containerization, deployment, and self-hosting using Docker and Linux.",
			ctaAbout: 'About Me',
			ctaContact: 'Contact Me'
		},
		about: {
			eyebrow: 'About Me',
			profilePhoto: 'Profile Photo',
			basedIn: 'Based In',
			focus: 'Focus',
			email: 'Email',
			headline: 'Developing Software from Interface to Infrastructure',
			p1Before:
				'Application development is not just about appearance, but also how the underlying system works. Therefore, attention is focused not only on the interface, but also on ',
			p1Highlight: 'application performance and reliability in production environments',
			p1After: '.',
			p2Before:
				'On the frontend, the focus is on clean layouts, readable typography, and intuitive interfaces. Meanwhile on the backend and infrastructure side, exploration covers self-hosting and deployment automation using Docker and Linux so applications ',
			p2Highlight: 'remain reliable after release',
			p2After: '.',
			focusAreasTitle: 'Focus Areas',
			educationTitle: 'Education',
			focusAreas: [
				'Full-Stack Web Development',
				'Backend and API Architecture',
				'DevOps and Cloud Infrastructure',
				'Linux and Containerization'
			],
			experiences: [{ period: '2024 — Present', role: 'Student at Politeknik Negeri Semarang' }]
		},
		project: {
			eyebrow: 'Project',
			title: 'Projects & Experiments',
			countSuffix: 'selected projects',
			viewDetails: 'View details',
			visitWebsite: 'Visit Website',
			demoWebsite: 'Live Demo',
			github: 'GitHub',
			listTitle: 'Selected projects',
			listDescription:
				"A collection of projects I've built across web development, design, and product.",
			backToProjects: 'Back to Projects',
			detailEyebrow: 'Project Detail',
			client: 'Client',
			role: 'Role',
			year: 'Year',
			sourceCode: 'Source Code'
		},
		tech: {
			eyebrow: 'Tech Stack',
			title: 'Tools & Technologies',
			subtitle: 'Daily drivers for building & shipping',
			categories: {
				languages: 'Languages',
				frontend: 'Frontend',
				backend: 'Backend',
				database: 'Database',
				devops: 'DevOps',
				tools: 'Tools'
			}
		},
		activity: {
			eyebrow: 'Activity',
			title: 'GitHub Contributions',
			viewProfile: 'View GitHub profile',
			totalContributions: 'Total contributions',
			commits: 'Commits',
			pullRequests: 'Pull requests',
			reviews: 'Reviews',
			unavailable: 'GitHub contribution data is unavailable right now.'
		},
		certificates: {
			eyebrow: 'Certificates',
			title: 'Certifications & learning',
			countSuffix: 'certificates',
			placeholder: 'Certificate',
			viewCredential: 'View credential'
		},
		contact: {
			headingLine1: 'Have an interesting project?',
			headingLine2: "Let's talk.",
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email',
			emailPlaceholder: 'you@email.com',
			messageLabel: 'Message',
			messagePlaceholder: 'Tell me briefly about your project...',
			sendButton: 'Send Message',
			emailCopied: 'Email Copied!',
			openingEmail: 'Opening your email app...',
			mailSubjectPrefix: 'Message from'
		},
		footer: {
			getInTouch: 'Get in touch',
			backToTop: 'Back to top',
			builtWithCare: 'Built with care'
		}
	}
} as const;
