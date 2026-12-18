import Link from 'next/link';
import { DATA } from '@/data/resume';

const NAVIGATE_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/blog', label: 'Blog' },
    { href: '/pov', label: 'POV' },
    { href: '/projects', label: 'Projects' },
    { href: '/rss.xml', label: 'RSS FEED' },
    { href: DATA.resumeUrl, label: 'Resume', external: true },
];

function XIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.291 19.49h2.039L6.486 3.24H4.298l13.312 17.403Z" />
        </svg>
    );
}

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v.3l-9.06 5.66a1.75 1.75 0 0 1-1.88 0L2 6.8v-.3Z" />
            <path d="M2 8.97v8.53A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5V8.97l-8.27 5.17a3.25 3.25 0 0 1-3.46 0L2 8.97Z" />
        </svg>
    );
}

const CONNECT_LINKS = [
    { href: DATA.social.github.url, label: 'GitHub', icon: <GitHubIcon /> },
    { href: DATA.social.x.url, label: 'X', icon: <XIcon /> },
    { href: DATA.social.linkedin.url, label: 'LinkedIn', icon: <LinkedInIcon /> },
    { href: DATA.social.email.url, label: 'Email', icon: <MailIcon /> },
];

export default function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="mx-auto max-w-2xl px-4 py-12">
                <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                    <div className="flex flex-col gap-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Navigate
                        </p>
                        <nav className="flex flex-wrap gap-x-6 gap-y-1">
                            {NAVIGATE_LINKS.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    {...(link.external
                                        ? {
                                              target: '_blank',
                                              rel: 'noopener noreferrer',
                                          }
                                        : {})}
                                    className="text-sm text-secondary transition-colors hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex flex-col gap-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Connect
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {CONNECT_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    aria-label={link.label}
                                    {...(link.href.startsWith('http')
                                        ? {
                                              target: '_blank',
                                              rel: 'noopener noreferrer',
                                          }
                                        : {})}
                                    className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
