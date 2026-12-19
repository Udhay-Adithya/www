import { resumeConfig } from '@/config/Resume';

export const SITE_URL = 'https://udhay-adithya.me';

export const SITE_NAME = 'Udhay Adithya';

export const SITE_TITLE = 'Udhay Adithya | Flutter developer & designer';

export const SITE_DESCRIPTION =
    'Personal site of Udhay Adithya, a Flutter developer and designer who builds mobile apps. Notes on Flutter, Dart, app architecture, design and open source, plus selected work, projects and photography.';

export const AUTHOR = {
    name: 'Udhay Adithya',
    alternateName: 'udhay adithya',
    jobTitle: 'Flutter Developer & Designer',
    description:
        'Udhay Adithya is a Flutter developer and designer who builds mobile apps and writes about Flutter, Dart, software architecture, design and open source.',
    url: SITE_URL,
    avatar: `${SITE_URL}/assets/logo.png`,
    sameAs: [
        'https://github.com/Udhay-Adithya',
        'https://leetcode.com/u/UdhayFtw/',
        'https://linkedin.com/in/udhay-adithya',
        'https://x.com/UdhayFtw',
    ],
    knowsAbout: [
        'Flutter',
        'Dart',
        'Kotlin',
        'Android',
        'Jetpack Compose',
        'Python',
        'FastAPI',
        'Mobile Development',
        'UI Design',
        'Software Architecture',
        'Open Source',
    ],
};

export const SOCIAL_LINKS = [
    { label: 'GitHub', href: 'https://github.com/Udhay-Adithya' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/UdhayFtw/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/udhay-adithya' },
    { label: 'X', href: 'https://x.com/UdhayFtw' },
    {
        label: 'Resume',
        href: resumeConfig.viewerUrl,
    },
];

export const DEFAULT_OG_IMAGE = {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Udhay Adithya, Flutter developer and designer who builds mobile apps',
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Resolve a site-relative path to an absolute URL. */
export function absoluteUrl(path: string): string {
    return new URL(path, SITE_URL).href;
}
