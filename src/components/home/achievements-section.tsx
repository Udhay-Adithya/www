import Link from 'next/link';
import { BlurFade } from '@/components/common/blur-fade';
import { DATA, type AchievementItem } from '@/data/resume';

function TrophyIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[11px]"
            aria-hidden="true"
        >
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
    );
}

function CalendarIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
            aria-hidden="true"
        >
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M16 2v4" />
            <path d="M8 2v4" />
            <path d="M3 10h18" />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3"
            aria-hidden="true"
        >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
        </svg>
    );
}

function AchievementRow({ item }: { item: AchievementItem }) {
    return (
        <div className="group flex flex-col gap-2.5 border-b border-dashed border-border px-0.5 py-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
                <span className="block text-[15px] font-bold leading-[21px] text-foreground">
                    {item.title}
                </span>
                <span className="inline-flex items-center gap-[5px] rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-[#1d1509] dark:text-[#ffaa00]">
                    <TrophyIcon />
                    {item.badge}
                </span>
            </div>

            {item.subtitle && (
                <p className="-mt-1.5 text-[11px] text-muted-foreground">
                    {item.subtitle}
                </p>
            )}

            <p className="text-[13px] leading-[1.6] text-muted-foreground">
                {item.description}
            </p>

            {item.technologies && item.technologies.length > 0 && (
                <div
                    className="flex flex-wrap gap-1.5"
                    aria-label="Technology stack"
                >
                    {item.technologies.slice(0, 3).map((tech) => (
                        <span
                            key={tech}
                            className="rounded border border-border bg-background px-1.5 py-0.5 text-[10.5px] font-medium text-muted-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                    {item.technologies.length > 3 && (
                        <span className="self-center text-[10.5px] text-muted-foreground">
                            +{item.technologies.length - 3}
                        </span>
                    )}
                </div>
            )}

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarIcon />
                    <span className="tabular-nums">{item.date}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                    {item.location}
                </span>
                {item.href && (
                    <span className="inline-flex items-center gap-3.5">
                        <span
                            aria-hidden="true"
                            className="h-3 w-px bg-border"
                        />
                        {item.href.startsWith('/') ? (
                            <Link
                                href={item.href}
                                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                            >
                                View project
                                <ArrowIcon />
                            </Link>
                        ) : (
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                            >
                                Read more
                                <ArrowIcon />
                            </a>
                        )}
                    </span>
                )}
            </div>
        </div>
    );
}

export function AchievementsSection() {
    return (
        <div className="flex flex-col gap-y-4">
            <BlurFade delay={0.36}>
                <h2 className="text-xl font-bold">Achievements</h2>
            </BlurFade>
            <div className="flex flex-col border-t border-dashed border-border">
                {DATA.achievements.map((item, idx) => (
                    <BlurFade key={item.title} delay={0.4 + idx * 0.05}>
                        <AchievementRow item={item} />
                    </BlurFade>
                ))}
            </div>

            <div className="mt-4 flex flex-col gap-y-2">
                <h3 className="text-sm font-semibold text-muted-foreground">
                    Certifications
                </h3>
                <ul className="flex flex-col border-t border-dashed border-border">
                    {DATA.certifications.map((cert) => (
                        <li
                            key={cert.title}
                            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-dashed border-border px-0.5 py-2.5 text-[13px]"
                        >
                            <span className="text-foreground">
                                {cert.title}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {cert.issuer}
                                {cert.date ? ` · ${cert.date}` : ''}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
