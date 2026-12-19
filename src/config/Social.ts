export type ContributionDay = {
    date: string;
    count: number;
    level: number;
};

export type GitHubProfile = {
    login: string;
    name: string | null;
    avatarUrl: string | null;
    bio: string | null;
    followers: number;
    following: number;
    publicRepos: number;
    createdAt: string | null;
};

export type LeetCodeBadge = {
    id: string;
    displayName: string;
    icon: string | null;
};

export type LeetCodeProfile = {
    username: string;
    realName: string | null;
    ranking: number | null;
    reputation: number;
    countryName: string | null;
    school: string | null;
    websites: string[];
    skillTags: string[];
    solved: {
        all: number;
        easy: number;
        medium: number;
        hard: number;
    };
    acceptedSubmissions: number;
    totalSubmissions: number;
    streak: number;
    totalActiveDays: number;
    activeYears: number[];
    badges: LeetCodeBadge[];
};

export type SocialProfiles = {
    github: GitHubProfile | null;
    githubActivity: ContributionDay[];
    leetcode: LeetCodeProfile | null;
};

export type SocialWorkItem = {
    company: string;
    title: string;
    start: string;
    end: string;
    logoUrl?: string;
    logoMonogram?: string;
};

export type SocialEducationItem = {
    school: string;
    degree: string;
    start: string;
    end: string;
    logoUrl?: string;
    logoMonogram?: string;
};

export const SOCIAL_DATA = {
    name: 'Udhay Adithya',
    firstName: 'Udhay',
    githubUsername: 'Udhay-Adithya',
    email: 'udhayxd@gmail.com',
    location: 'Amaravati, Andhra Pradesh, India',
    avatarUrl: '/assets/logo.png',
    social: {
        github: {
            name: 'GitHub',
            url: 'https://github.com/Udhay-Adithya',
        },
        leetcode: {
            name: 'LeetCode',
            url: 'https://leetcode.com/u/UdhayFtw/',
        },
        linkedin: {
            name: 'LinkedIn',
            url: 'https://linkedin.com/in/udhay-adithya',
        },
        x: {
            name: 'X',
            url: 'https://x.com/UdhayFtw',
        },
        email: {
            name: 'Send Email',
            url: 'mailto:udhayxd@gmail.com',
        },
    },
    work: [
        {
            company: 'Google Summer of Code',
            title: 'Open-Source Contributor · API Dash',
            start: 'May 2025',
            end: 'Oct 2025',
            logoUrl: '/logos/gsoc.png',
            logoMonogram: 'G',
        },
        {
            company: 'DigitalFortress Pvt. Ltd.',
            title: 'Flutter Developer Intern',
            start: 'Sep 2024',
            end: 'May 2025',
            logoUrl: '/logos/digitalfortress.png',
            logoMonogram: 'D',
        },
    ] as SocialWorkItem[],
    education: [
        {
            school: 'Vellore Institute of Technology, Andhra Pradesh',
            degree: 'B.Tech, Computer Science and Engineering',
            start: 'Sep 2023',
            end: 'Jun 2027',
            logoUrl: '/logos/vitap.png',
            logoMonogram: 'V',
        },
    ] as SocialEducationItem[],
};
