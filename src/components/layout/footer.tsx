import Link from 'next/link';
import { DATA } from '@/data/resume';

export default function Footer() {
    return (
        <footer className="mt-auto py-16">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center text-sm text-muted-foreground sm:px-6">
                <div className="flex items-center gap-4">
                    <Link
                        href={DATA.social.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground"
                    >
                        GitHub
                    </Link>
                    <Link
                        href={DATA.social.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground"
                    >
                        LinkedIn
                    </Link>
                    <Link
                        href={DATA.social.x.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground"
                    >
                        X
                    </Link>
                    <Link
                        href={DATA.social.email.url}
                        className="transition-colors hover:text-foreground"
                    >
                        Email
                    </Link>
                </div>
                <p>
                    Design &amp; Developed by <b className="text-foreground">{DATA.name}</b>
                    <br />
                    &copy; {new Date().getFullYear()}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
