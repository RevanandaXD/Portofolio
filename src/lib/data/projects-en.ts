export interface ProjectTranslation {
	role?: string;
	client?: string;
	summary: string;
	overview: string;
	problem: string;
	solution: string;
	highlights: string[];
}

export const projectsEn: Record<string, ProjectTranslation> = {
	presentmate: {
		role: 'Full-Stack Developer',
		client: 'Final Year Project',
		summary:
			'AI-assisted presentation training platform to help students practice, evaluate performance, and improve presentation skills.',
		overview:
			'An interactive presentation practice system combining material processing, RAG, speech recognition, and camera-based activity detection. Practice results include AI feedback and Q&A sessions grounded in uploaded materials.',
		problem:
			'Self-practice often lacks structured feedback. Students also need a way to test their understanding of the material while evaluating their delivery.',
		solution:
			'Developed a platform that evaluates delivery aspects and provides feedback tailored to the presentation material. RAG is used so AI Q&A sessions have context from uploaded documents.',
		highlights: [
			'Automated presentation evaluation with structured AI feedback',
			'Context-aware Q&A session using RAG on uploaded materials',
			'Speech recognition and camera-based activity detection'
		]
	},
	jsonlive: {
		role: 'Full-Stack Developer',
		client: 'Personal Project',
		summary:
			'Web-based JSON editor, formatter, and validator with real-time syntax checking and tree visualization.',
		overview:
			'A lightweight developer utility for inspecting, formatting, minifying, and validating JSON payloads directly in the browser with instant feedback.',
		problem:
			'Developers frequently need a fast, distraction-free tool to format and debug JSON payloads without heavy IDE overhead.',
		solution:
			'Built a responsive web tool with real-time validation, tree view exploration, and one-click copy/export.',
		highlights: [
			'Real-time JSON syntax validation and error highlighting',
			'Interactive tree view and formatted/minified modes',
			'Fast client-side processing with zero server latency'
		]
	},
	kanaos: {
		role: 'Frontend Developer',
		client: 'Personal Project',
		summary:
			'Interactive web-based OS-style interface for learning Japanese Hiragana and Katakana.',
		overview:
			'A playful desktop-inspired web application designed to make learning Japanese characters engaging through interactive windows and practice modes.',
		problem:
			'Traditional flashcard apps can feel repetitive and uninspiring for beginners learning Hiragana and Katakana.',
		solution:
			'Designed an OS-style desktop UI in the browser with modular learning widgets, audio/character references, and practice quizzes.',
		highlights: [
			'Desktop OS-inspired window management in the browser',
			'Structured Hiragana and Katakana learning modules',
			'Interactive practice quizzes for character recognition'
		]
	},
	oceanshark: {
		role: 'Full-Stack Developer',
		client: 'Personal Project',
		summary:
			'Web platform for exploring marine biodiversity, ocean conservation insights, and interactive species data.',
		overview:
			'An educational web application showcasing marine life and shark conservation data with clean visual presentation.',
		problem:
			'Marine conservation data is often scattered across dense academic resources that are hard for the general public to explore.',
		solution:
			'Built an accessible, visually structured web platform presenting species profiles and conservation information clearly.',
		highlights: [
			'Clean, accessible presentation of marine species data',
			'Responsive layout optimized for desktop and mobile',
			'Fast static/SSR delivery'
		]
	},
	sipenta: {
		role: 'Full-Stack Developer',
		client: 'Politeknik Negeri Semarang',
		summary:
			'Academic information and thesis management system for Informatics Engineering students and lecturers.',
		overview:
			'A web-based academic portal streamlining final project/thesis registration, supervisor assignment, and progress tracking.',
		problem:
			'Manual thesis administration creates bottlenecks in tracking submissions, approvals, and lecturer-student coordination.',
		solution:
			'Developed a centralized web system with role-based access for students, lecturers, and administrators.',
		highlights: [
			'Role-based workflow for students, lecturers, and admins',
			'Centralized thesis registration and progress tracking',
			'Deployed for Informatics Engineering at Politeknik Negeri Semarang'
		]
	},
	dentalink: {
		role: 'Full-Stack Developer',
		client: 'Clinic / Healthcare Project',
		summary:
			'Dental clinic management and patient appointment booking web application.',
		overview:
			'A modern web platform connecting dental clinics with patients for streamlined appointment scheduling and clinic administration.',
		problem:
			'Many clinics still rely on manual messaging for bookings, leading to scheduling conflicts and poor patient tracking.',
		solution:
			'Built a web application with online appointment booking, schedule management, and patient record organization.',
		highlights: [
			'Online appointment scheduling and clinic management',
			'Clean, user-friendly interface for patients and staff',
			'Deployed on Vercel for fast global access'
		]
	},
	oceanuptime: {
		role: 'Backend / DevOps Developer',
		client: 'Open Source / Personal Project',
		summary:
			'Lightweight uptime monitoring service for tracking website and API availability.',
		overview:
			'A self-hostable uptime monitoring tool that periodically checks HTTP endpoints and reports status and response times.',
		problem:
			'Hosted monitoring services can be expensive or restrictive when you need simple self-hosted endpoint checks.',
		solution:
			'Built a lightweight monitoring service designed for easy self-hosting and container deployment.',
		highlights: [
			'Periodic HTTP/API health checks and latency tracking',
			'Lightweight and easy to self-host with Docker',
			'Open-source codebase available on GitHub'
		]
	}
};
