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
			bio: 'Saya Revananda Islami Pasha, pengembang perangkat lunak dari Semarang, Indonesia. Saya membangun aplikasi web full-stack dan senang berdiskusi dengan klien untuk memahami kebutuhan, menyelesaikan masalah, serta menghadirkan solusi yang tepat. Saya juga tertarik pada deployment dan self-hosting menggunakan Docker dan Linux.',
			ctaAbout: 'Tentang Saya',
			ctaContact: 'Hubungi Saya'
		},
		about: {
			eyebrow: 'Tentang Saya',
			profilePhoto: 'Foto Profil',
			basedIn: 'Domisili',
			focus: 'Fokus',
			email: 'Email',
			headline: 'Mengubah Kebutuhan Menjadi Solusi Software',
			p1Before:
				'Bagi saya, mengembangkan software dimulai dengan memahami kebutuhan. Saya senang berdiskusi dengan klien untuk mengetahui kendala yang dihadapi, lalu ',
			p1Highlight: 'mencari solusi yang sesuai dan benar-benar bermanfaat',
			p1After: '.',
			p2Before:
				'Dengan kemampuan full-stack, saya membangun aplikasi dari frontend hingga backend—dengan antarmuka yang mudah digunakan dan sistem yang andal. Saya juga mengeksplorasi self-hosting serta otomatisasi deployment menggunakan Docker dan Linux agar aplikasi ',
			p2Highlight: 'siap digunakan dan tetap berjalan baik setelah dirilis',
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
			backToTop: 'Kembali ke atas'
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
			bio: "I'm Revananda Islami Pasha, a software developer from Semarang, Indonesia. I build full-stack web applications and enjoy working with clients to understand their needs, solve problems, and deliver practical solutions. I'm also interested in deployment and self-hosting with Docker and Linux.",
			ctaAbout: 'About Me',
			ctaContact: 'Contact Me'
		},
		about: {
			eyebrow: 'About Me',
			profilePhoto: 'Profile Photo',
			basedIn: 'Based In',
			focus: 'Focus',
			email: 'Email',
			headline: 'Turning Needs into Software Solutions',
			p1Before:
				'For me, software development starts with understanding what people need. I enjoy talking with clients to learn about their challenges and then ',
			p1Highlight: 'finding solutions that are practical and genuinely helpful',
			p1After: '.',
			p2Before:
				'With full-stack experience, I build applications from frontend to backend, creating intuitive interfaces backed by reliable systems. I also explore self-hosting and deployment automation with Docker and Linux to help applications ',
			p2Highlight: 'work reliably after release',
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
