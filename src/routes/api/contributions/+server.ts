import { json } from '@sveltejs/kit';
import { getContributions } from '#lib/server/github.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=3600' });
	try {
		const contrib = await getContributions();
		return json(contrib);
	} catch {
		return json(null);
	}
};
