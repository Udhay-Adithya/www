export interface Technology {
    name: string;
    href?: string;
}

export interface Experience {
    company: string;
    position: string;
    location: string;
    locationShort?: string;
    image?: string;
    description: string[];
    startDate: string;
    endDate?: string;
    website?: string;
    x?: string;
    linkedin?: string;
    github?: string;
    technologies: Technology[];
    isCurrent: boolean;
    isBlur?: boolean;
    /** Links to a longer write-up under /work/[slug], when one exists */
    slug?: string;
}

export const experiences: Experience[] = [
    {
        company: 'Google Summer of Code',
        position: 'Open-Source Contributor · API Dash',
        location: 'Remote',
        locationShort: 'Remote',
        description: [
            'Successfully completed a GSoC project developing *DashBot*, a modular AI assistant for API developers covering debugging, documentation, test generation, and integration through natural-language instructions.',
            'Implemented authentication support for Basic Auth, Bearer, JWT, API Key, Digest Auth, OAuth 1.0, and OAuth 2.0.',
            'Added pre-request/post-response scripting for dynamic tokens, timestamps, and value chaining in a secure JavaScript sandbox.',
        ],
        startDate: 'May 2025',
        endDate: 'Oct 2025',
        website: 'https://summerofcode.withgoogle.com/',
        github: 'https://github.com/foss42/apidash',
        technologies: [
            { name: 'Flutter', href: 'https://flutter.dev/' },
            { name: 'Dart', href: 'https://dart.dev/' },
            { name: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
            { name: 'REST API', href: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
        ],
        isCurrent: false,
        slug: 'google-summer-of-code',
    },
    {
        company: 'DigitalFortress Pvt. Ltd.',
        position: 'Flutter Developer Intern',
        location: 'Amaravati, Andhra Pradesh',
        locationShort: 'Amaravati, IN',
        description: [
            'Developed *MAuth-Ng*, a password-free authenticator app using Flutter, reducing authentication time by 40% compared with traditional password-based systems.',
            'Implemented multifactor authentication with facial recognition, TPM-based device verification, FIDO-compliant physical keys, and optional TOTP.',
        ],
        startDate: 'Sep 2024',
        endDate: 'May 2025',
        technologies: [
            { name: 'Flutter', href: 'https://flutter.dev/' },
            { name: 'Dart', href: 'https://dart.dev/' },
            { name: 'REST API', href: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
            { name: 'Firebase', href: 'https://firebase.google.com/' },
        ],
        isCurrent: false,
        slug: 'digital-fortress',
    },
];
