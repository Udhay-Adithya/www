import Image from 'next/image';
import Link from 'next/link';
import { BlurFade } from '@/components/common/blur-fade';
import { DATA, type ProjectItem } from '@/data/resume';

const MAX_TECH = 4;

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

function Preview({ project }: { project: ProjectItem }) {
    if (project.image) {
        return (
            <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-border">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_100%,color-mix(in_oklab,var(--color-foreground)_10%,transparent),transparent)]"
                />
                <span className="absolute bottom-0 left-1/2 z-[2] h-[86%] w-[90%] origin-bottom -translate-x-1/2 overflow-hidden rounded-t-[8px] border border-b-0 border-border bg-background shadow-[0_-4px_16px_rgba(0,0,0,0.28)] transition-[translate,scale] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5 group-hover:scale-[0.84] motion-reduce:transition-none">
                    <Image
                        src={project.image}
                        alt={project.imageAlt ?? `Screenshot of ${project.title}`}
                        fill
                        sizes="(min-width: 640px) 300px, calc(90vw - 40px)"
                        className="object-cover object-top"
                    />
                </span>
            </div>
        );
    }

    const initials = project.title
        .split(/[\s-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();

    return (
        <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-border">
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_100%,color-mix(in_oklab,var(--color-foreground)_9%,transparent),transparent)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(135deg,transparent_48%,color-mix(in_oklab,var(--color-border)_60%,transparent)_49%,transparent_50%)] bg-[length:18px_18px] opacity-15 transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-center justify-center font-mono text-2xl font-semibold tracking-tight text-muted-foreground/70 transition-transform duration-500 group-hover:scale-105">
                {initials}
            </span>
        </div>
    );
}

function ProjectCard({ project }: { project: ProjectItem }) {
    const primaryHref = project.links.find((link) => link.type === 'Website')
        ?.href;
    const source = project.links.find((link) => link.type === 'Source')?.href;
    const isInternal = primaryHref?.startsWith('/');
    const extraTech = project.technologies.length - MAX_TECH;

    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
            {primaryHref ? (
                isInternal ? (
                    <Link href={primaryHref} tabIndex={-1} aria-hidden="true">
                        <Preview project={project} />
                    </Link>
                ) : (
                    <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={-1}
                        aria-hidden="true"
                    >
                        <Preview project={project} />
                    </a>
                )
            ) : (
                <Preview project={project} />
            )}

            <div className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold leading-snug text-foreground">
                        {project.title}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/60 bg-secondary px-1.5 py-px text-[10px] font-medium text-secondary-foreground">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        {project.category}
                    </span>
                </div>

                <div className="flex-1">
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {project.tagline}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                    {project.technologies.slice(0, MAX_TECH).map((tech) => (
                        <span
                            key={tech}
                            className="rounded border border-border/60 bg-secondary px-1.5 py-px text-[10px] font-medium text-secondary-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                    {extraTech > 0 && (
                        <span className="text-[10px] text-muted-foreground">
                            +{extraTech}
                        </span>
                    )}
                </div>

                {primaryHref && (
                    <div className="flex items-center justify-end gap-3 pt-1">
                        {source && source !== primaryHref && (
                            <a
                                href={source}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code`}
                                className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <GitHubIcon />
                            </a>
                        )}
                        {isInternal ? (
                            <Link
                                href={primaryHref}
                                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                View Project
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
                            </Link>
                        ) : (
                            <a
                                href={primaryHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                View Project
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
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export function ProjectGrid() {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DATA.projects.map((project, idx) => (
                <BlurFade key={project.slug} delay={0.03 * idx}>
                    <ProjectCard project={project} />
                </BlurFade>
            ))}
        </div>
    );
}

export function ProjectsSection() {
    return (
        <div className="flex flex-col gap-y-5">
            <h2 className="text-xl font-bold">Projects</h2>
            <ProjectGrid />
        </div>
    );
}
