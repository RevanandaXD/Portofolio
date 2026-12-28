import profile from '#lib/assets/profile.jpeg';
import cvPdf from '#lib/cv/CV_Revananda_Islami_Pasha.pdf';

export const isDevelopmentMode: boolean = false;
export interface AboutMe {
	name: string;
	photo: string;
	city: string;
	country: string;
	noTelp: string;
	passion: string;
	email: string;
	resumeUrl: string;
	focusAreas: string[];

	techStack: {
		languages: string[];
		frontend: string[];
		backend: string[];
		database: string[];
		devops: string[];
		tools: string[];
	};

	experiences: {
		period: string;
		role: string;
		score?: string;
	}[];

	mediaSocial: {
		github: string;
		linkedin: string;
		instagram: string;
		wakatime: string;
		leetcode: string;
	};
}

export const aboutMe: AboutMe = {
	name: 'Revananda Islami Pasha',
	photo: profile,
	city: 'Semarang',
	country: 'Indonesia',
	noTelp: '0812-2589-5633',
	passion: 'Fullstack Developer',
	email: 'hello@revan.my.id',
	resumeUrl: cvPdf,
	focusAreas: [
		'Pengembangan Web Full-Stack',
		'Backend dan Arsitektur API',
		'DevOps dan Infrastruktur Cloud',
		'Linux dan Containerisasi'
	],

	techStack: {
		languages: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Go'],
		frontend: ['React', 'Next.js', 'SvelteKit', 'Svelte', 'TypeScript'],
		backend: ['Node.js', 'Laravel', 'FastAPI', 'Go'],
		database: ['PostgreSQL', 'MySQL', 'Supabase', 'Cloudflare R2', 'Appwrite'],
		devops: ['Docker', 'Nginx', 'Linux', 'GitHub Actions', 'Google Cloud', 'Cloudflare'],
		tools: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Yaak']
	},

	experiences: [
		{ period: '2024 — Present', role: 'Mahasiswa Politeknik Negeri Semarang', score: '3.8' },
		{ period: '2021 — 2024', role: 'Siswa SMA Negeri 5 Semarang', score: '93' }
	],

	mediaSocial: {
		github: 'https://github.com/RevanandaXD',
		linkedin: 'https://www.linkedin.com/in/revananda-islami-pasha-367422350',
		instagram: 'https://www.instagram.com/revananda2006',
		wakatime: 'https://wakatime.com/@b299ed14-de53-4701-beff-e8da8410573d',
		leetcode: ''
	}
};
