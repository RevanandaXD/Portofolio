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
			'An AI-powered presentation practice and evaluation platform that helps students assess their understanding of the material and improve how they deliver it.',
		overview:
			'PresentMate brings oral presentation practice, speech analysis, contextual Q&A, and evaluation reports into one workflow. Users upload presentation materials in PDF format, deliver their presentation in front of a camera, take part in a Q&A session, and then review their scores, transcript, and improvement recommendations. The web application is built with Next.js and TypeScript, with FastAPI powering the backend. PostgreSQL with pgvector supports RAG context storage and retrieval, Cloudflare R2 stores uploaded files, Supabase Auth handles authentication, and Google Gemini provides AI capabilities.',
		problem:
			'Self-directed practice often relies on personal judgment, making it difficult for students to identify which parts of their delivery need improvement. Understanding the material does not necessarily mean a student is ready to explain it clearly or answer follow-up questions. In addition, AI-generated questions that are not grounded in the presentation material can be too generic and less relevant.',
		solution:
			'Developed a four-stage practice workflow: upload PDF materials, deliver an oral presentation, take part in a Q&A session, and review the results. Document content is processed to create retrieval context, allowing AI-generated questions and responses to refer to the user’s own materials. During practice, the system analyzes speech patterns and visual cues, then provides rubric-based evaluation, a transcript, and actionable recommendations.',
		highlights: [
			'Built a Retrieval-Augmented Generation (RAG) workflow that retrieves context from PDF presentation materials before Gemini generates questions or responses.',
			'Used PostgreSQL and pgvector to store embeddings and retrieve relevant context for Q&A sessions.',
			'Integrated Google Gemini to support contextual Q&A and AI-assisted feedback.',
			'Processed speech into transcripts and delivery metrics, including words per minute (WPM), filler words, and explanation fluency.',
			'Integrated MediaPipe to detect visual cues such as face orientation and hand activity during practice sessions.',
			'Designed evaluation around a nine-domain rubric with four performance levels; reports include score summaries, a four-dimension radar chart, transcript evidence, and improvement suggestions.',
			'Connected a Next.js frontend and FastAPI backend with Supabase Auth, PostgreSQL, and Cloudflare R2 in a full-stack application.'
		]
	},

	kanaos: {
		role: 'Founder & Full-Stack Developer',
		client: 'Open-Source Project',
		summary:
			'A lightweight homelab dashboard for monitoring Docker containers and system health from a single interface, distributed as a single-container deployment.',
		overview:
			'KanaOS is a minimal dashboard for home servers and self-hosted environments. Its SvelteKit frontend works with a Go API backend that retrieves container status and system information through the Docker Engine API and system endpoints. Both components are packaged into a single image and exposed through one port, allowing deployment with Docker Compose without an additional database or external service. The dashboard displays container status and health checks, resource statistics, system information, and clock, calendar, and weather widgets.',
		problem:
			'Homelab users often have to switch between the terminal and multiple interfaces to inspect their services and server health. More complex dashboards can also introduce additional resource overhead and configuration, even when the primary need is simply to check system and container status on resource-constrained hardware.',
		solution:
			'Built a centralized dashboard with a deliberately focused scope: Docker container monitoring, system metrics, and everyday widgets. The Go backend communicates with Docker Engine, while the SvelteKit frontend refreshes the displayed data periodically. The entire application is packaged in a single container, accesses the Docker socket through a read-only mount, and avoids sending telemetry to external services.',
		highlights: [
			'Integrated the Docker Engine API through the Go Docker Client to retrieve container status, health checks, and statistics.',
			'Added system monitoring for OS, hostname, kernel, architecture, uptime, CPU, memory, and disk usage through the backend API.',
			'Refreshed container and system data every five seconds without requiring a page reload.',
			'Combined the SvelteKit frontend and Go backend into a single Docker image exposed through one port.',
			'Used a read-only Docker socket mount and adopted a self-hosted approach without telemetry.',
			'Measured approximately 38 MiB of idle memory usage with the container memory limit set to 128 MiB in the test environment.',
			'Published container images to GitHub Container Registry and provided Docker Compose deployment configuration.',
			'Automated formatting checks, static analysis, tests, and production builds with GitHub Actions.'
		]
	},

	jsonlive: {
		role: 'Founder & Full-Stack Developer',
		client: 'Personal Project',
		summary:
			'A service that turns JSON data into ready-to-use REST API endpoints, allowing developers to provide data for frontend applications, mobile apps, and prototypes without building a backend of their own.',
		overview:
			'JSONLive provides a simple way to create mock APIs. Users create a resource, paste JSON data into the editor, and save it. The system validates the JSON, stores the resource, and generates a unique endpoint URL that can be requested over HTTP by a frontend, mobile application, or CLI. Data can be updated without changing the endpoint URL. Resources can be public or protected with an API key. Each resource supports payloads of up to 5 MB, and endpoints are protected by rate limiting.',
		problem:
			'Frontend development can be blocked when backend endpoints are not yet available, while setting up a temporary server just to return sample data adds unnecessary configuration work. Developers also need a practical way to provide consistent data structures when testing integrations, building prototypes, or learning to work with REST APIs.',
		solution:
			'Built a service that manages JSON data as resources and exposes each resource through a REST API endpoint. After the JSON is validated and stored, users receive a unique URL that can be requested immediately. They can update the resource contents without changing its URL, choose public or private access with an API key, and consume the endpoint from different HTTP clients.',
		highlights: [
			'Turned JSON data into unique REST API endpoints through a three-step workflow: create a resource, validate and save it, then fetch the endpoint.',
			'Focused on fast provisioning; the product page states that an endpoint is ready to use in under one second after resource creation.',
			'Validated JSON before saving to ensure that published resources contain valid JSON data.',
			'Allowed resource contents to be updated without changing the endpoint URL, so API consumers can continue using the same address.',
			'Supported public and private resources; private endpoints can use an API key through the x-api-key or Authorization Bearer header.',
			'Enforced a 5 MB payload limit per resource and rate-limited endpoints to help maintain service availability.',
			'Verified a public endpoint using an Indonesian regional dataset containing 38 provinces, 98 cities, and 416 regencies.'
		]
	},

	oceanshark: {
		role: 'Full-Stack Developer',
		client: 'Digital Services for Small Businesses',
		summary:
			'A digital services website that helps small businesses establish an online presence through website development, template options, and SEO optimization.',
		overview:
			'OceanShark is a website development and digital services offering for small businesses. Its services are presented through package options, a template catalog, and custom development choices so prospective clients can understand the scope before requesting a consultation. The website also provides a direct contact and ordering channel through WhatsApp.',
		problem:
			'Small businesses looking to establish a website can find it difficult to understand the available services, project scope, and development process. Overly technical explanations can become a barrier for prospective clients who are unfamiliar with web development terminology.',
		solution:
			'Built a service website with accessible language, clearly structured packages, a template catalog, and a WhatsApp consultation channel. This approach helps prospective clients compare website options before choosing a service that fits their needs.',
		highlights: [
			'Presented Micro, template-based, and custom development options in an easy-to-compare service structure.',
			'Showcased more than ten website templates as references for prospective clients.',
			'Listed an estimated delivery time of five to seven days for the offered services.',
			'Communicated service inclusions such as hosting, domain, and SEO optimization.',
			'Integrated direct consultation and ordering through WhatsApp.'
		]
	},

	oceanuptime: {
		role: 'Founder & Full-Stack Developer',
		client: 'Personal Project',
		summary:
			'A website and infrastructure monitoring platform for tracking HTTP status, latency, SSL certificates, deployments, and incidents from a single dashboard.',
		overview:
			'OceanUptime is designed as a centralized monitoring dashboard for web services hosted across providers such as Vercel, Cloudflare, and Netlify, as well as general HTTP/HTTPS endpoints. The system performs periodic checks, records response status and latency, monitors SSL certificate expiration, and presents incident history and deployment status. The application is built with Next.js App Router, React, and TypeScript, with Supabase for authentication and data management.',
		problem:
			'Owners of multiple websites or services hosted across different providers need to check service status, response times, certificates, and deployments separately. Manual checks also make it difficult to record when an outage begins, how long it lasts, and when the service recovers.',
		solution:
			'Built a centralized dashboard that combines periodic HTTP/HTTPS checks, latency tracking, SSL certificate monitoring, deployment status tracking, and incident history. The data is presented through service health metrics, uptime percentages, and response-time distributions to make service conditions easier to review.',
		highlights: [
			'Implemented periodic HTTP and HTTPS uptime checks with a ten-second check timeout and latency tracking.',
			'Added incident tracking to detect downtime, calculate outage duration, and review recovery times.',
			'Monitored SSL certificate expiration, including issuer information and warnings before certificates expire.',
			'Integrated deployment status information from providers such as Vercel, Netlify, and Cloudflare.',
			'Displayed uptime percentages, service health, and average response-time distributions through an analytics dashboard.',
			'Built the application with Next.js App Router, React, TypeScript, Tailwind CSS, and Supabase SSR/JS.'
		]
	},

	sipenta: {
		role: 'Full-Stack Developer',
		client: 'Collaborative Project-Based Learning Project · 17-member team',
		summary:
			'An academic scheduling system that helps the Informatics Study Program at Politeknik Negeri Semarang create class timetables faster while minimizing scheduling conflicts.',
		overview:
			'SIPENTA was developed as a collaborative project-based learning project by a 17-member team, including Ilham Dwipangga Sunarko Putra. The system supports academic scheduling for the Informatics program at Politeknik Negeri Semarang. Its architecture separates the Next.js web application from a Python FastAPI solver service using Google OR-Tools CP-SAT, with PostgreSQL as the shared database. My contributions focused on the scheduling dashboard and workflow, particularly lecturer assignment features across the frontend and backend, timetable interactions, conflict validation, system integration, and result exports.',
		problem:
			'The scheduling process must assign 145 teaching assignments across 21 rooms, 18 classes, and 41 lecturers while considering room types, Friday prayer breaks, and more than 50 lecturer availability constraints. Manual scheduling with spreadsheets can take one to two weeks and is prone to cascading conflicts whenever an assignment changes.',
		solution:
			'Developed a scheduling application that connects an interactive web dashboard to an automated optimization service. Users can arrange assignments through drag-and-drop interactions, manage lecturer assignments and preferences, check conflicts, and run automated scheduling through the team-developed CP-SAT solver. The resulting timetable can be reviewed and exported to Excel.',
		highlights: [
			'Contributed to the scheduling dashboard and drag-and-drop workspace for arranging courses, lecturers, classes, and rooms.',
			'Developed lecturer assignment features on both the frontend and backend.',
			'Implemented and refined schedule conflict validation so placement conflicts can be identified during scheduling.',
			'Integrated the web application workflow with the FastAPI backend and the team-developed CP-SAT solver service.',
			'Developed timetable export to Excel and contributed to system integration and bug fixes.',
			'Team result: a scheduling process that previously took approximately one to two weeks was completed in about five minutes for 145 teaching assignments, 18 classes, and 41 lecturers, with no scheduling conflicts reported.'
		]
	},

	dentalink: {
		role: 'Full-Stack Developer — Web Dashboard & Android',
		client: 'Project-Based Learning Project',
		summary:
			'A dental clinic management system connecting a web administration dashboard with an Android application for patients and doctors.',
		overview:
			'Dentalink is a collaborative project consisting of a web dashboard for clinic administration and an Android application built with Flutter. The Laravel dashboard serves as the administration panel for managing patients, doctors, schedules, and application content, while also providing the REST API consumed by the mobile app. The Android application supports patient and doctor workflows, including appointment management and access to service information. The system also uses Socket.IO for real-time updates and Laravel Sanctum for authentication. My contributions covered development of both the web dashboard and Android application, as well as their integration through the backend.',
		problem:
			'Dental clinic administration involves patient records, doctors, practice schedules, and appointments that need to stay coordinated between clinic staff and application users. Without an integrated system, data management through the dashboard and access from mobile devices can become fragmented.',
		solution:
			'Built a system with Laravel as the central backend and API, a web dashboard for administration, and a Flutter Android application as the mobile interface. The dashboard manages clinic information, while the mobile application accesses data through the REST API. Appointment workflows are supported by email notifications through SMTP, while real-time services help keep information updated across system components.',
		highlights: [
			'Developed the web administration dashboard for managing patient, doctor, schedule, and application content data.',
			'Developed the Android application with Flutter and Dart to provide mobile access for patients and doctors.',
			'Connected the Android application to the Laravel backend through REST APIs.',
			'Implemented clinic appointment booking and management workflows.',
			'Integrated SMTP email notifications to support appointment confirmation workflows.',
			'Used Socket.IO for real-time updates and Laravel Sanctum for user authentication and authorization.'
		]
	}
};
