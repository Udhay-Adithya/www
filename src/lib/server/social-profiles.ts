import {
    SOCIAL_DATA,
    type ContributionDay,
    type GitHubProfile,
    type LeetCodeProfile,
    type SocialProfiles,
} from '@/config/Social';

const FETCH_OPTS = {
    next: { revalidate: 3600 },
} as const;

async function getJson<T>(url: string, headers?: HeadersInit): Promise<T | null> {
    try {
        const res = await fetch(url, {
            ...FETCH_OPTS,
            headers,
            signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}

type ApiUser = {
    login: string;
    name: string | null;
    avatar_url: string | null;
    bio: string | null;
    followers: number;
    following: number;
    public_repos: number;
    created_at: string | null;
};

const FALLBACK_GITHUB: GitHubProfile = {
    login: 'Udhay-Adithya',
    name: 'Udhay Adithya',
    avatarUrl: '/assets/logo.png',
    bio: 'Making cool things with code.',
    followers: 100,
    following: 0,
    publicRepos: 58,
    createdAt: '2024-03-21T11:47:31Z',
};

async function fetchGitHub(username: string): Promise<GitHubProfile | null> {
    const user = await getJson<ApiUser>(
        `https://api.github.com/users/${username}`,
        { Accept: 'application/vnd.github+json' },
    );
    if (!user) return FALLBACK_GITHUB;
    return {
        login: user.login,
        name: user.name,
        avatarUrl: user.avatar_url,
        bio: user.bio,
        followers: user.followers,
        following: user.following,
        publicRepos: user.public_repos,
        createdAt: user.created_at,
    };
}

/** Days shown in the card: 15 columns of 4, about two months. */
const ACTIVITY_DAYS = 60;

type ContributionsResponse = {
    contributions?: { date: string; count: number; level: number }[];
};

async function fetchGitHubActivity(username: string): Promise<ContributionDay[]> {
    const data = await getJson<ContributionsResponse>(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    );
    const contributions = data?.contributions ?? [];
    return contributions
        .slice(-ACTIVITY_DAYS)
        .map(({ date, count, level }) => ({ date, count, level }));
}


const LEETCODE_QUERY = `
query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      realName
      userAvatar
      ranking
      reputation
      school
      countryName
      company
      jobTitle
      websites
      skillTags
    }
    submitStats {
      acSubmissionNum {
        difficulty
        count
        submissions
      }
      totalSubmissionNum {
        difficulty
        count
        submissions
      }
    }
    userCalendar {
      activeYears
      streak
      totalActiveDays
    }
    badges {
      id
      displayName
      icon
    }
  }
}
`;

type LeetCodeStatsNode = {
    difficulty?: string;
    count?: number;
    submissions?: number;
};

type LeetCodeResponse = {
    data?: {
        matchedUser?: {
            username?: string;
            profile?: {
                realName?: string | null;
                ranking?: number | null;
                reputation?: number | null;
                school?: string | null;
                countryName?: string | null;
                websites?: string[] | null;
                skillTags?: string[] | null;
            } | null;
            submitStats?: {
                acSubmissionNum?: LeetCodeStatsNode[] | null;
                totalSubmissionNum?: LeetCodeStatsNode[] | null;
            } | null;
            userCalendar?: {
                activeYears?: number[] | null;
                streak?: number | null;
                totalActiveDays?: number | null;
            } | null;
            badges?: {
                id?: string;
                displayName?: string;
                icon?: string | null;
            }[] | null;
        } | null;
    } | null;
};

function findStat(
    stats: LeetCodeStatsNode[] | null | undefined,
    difficulty: string,
) {
    return (
        stats?.find(
            (item) =>
                (item.difficulty ?? '').toLowerCase() === difficulty.toLowerCase(),
        ) ?? null
    );
}

async function fetchLeetCode(username: string): Promise<LeetCodeProfile | null> {
    try {
        const res = await fetch('https://leetcode.com/graphql', {
            method: 'POST',
            ...FETCH_OPTS,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Referer: `https://leetcode.com/u/${username}/`,
                'User-Agent':
                    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
            },
            body: JSON.stringify({
                query: LEETCODE_QUERY,
                variables: { username },
            }),
            signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return null;
        const json = (await res.json()) as LeetCodeResponse;
        const matched = json.data?.matchedUser;
        if (!matched) return null;

        const profile = matched.profile ?? {};
        const accepted = matched.submitStats?.acSubmissionNum ?? [];
        const total = matched.submitStats?.totalSubmissionNum ?? [];
        const allAccepted = findStat(accepted, 'All');
        const allTotal = findStat(total, 'All');
        const calendar = matched.userCalendar ?? {};

        return {
            username: matched.username ?? username,
            realName: profile.realName ?? null,
            ranking: typeof profile.ranking === 'number' ? profile.ranking : null,
            reputation: profile.reputation ?? 0,
            countryName: profile.countryName ?? null,
            school: profile.school ?? null,
            websites: (profile.websites ?? []).filter(
                (site): site is string => typeof site === 'string',
            ),
            skillTags: (profile.skillTags ?? []).filter(
                (tag): tag is string => typeof tag === 'string',
            ),
            solved: {
                all: allAccepted?.count ?? 0,
                easy: findStat(accepted, 'Easy')?.count ?? 0,
                medium: findStat(accepted, 'Medium')?.count ?? 0,
                hard: findStat(accepted, 'Hard')?.count ?? 0,
            },
            acceptedSubmissions: allAccepted?.submissions ?? 0,
            totalSubmissions: allTotal?.submissions ?? 0,
            streak: calendar.streak ?? 0,
            totalActiveDays: calendar.totalActiveDays ?? 0,
            activeYears: calendar.activeYears ?? [],
            badges: (matched.badges ?? [])
                .filter((badge) => badge.id && badge.displayName)
                .map((badge) => ({
                    id: badge.id as string,
                    displayName: badge.displayName as string,
                    icon: badge.icon ?? null,
                })),
        };
    } catch {
        return null;
    }
}

export async function getSocialProfiles(): Promise<SocialProfiles> {
    const leetcodeUsername =
        SOCIAL_DATA.social.leetcode.url.match(/\/u\/([^/?#]+)/)?.[1] ??
        'UdhayFtw';
    const [github, githubActivity, leetcode] = await Promise.all([
        fetchGitHub(SOCIAL_DATA.githubUsername),
        fetchGitHubActivity(SOCIAL_DATA.githubUsername),
        fetchLeetCode(leetcodeUsername),
    ]);
    return { github, githubActivity, leetcode };
}
