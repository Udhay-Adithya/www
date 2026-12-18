import Image from 'next/image';
import Link from 'next/link';
import BlogCover from '@/components/blog/blog-cover';
import SectionHeading from '@/components/common/section-heading';
import { TechIconList } from '@/components/common/tech-icon-list';
import { DATA, type ProjectItem } from '@/data/resume';

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

function WebsiteIcon() {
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
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
        </svg>
    );
}

function ArrowRightIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            fill="currentColor"
            className="size-4"
            aria-hidden="true"
        >
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
    );
}

function ProjectCard({ project }: { project: ProjectItem }) {
    const isInternal = project.links[0]?.href.startsWith('/');
    const primaryHref = project.links.find((link) => link.type === 'Website')?.href;
    const source = project.links.find((link) => link.type === 'Source')?.href;
    const isWorking = project.dates.toLowerCase().includes('present');

    return (
        <article className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-0 shadow-none transition-all">
            <Link
                href={`/projects/${project.slug}`}
                aria-label={project.title}
                className="relative block aspect-video overflow-hidden bg-muted"
            >
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} preview`}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <BlogCover
                        title={project.title}
                        slug={project.slug}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                )}
            </Link>

            <div className="flex flex-1 flex-col gap-4 px-6 pt-4">
                <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                        <Link href={`/projects/${project.slug}`}>
                            <h3 className="text-xl font-semibold leading-tight transition-colors group-hover:text-primary">
                                {project.title}
                            </h3>
                        </Link>
                        <div className="flex items-center gap-2">
                            {primaryHref && isInternal && (
                                <Link
                                    href={primaryHref}
                                    aria-label={`${project.title} details`}
                                    className="flex size-6 items-center justify-center text-secondary transition-colors hover:text-foreground"
                                >
                                    <WebsiteIcon />
                                </Link>
                            )}
                            {source && (
                                <Link
                                    href={source}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} on GitHub`}
                                    className="flex size-6 items-center justify-center text-secondary transition-colors hover:text-foreground"
                                >
                                    <GitHubIcon />
                                </Link>
                            )}
                        </div>
                    </div>
                    <p className="line-clamp-3 text-secondary">
                        {project.description}
                    </p>
                    <div>
                        <h4 className="mb-2 text-sm font-medium text-secondary">
                            Technologies
                        </h4>
                        <TechIconList technologies={project.technologies} />
                    </div>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 p-4 pt-0 sm:p-6 sm:pt-0">
                <div
                    className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] ${
                        isWorking
                            ? 'border-green-300 bg-green-500/10 dark:border-green-600'
                            : 'border-red-300 bg-red-500/10 dark:border-red-600'
                    }`}
                >
                    <div
                        className={`size-2 animate-pulse rounded-full ${
                            isWorking ? 'bg-green-500' : 'bg-red-500'
                        }`}
                    />
                    {isWorking ? 'All Systems Operational' : 'Building'}
                </div>
                <Link
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-2 text-sm text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                    View Details
                    <ArrowRightIcon />
                </Link>
            </div>
        </article>
    );
}

export function ProjectGrid() {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DATA.projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
    );
}

export function ProjectsSection() {
    return (
        <section>
            <SectionHeading subHeading="Featured" heading="Projects" />
            <div className="mt-8">
                <ProjectGrid />
            </div>
            <div className="mt-8 flex justify-center">
                <Link
                    href="/projects"
                    className="btn-inner-shadow inline-flex h-9 items-center justify-center rounded-md border border-input bg-input/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-input/50"
                >
                    Show all projects
                </Link>
            </div>
        </section>
    );
}
