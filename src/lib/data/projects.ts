import kanaos from '#lib/assets/KanaOS.webp';
import presentmate from '#lib/assets/Presentmate.webp';
import jsonlive from '#lib/assets/jsonlive.webp';
import sipenta from '#lib/assets/sipenta.webp';
import kitsui from '#lib/assets/kitsui.webp';
import dentalink from '#lib/assets/dentalink.webp';
import oceanuptime from '#lib/assets/oceanuptime.webp';

export interface Project {
	slug: string;
	photo: string;
	title: string;
	year: string;
	role: string;
	client: string;
	summary: string;
	overview: string;
	highlights: string[];
	deliverables: string[];
}

export const projects: Project[] = [
	{
		slug: 'presentmate',
		photo: presentmate,
		title: 'PresentMate',
		year: '2026',
		role: 'Full-Stack Developer',
		client: 'Final Year Project',
		summary:
			'An AI-powered presentation training platform that helps students practice, evaluate, and improve their presentation skills.',
		overview:
			'PresentMate is an interactive presentation training system designed to support independent student practice. It combines presentation material processing, Retrieval-Augmented Generation (RAG), speech recognition, camera-based activity detection, and AI-powered feedback to provide a structured learning experience.',
		highlights: [
			'Implemented Retrieval-Augmented Generation (RAG) for context-aware interactions based on uploaded presentation materials',
			'Integrated Google Gemini for AI-powered presentation evaluation and audience Q&A',
			'Developed speech recognition for real-time transcription',
			'Implemented camera-based face orientation and hand activity monitoring',
			'Built a full-stack architecture using Next.js and FastAPI',
			'Integrated Supabase authentication and PostgreSQL with pgvector'
		],
		deliverables: [
			'Next.js Frontend',
			'FastAPI Backend',
			'RAG Implementation',
			'AI Integration',
			'Real-Time Interaction',
			'Presentation Evaluation'
		]
	},
	{
		slug: 'jsonlive',
		photo: jsonlive,
		title: 'JSONLive',
		year: '2026',
		role: 'Creator & Full-Stack Developer',
		client: 'Personal Project',
		summary:
			'A lightweight developer tool that transforms JSON data into accessible REST API endpoints without requiring a dedicated backend.',
		overview:
			'JSONLive is a developer tool built to simplify API development, frontend integration, and application prototyping. It allows developers to turn JSON data into accessible API endpoints, eliminating the need to build a separate backend just to serve static or mock data.',
		highlights: [
			'Convert JSON data into accessible REST API endpoints',
			'Simplify frontend development with ready-to-use API resources',
			'Reduce backend setup requirements for prototyping and testing',
			'Provide a practical tool for developers working with JSON-based data'
		],
		deliverables: [
			'Full-Stack Web Application',
			'REST API Development',
			'JSON Data Processing',
			'Developer Tool',
			'Web Deployment'
		]
	},
	{
		slug: 'kanaos',
		photo: kanaos,
		title: 'KanaOS',
		year: '2026',
		role: 'Creator & Full-Stack Developer',
		client: 'Open Source Project',
		summary:
			'A lightweight and minimal dashboard for monitoring and managing self-hosted services through Docker integration.',
		overview:
			'KanaOS is a self-hosted service dashboard designed to simplify container monitoring and service management. It connects to the Docker Engine API to retrieve container information and presents it through a clean, responsive interface with a focus on simplicity and resource efficiency.',
		highlights: [
			'Integrated Docker Engine API for container information and monitoring',
			'Developed a lightweight backend using Go',
			'Built a responsive dashboard using SvelteKit',
			'Designed a minimal interface with light and dark themes',
			'Configured containerized deployment using Docker Compose'
		],
		deliverables: [
			'SvelteKit Frontend',
			'Go Backend',
			'Docker API Integration',
			'Container Monitoring',
			'Docker Compose Deployment'
		]
	},
	{
		slug: 'kitsui-cli',
		photo: kitsui,
		title: 'Kitsui CLI',
		year: '2026',
		role: 'Creator & Developer',
		client: 'Open Source Project',
		summary:
			'A command-line assistant designed to streamline project setup, local development, tunneling, and deployment workflows.',
		overview:
			'Kitsui CLI is a developer productivity tool created to reduce repetitive development tasks. It provides a collection of command-line utilities for initializing projects, exposing local servers, serving static files, generating mock APIs, and assisting with Git and deployment workflows.',
		highlights: [
			'Created project initialization commands for faster development setup',
			'Implemented local server tunneling for webhook testing',
			'Built instant static file and live server utilities',
			'Added JSON-based mock REST API generation',
			'Provided command-line utilities for Git and deployment workflows'
		],
		deliverables: [
			'Node.js CLI Application',
			'Command-Line Automation',
			'Local Development Tools',
			'Mock REST API',
			'Developer Workflow Automation'
		]
	},
	{
		slug: 'oceanuptime',
		photo: oceanuptime,
		title: 'OceanUptime',
		year: '2026',
		role: 'Creator & Full-Stack Developer',
		client: 'Personal Project',
		summary: 'A service monitoring platform with Telegram bot integration.',
		overview:
			'OceanUptime is a personal development project exploring service monitoring and notification workflows. It uses Supabase for backend services and Telegram Bot API for bot communication.',
		highlights: [
			'Integrated Telegram Bot API',
			'Implemented bot messaging using sendMessage',
			'Integrated Supabase for backend services'
		],
		deliverables: [
			'Node.js Application',
			'Supabase Integration',
			'Telegram Bot API',
			'Service Monitoring'
		]
	},
	{
		slug: 'sipenta',
		photo: sipenta,
		title: 'SIPENTA',
		year: '2025',
		role: 'Frontend Developer & UI/UX Lead',
		client: 'Project-Based Learning',
		summary:
			'A web-based academic scheduling management system designed to simplify timetable organization and prevent scheduling conflicts.',
		overview:
			'SIPENTA is an academic scheduling application developed to improve the organization of institutional academic activities. I contributed to the user interface and experience while implementing interactive scheduling features and integrating data management functionality.',
		highlights: [
			'Led UI/UX design and frontend development',
			'Implemented interactive drag-and-drop scheduling',
			'Developed schedule conflict detection',
			'Integrated PostgreSQL for schedule data management',
			'Implemented Excel export for scheduling reports'
		],
		deliverables: [
			'Next.js Frontend',
			'UI/UX Design',
			'PostgreSQL Integration',
			'Interactive Scheduling',
			'Excel Export'
		]
	},
	{
		slug: 'dentalink',
		photo: dentalink,
		title: 'Dentalink',
		year: '2025',
		role: 'Full-Stack Developer',
		client: 'Project-Based Learning',
		summary:
			'A dental clinic management application connecting patients, doctors, and clinic administrators through web and mobile platforms.',
		overview:
			'Dentalink is a collaborative academic project designed to support dental clinic operations and appointment management. The system provides functionality for managing patient information, doctor services, and appointment bookings through a Laravel backend and Flutter mobile application.',
		highlights: [
			'Developed backend functionality using Laravel',
			'Built a mobile application using Flutter',
			'Implemented patient appointment booking',
			'Integrated SMTP for email notifications and booking confirmations',
			'Implemented Indonesian national identity number validation'
		],
		deliverables: [
			'Laravel Backend',
			'Flutter Mobile Application',
			'Appointment Management',
			'SMTP Integration',
			'Data Validation'
		]
	}
];

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
