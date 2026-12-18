export const SITE_URL = 'https://udhay-adithya.me';

export const SITE_NAME = 'Udhay Adithya';

export const SITE_TITLE = 'Udhay Adithya — Flutter Developer & Open-Source Contributor';

export const SITE_DESCRIPTION =
    'Personal site of Udhay Adithya — a Flutter developer and open-source contributor building mobile apps, backend systems and developer tooling. Notes on Flutter, Dart, architecture and open source, plus work, projects and photography.';

export const AUTHOR = {
    name: 'Udhay Adithya',
    alternateName: 'udhay adithya',
    jobTitle: 'Flutter Developer & Open-Source Contributor',
    description:
        'Udhay Adithya is a Flutter developer and open-source contributor who builds mobile apps, backend systems and developer tools, and writes about Flutter, Dart and software architecture.',
    url: SITE_URL,
    avatar: 'https://github.com/Udhay-Adithya.png',
    email: 'udhayxd@gmail.com',
    sameAs: [
        'https://github.com/Udhay-Adithya',
        'https://linkedin.com/in/udhay-adithya',
        'https://x.com/UdhayFtw',
    ],
    knowsAbout: [
        'Flutter',
        'Dart',
        'Mobile Development',
        'FastAPI',
        'Python',
        'Software Architecture',
        'Open Source',
    ],
    alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Vellore Institute of Technology – Andhra Pradesh (VIT-AP)',
    },
};

export const SOCIAL_LINKS = [
    { label: 'GitHub', href: 'https://github.com/Udhay-Adithya' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/udhay-adithya' },
    { label: 'X', href: 'https://x.com/UdhayFtw' },
    {
        label: 'Resume',
        href: 'https://github.com/Udhay-Adithya/Udhay-Adithya/releases/latest/download/Adithya.Resume.pdf',
    },
];

export const DEFAULT_OG_IMAGE = {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Udhay Adithya — Flutter Developer & Open-Source Contributor',
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Resolve a site-relative path to an absolute URL. */
export function absoluteUrl(path: string): string {
    return new URL(path, SITE_URL).href;
}
