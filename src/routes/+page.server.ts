import { getContributions } from '#lib/server/github.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=3600' });

	try {
		return { contrib: await getContributions() };
	} catch {
		return { contrib: null };
	}
};
