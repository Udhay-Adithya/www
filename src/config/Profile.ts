import { RESUME_VIEW_URL } from './Resume';

export const profile = {
    name: 'Udhay Adithya',
    tagline: 'Flutter Developer · Designer',
    email: 'udhayxd@gmail.com',
    description:
        'I build mobile apps, and I love to design.',
    avatar: '/assets/logo.png',
    socials: [
        {
            name: 'X',
            href: 'https://x.com/UdhayFtw',
            icon: 'X',
        },
        {
            name: 'LinkedIn',
            href: 'https://linkedin.com/in/udhay-adithya',
            icon: 'LinkedIn',
        },
        {
            name: 'Github',
            href: 'https://github.com/Udhay-Adithya',
            icon: 'Github',
        },
        {
            name: 'LeetCode',
            href: 'https://leetcode.com/u/UdhayFtw/',
            icon: 'LeetCode',
        },
        {
            name: 'Email',
            href: 'mailto:udhayxd@gmail.com',
            icon: 'Mail',
        },
    ],
};

export const siteNav = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Projects', href: '/projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Pov', href: '/pov' },
    { label: 'Resume', href: RESUME_VIEW_URL },
];
