'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DATA } from '@/data/resume';

const LINKS = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/projects', label: 'Projects' },
    { href: '/blog', label: 'Blog' },
    { href: '/pov', label: 'POV' },
];

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        href === '/'
            ? pathname === '/'
            : pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-3 px-4">
                <nav
                    aria-label="Primary"
                    className="scrollbar-none flex min-w-0 items-center gap-4 overflow-x-auto text-sm font-medium sm:gap-6"
                >
                    {LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? 'page' : undefined}
                            className={`shrink-0 whitespace-nowrap transition-colors hover:text-primary ${
                                isActive(link.href)
                                    ? 'text-foreground'
                                    : 'text-secondary'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex shrink-0 items-center gap-1">
                    <Link
                        href={DATA.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30"
                    >
                        Resume
                    </Link>
                </div>
            </div>
        </header>
    );
}
