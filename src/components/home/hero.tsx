import { BlurFade, BlurFadeText } from '@/components/common/blur-fade';
import { DATA } from '@/data/resume';

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.291 19.49h2.039L6.486 3.24H4.298l13.312 17.403Z" />
        </svg>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v.3l-9.06 5.66a1.75 1.75 0 0 1-1.88 0L2 6.8v-.3Z" />
            <path d="M2 8.97v8.53A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5V8.97l-8.27 5.17a3.25 3.25 0 0 1-3.46 0L2 8.97Z" />
        </svg>
    );
}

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
            className="size-4 text-muted-foreground transition-colors group-hover:text-foreground"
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

const SOCIALS = [
    { name: 'GitHub', href: DATA.social.github.url, icon: <GitHubIcon /> },
    { name: 'LinkedIn', href: DATA.social.linkedin.url, icon: <LinkedInIcon /> },
    { name: 'X', href: DATA.social.x.url, icon: <XIcon /> },
    { name: 'Email', href: DATA.social.email.url, icon: <MailIcon /> },
];

const BLUR_FADE_DELAY = 0.04;

export function Hero() {
    return (
        <section id="hero">
            <div className="mx-auto w-full max-w-2xl space-y-8">
                <div className="flex flex-col justify-between gap-x-10 gap-y-6 md:flex-row">
                    <div className="order-2 flex flex-col gap-2 md:order-1">
                        <BlurFadeText
                            delay={BLUR_FADE_DELAY}
                            className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl lg:text-5xl"
                            yOffset={8}
                        >
                            Hi, I&apos;m {DATA.firstName}
                        </BlurFadeText>
                        <BlurFadeText
                            delay={BLUR_FADE_DELAY * 2}
                            className="max-w-[600px] text-muted-foreground md:text-lg lg:text-xl"
                            yOffset={8}
                        >
                            {DATA.heroBio.prefix}{' '}
                            <strong className="font-semibold text-foreground">
                                {DATA.heroBio.highlights[0]}
                            </strong>
                            ,{' '}
                            <strong className="font-semibold text-foreground">
                                {DATA.heroBio.highlights[1]}
                            </strong>
                            , and{' '}
                            <strong className="font-semibold text-foreground">
                                {DATA.heroBio.highlights[2]}
                            </strong>
                            . {DATA.heroBio.suffix}
                        </BlurFadeText>

                        <BlurFade delay={BLUR_FADE_DELAY * 3} yOffset={8}>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <a
                                    href={DATA.resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-border bg-background px-3.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                    <DocumentIcon />
                                    Resume
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 7h10v10" />
                                        <path d="M7 17 17 7" />
                                    </svg>
                                </a>

                                <ul className="flex flex-wrap gap-2">
                                    {SOCIALS.map((social) => (
                                        <li key={social.name}>
                                            <a
                                                href={social.href}
                                                aria-label={social.name}
                                                {...(social.href.startsWith('http')
                                                    ? {
                                                          target: '_blank',
                                                          rel: 'noopener noreferrer',
                                                      }
                                                    : {})}
                                                className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground shadow-xs transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&>svg]:size-4"
                                            >
                                                {social.icon}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </BlurFade>
                    </div>

                    <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
                        <span className="relative flex size-24 shrink-0 overflow-hidden rounded-full border bg-muted shadow-lg ring-4 ring-muted md:size-32">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={DATA.avatarUrl}
                                alt={DATA.name}
                                className="aspect-square size-full object-cover"
                            />
                        </span>
                    </BlurFade>
                </div>
            </div>
        </section>
    );
}
