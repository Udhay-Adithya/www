import Image from 'next/image';
import Link from 'next/link';
import SkillBadge from '@/components/common/skill-badge';
import { DATA } from '@/data/resume';

function DocumentIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
        >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="M10 9H8" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg viewBox="0 0 256 256" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 256 256" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
        </svg>
    );
}

function GitHubIcon() {
    return (
        <svg viewBox="0 0 256 256" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M208.3,75.68A59.74,59.74,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58,58,0,0,0,208.3,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.76,41.76,0,0,1,200,104Z" />
        </svg>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 256 256" fill="currentColor" className="size-5" aria-hidden="true">
            <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
        </svg>
    );
}

const SOCIALS = [
    { label: 'X', href: DATA.social.x.url, icon: <XIcon /> },
    { label: 'LinkedIn', href: DATA.social.linkedin.url, icon: <LinkedInIcon /> },
    { label: 'GitHub', href: DATA.social.github.url, icon: <GitHubIcon /> },
    { label: 'Email', href: DATA.social.email.url, icon: <MailIcon /> },
];

export function Hero() {
    return (
        <section className="mx-auto max-w-4xl">
            <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                width={96}
                height={96}
                priority
                className="size-24 rounded-full border border-border bg-yellow-300 object-cover"
            />

            <div className="mt-8 flex flex-col gap-2">
                <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
                    Hi, I&apos;m {DATA.firstName} —{' '}
                    <span className="text-secondary">
                        Flutter developer &amp; open-source contributor.
                    </span>
                </h1>

                <p className="mt-4 text-base leading-8 whitespace-pre-wrap text-neutral-500 md:text-lg">
                    I build mobile apps and backend systems with{' '}
                    <SkillBadge name="Flutter" href="https://flutter.dev" />
                    ,{' '}
                    <SkillBadge name="Dart" href="https://dart.dev" />
                    ,{' '}
                    <SkillBadge name="Python" href="https://python.org" />
                    ,{' '}
                    <SkillBadge
                        name="FastAPI"
                        href="https://fastapi.tiangolo.com"
                    />{' '}
                    and{' '}
                    <SkillBadge
                        name="PostgreSQL"
                        href="https://www.postgresql.org"
                    />
                    . With a focus on{' '}
                    <b className="text-foreground">developer experience</b> and{' '}
                    <b className="text-foreground">open source</b>. Currently
                    studying Computer Science at VIT-AP.
                </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
                <Link
                    href={DATA.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-inner-shadow inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-input/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-input/50"
                >
                    <DocumentIcon />
                    Resume / CV
                </Link>
            </div>

            <ul className="mt-8 flex items-center gap-3">
                {SOCIALS.map((social) => (
                    <li key={social.label}>
                        <a
                            href={social.href}
                            aria-label={social.label}
                            title={social.label}
                            {...(social.href.startsWith('http')
                                ? {
                                      target: '_blank',
                                      rel: 'noopener noreferrer',
                                  }
                                : {})}
                            className="flex items-center gap-2 text-secondary transition-colors hover:text-foreground"
                        >
                            {social.icon}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
