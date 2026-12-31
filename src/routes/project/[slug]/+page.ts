import { error } from '@sveltejs/kit';
import { featuredProjects, getProjectBySlug, projects } from '#lib/data/projects.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const project = getProjectBySlug(params.slug);

	if (!project) {
		error(404, 'Project not found');
	}

	const currentIndex = featuredProjects.findIndex((item) => item.slug === project.slug);
	const nextProject =
		currentIndex >= 0
			? featuredProjects[(currentIndex + 1) % featuredProjects.length]
			: (featuredProjects[0] ??
				projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length]);

	return {
		project,
		nextProject
	};
};
