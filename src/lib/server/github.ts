import { GITHUB_TOKEN } from '$env/static/private';
import type { Contributions } from '#lib/data/github.ts';

const query = `
query ($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      totalCommitContributions
      totalIssueContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

export async function getContributions(login = 'RevanandaXD'): Promise<Contributions> {
	if (!GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is missing');

	const now = new Date();
	const from = new Date(Date.UTC(now.getUTCFullYear(), 0, 1)).toISOString();
	const to = now.toISOString();

	const res = await fetch('https://api.github.com/graphql', {
		method: 'POST',
		headers: {
			Authorization: `bearer ${GITHUB_TOKEN}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ query, variables: { login, from, to } }),
		signal: AbortSignal.timeout(8000)
	});

	if (!res.ok) throw new Error(`GitHub API ${res.status}`);

	const json: { data: { user: { contributionsCollection: Contributions } } } = await res.json();
	return json.data.user.contributionsCollection;
}
