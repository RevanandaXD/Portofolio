import { error } from '@sveltejs/kit';
import { getProjectBySlug, projects } from '#lib/data/projects.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const project = getProjectBySlug(params.slug);

	if (!project) {
		error(404, 'Proyek tidak ditemukan');
	}

	const currentIndex = projects.findIndex((item) => item.slug === project.slug);
	const nextProject = projects[(currentIndex + 1) % projects.length];

	return {
		project,
		nextProject
	};
};
