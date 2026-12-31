import type { Lang } from '#lib/i18n.svelte.ts';

export interface ExperienceItem {
	period: string;
	type: 'client' | 'team';
	role: string;
	organization: string;
	summary: string;
	contributions: string[];
	projectSlug: string;
}

export const experiences: Record<Lang, ExperienceItem[]> = {
	id: [
		{
			period: '2025',
			type: 'client',
			role: 'Pengembang Web Freelance',
			organization: 'OceanShark · Layanan Digital UMKM',
			summary:
				'Membangun website layanan pembuatan website dan optimasi SEO untuk UMKM, dari penyusunan penawaran paket hingga publikasi.',
			contributions: [
				'Menyusun struktur paket layanan, katalog lebih dari sepuluh template, dan alur konsultasi langsung melalui WhatsApp.',
				'Mengembangkan antarmuka responsif dengan Next.js dan TypeScript serta menyajikan estimasi proses dan cakupan layanan dengan bahasa yang mudah dipahami klien.',
				'Menangani optimasi SEO dan deployment agar website dapat diakses publik.'
			],
			projectSlug: 'oceanshark'
		},
		{
			period: '2026',
			type: 'team',
			role: 'Full-Stack Developer · Tim 17 Orang',
			organization: 'SIPENTA · Proyek Kampus Politeknik Negeri Semarang',
			summary:
				'Berkolaborasi dalam tim pengembangan aplikasi penjadwalan akademik, berfokus pada fitur plotting dosen, validasi konflik, dan integrasi sistem.',
			contributions: [
				'Mengembangkan fitur plotting dosen pada frontend dan backend.',
				'Mengimplementasikan interaksi drag-and-drop dan validasi konflik penempatan jadwal.',
				'Mengintegrasikan dashboard dengan backend FastAPI dan layanan penjadwalan otomatis, serta mengimplementasikan ekspor hasil ke Excel.'
			],
			projectSlug: 'sipenta'
		},
		{
			period: '2025',
			type: 'team',
			role: 'Full-Stack Developer · Tim Proyek Kampus',
			organization: 'Dentalink · Proyek Kampus Politeknik Negeri Semarang',
			summary:
				'Mengembangkan sistem manajemen klinik gigi yang menghubungkan dashboard administrasi web dengan aplikasi Android dalam tim kolaboratif.',
			contributions: [
				'Membangun dashboard administrasi dan REST API menggunakan Laravel untuk pengelolaan pasien, dokter, layanan, dan jadwal.',
				'Mengembangkan aplikasi Android dengan Flutter dan mengintegrasikannya ke backend Laravel.',
				'Menerapkan alur pemesanan janji temu, notifikasi email melalui SMTP, dan validasi NIK pasien.'
			],
			projectSlug: 'dentalink'
		}
	],
	en: [
		{
			period: '2025',
			type: 'client',
			role: 'Freelance Web Developer',
			organization: 'OceanShark · Digital Services for Small Businesses',
			summary:
				'Built a website development and SEO services site for small businesses, from structuring service packages to public deployment.',
			contributions: [
				'Structured service packages, a catalog of more than ten templates, and a direct WhatsApp consultation flow.',
				'Developed a responsive interface with Next.js and TypeScript, presenting scope, pricing estimates, and timelines in plain language for clients.',
				'Handled SEO optimization and deployment so the site is publicly accessible.'
			],
			projectSlug: 'oceanshark'
		},
		{
			period: '2026',
			type: 'team',
			role: 'Full-Stack Developer · 17-Member Team',
			organization: 'SIPENTA · Campus Project at Politeknik Negeri Semarang',
			summary:
				'Collaborated on an academic scheduling application, focusing on lecturer assignment features, conflict validation, and system integration.',
			contributions: [
				'Developed lecturer assignment features across the frontend and backend.',
				'Implemented drag-and-drop timetable interactions and schedule conflict validation.',
				'Integrated the dashboard with the FastAPI backend and automated solver service, and implemented Excel export of the generated timetable.'
			],
			projectSlug: 'sipenta'
		},
		{
			period: '2025',
			type: 'team',
			role: 'Full-Stack Developer · Campus Project Team',
			organization: 'Dentalink · Campus Project at Politeknik Negeri Semarang',
			summary:
				'Developed a dental clinic management system connecting a web administration dashboard with an Android application in a collaborative team.',
			contributions: [
				'Built the administration dashboard and REST API with Laravel for managing patients, doctors, services, and schedules.',
				'Developed the Flutter Android application and integrated it with the Laravel backend.',
				'Implemented appointment booking, SMTP email notifications, and patient NIK validation.'
			],
			projectSlug: 'dentalink'
		}
	]
};
