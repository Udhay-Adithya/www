'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { navbarConfig } from '@/config/Navbar';

import SearchDialog, { type SearchPost } from './SearchDialog';
import ThemeToggle from './ThemeToggle';

function SearchIcon() {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path
                d="M10.278 11.514a5.824 5.824 0 1 1 1.235-1.235l3.209 3.208A.875.875 0 0 1 14.111 15a.875.875 0 0 1-.624-.278l-3.209-3.208Zm.623-4.69a4.077 4.077 0 1 1-8.154 0 4.077 4.077 0 0 1 8.154 0Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
            />
        </svg>
    );
}

const kbdClass =
    'pointer-events-none inline-flex h-5 items-center justify-center gap-1 rounded-sm px-1 font-sans text-sm/none font-normal text-muted-foreground select-none bg-black/5 shadow-[inset_0_-1px_2px] shadow-black/10 dark:bg-white/10 dark:shadow-white/10';

export default function Header({ posts }: { posts: SearchPost[] }) {
    const [searchOpen, setSearchOpen] = useState(false);
    const [isMac, setIsMac] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform));
    }, []);

    useEffect(() => {
        setSearchOpen(false);
    }, [pathname]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setSearchOpen((value) => !value);
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto flex h-14 max-w-2xl items-center justify-between gap-2 px-4">
                    <nav className="flex min-w-0 items-center gap-3 text-[13px] font-medium sm:gap-6 sm:text-sm">
                        {navbarConfig.navItems.map((item) => {
                            const className =
                                'text-secondary shrink-0 transition-colors hover:text-primary';
                            return item.href.startsWith('http') ? (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={className}
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={className}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <div className="flex shrink-0 items-center gap-1">
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            className="text-muted-foreground hidden h-8 shrink-0 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-2.5 text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-background hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:inline-flex dark:border-input dark:bg-input/30"
                            aria-label={`Open blog search (${isMac ? '⌘K' : 'Ctrl+K'})`}
                        >
                            <SearchIcon />
                            <kbd className="hidden items-center gap-1 sm:flex">
                                <kbd className={`${kbdClass} w-5 min-w-5`}>
                                    {isMac ? '⌘' : 'Ctrl'}
                                </kbd>
                                <kbd className={`${kbdClass} w-5 min-w-5`}>K</kbd>
                            </kbd>
                        </button>
                        <ThemeToggle />
                    </div>
                </div>
            </header>
            <SearchDialog
                open={searchOpen}
                onClose={() => setSearchOpen(false)}
                posts={posts}
            />
        </>
    );
}
