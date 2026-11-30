export const isDevelopmentMode:boolean = true; 

export interface AboutMe {
	name: string;
	city: string;
	country: string;
	noTelp: string;
	passion: string;
	email: string;
	focusAreas: string[];

	techStack: {
		languages: string[];
		frontend: string[];
		backend: string[];
		devops: string[];
		database: string[];
		tools: string[];
	};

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
	city: 'Semarang',
	country: 'Indonesia',
	noTelp: '0812-2589-5633',
	passion: 'Fullstack | Devops',
	email: 'hello@revan.my.id',
	focusAreas: ['Full-Stack Web Development', 'Backend & API Architecture', 'DevOps & Cloud Infrastructure', 'Linux & Containerization'],

	techStack: {
		languages: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Go'],
		frontend: ['React', 'Next.js', 'SvelteKit', 'Svelte', 'TypeScript'],
		backend: ['Node.js', 'Laravel', 'FastAPI', 'Go'],
		database: ['PostgreSQL', 'MySQL', 'Supabase'],
		devops: ['Docker', 'Nginx', 'Linux', 'GitHub Actions', 'Google Cloud', 'Cloudflare'],
		tools: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Yaak']
	},

	mediaSocial: {
		github: 'https://github.com/RevanandaXD',
		linkedin: 'https://www.linkedin.com/in/revananda-islami-pasha-367422350',
		instagram: 'https://www.instagram.com/revananda2006',
		wakatime: 'https://wakatime.com/@b299ed14-de53-4701-beff-e8da8410573d',
		leetcode: ''
	}
};
