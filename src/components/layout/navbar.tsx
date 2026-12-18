'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const LINKS = [
    { href: '/work', label: 'Work' },
    { href: '/blog', label: 'Blog' },
    { href: '/projects', label: 'Projects' },
    { href: '/pov', label: 'POV' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-40 border-b border-border/40 bg-background/70 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
                <div className="flex items-center gap-4">
                    <Link
                        href="/"
                        aria-label="Udhay Adithya — home"
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary font-mono text-xs font-bold tracking-tight text-foreground transition-transform duration-300 ease-out hover:scale-95"
                    >
                        UA
                    </Link>

                    <nav
                        aria-label="Primary"
                        className="hidden items-center gap-5 text-sm md:flex"
                    >
                        {LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`transition-colors duration-200 hover:text-foreground ${
                                    isActive(link.href)
                                        ? 'font-medium text-foreground'
                                        : 'text-muted-foreground'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    aria-label="Toggle navigation menu"
                    className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground md:hidden"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        className="size-4"
                        aria-hidden="true"
                    >
                        {open ? (
                            <>
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </>
                        ) : (
                            <>
                                <path d="M4 7h16" />
                                <path d="M4 12h16" />
                                <path d="M4 17h16" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {open && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile primary"
                    className="border-t border-border/40 px-4 py-3 md:hidden"
                >
                    <ul className="mx-auto flex max-w-5xl flex-col">
                        {LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className={`block border-b border-border/40 py-3 text-sm last:border-b-0 ${
                                        isActive(link.href)
                                            ? 'font-medium text-foreground'
                                            : 'text-muted-foreground'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}
