import {
    SOCIAL_DATA,
    type ContributionDay,
    type GitHubProfile,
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

export async function getSocialProfiles(): Promise<SocialProfiles> {
    const [github, githubActivity] = await Promise.all([
        fetchGitHub(SOCIAL_DATA.githubUsername),
        fetchGitHubActivity(SOCIAL_DATA.githubUsername),
    ]);
    return { github, githubActivity };
}
