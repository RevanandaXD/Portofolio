import { json } from '@sveltejs/kit';
import { getContributions } from '#lib/server/github.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, setHeaders }) => {
	setHeaders({ 'cache-control': 'no-store' });
	try {
		const raw = url.searchParams.get('year');
		const parsed = raw ? Number(raw) : undefined;
		const year =
			parsed && Number.isInteger(parsed) && parsed >= 2008 && parsed <= 2100 ? parsed : undefined;
		const contrib = await getContributions('RevanandaXD', year);
		return json(contrib);
	} catch (err) {
		console.error('[api/contributions] Failed to load GitHub contributions:', err);
		return json(null);
	}
};
