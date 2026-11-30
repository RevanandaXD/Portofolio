export type ContributionLevel =
	| 'NONE'
	| 'FIRST_QUARTILE'
	| 'SECOND_QUARTILE'
	| 'THIRD_QUARTILE'
	| 'FOURTH_QUARTILE';

export interface ContributionDay {
	date: string;
	contributionCount: number;
	contributionLevel: ContributionLevel;
}

export interface ContributionWeek {
	contributionDays: ContributionDay[];
}

export interface Contributions {
	totalCommitContributions: number;
	totalIssueContributions: number;
	totalPullRequestContributions: number;
	totalPullRequestReviewContributions: number;
	contributionCalendar: {
		totalContributions: number;
		weeks: ContributionWeek[];
	};
}
