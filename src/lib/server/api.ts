import { SECRET_KEY } from '$app/env/private';

export function getApiKey() {
	return SECRET_KEY;
}