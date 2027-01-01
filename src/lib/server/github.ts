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

export async function getContributions(login = 'RevanandaXD', year?: number): Promise<Contributions> {
	if (!GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is missing');

	const now = new Date();
	const targetYear = year ?? now.getUTCFullYear();
	const from = new Date(Date.UTC(targetYear, 0, 1)).toISOString();
	const to = new Date(Date.UTC(targetYear, 11, 31, 23, 59, 59)).toISOString();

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

	const json = (await res.json()) as {
		data?: { user?: { contributionsCollection?: Contributions } };
		errors?: { message?: string }[];
	};

	if (json.errors?.length) {
		throw new Error(`GitHub GraphQL: ${json.errors[0].message ?? 'Unknown error'}`);
	}

	const contrib = json.data?.user?.contributionsCollection;
	if (!contrib) throw new Error('GitHub API: missing contributions data');

	return contrib;
}
