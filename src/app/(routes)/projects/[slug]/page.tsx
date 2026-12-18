import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import BlogCover from '@/components/blog/blog-cover';
import { TechPillList } from '@/components/common/tech-icon-list';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getAllProjects } from '@/lib/server/content-index';
import { getProjectBySlug } from '@/lib/server/projects-mdx';
import { projectJsonLd } from '@/lib/structured-data';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getAllProjects().find((entry) => entry.slug === slug);

    if (!project) {
        return {
            title: 'Project not found',
            robots: { index: false, follow: false },
        };
    }

    return pageMetadata({
        path: `/projects/${slug}`,
        title: project.title,
        description:
            project.description ??
            `${project.title} — a project built by Udhay Adithya.`,
        image: project.image,
    });
}

function BackIcon() {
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
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
        </svg>
    );
}

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    let dateRange = '';
    try {
        if (project.frontmatter.startDate) {
            const startDate = new Date(project.frontmatter.startDate);
            const startFormatted = !isNaN(startDate.getTime())
                ? format(startDate, 'yyyy')
                : project.frontmatter.startDate;
            const endDate = project.frontmatter.endDate
                ? new Date(project.frontmatter.endDate)
                : null;
            const endFormatted =
                endDate && !isNaN(endDate.getTime())
                    ? format(endDate, 'yyyy')
                    : project.frontmatter.endDate || 'Present';
            dateRange = `${startFormatted} – ${endFormatted}`;
        }
    } catch {
        dateRange = `${project.frontmatter.startDate || ''} – ${project.frontmatter.endDate || 'Present'}`;
    }

    const description =
        project.frontmatter.description ??
        `${project.frontmatter.title} — a project built by Udhay Adithya.`;

    return (
        <main className="flex-1 pb-16">
            <JsonLd
                data={projectJsonLd({
                    slug,
                    title: project.frontmatter.title,
                    description,
                    startDate: project.frontmatter.startDate,
                    endDate: project.frontmatter.endDate,
                    technologies: project.frontmatter.technologies,
                    github: project.frontmatter.github,
                    image: project.frontmatter.image,
                })}
            />
            <Container size="narrow" className="pt-14">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
                >
                    <BackIcon />
                    Back to Projects
                </Link>

                <header className="mt-8">
                    <h1 className="mb-5 text-balance font-serif text-[52px] font-normal leading-[1.05] tracking-[-0.01em] text-foreground">
                        {project.frontmatter.title}
                    </h1>
                    <p className="mb-4 text-pretty text-xl leading-[1.3] text-secondary">
                        {description}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2.5 text-sm text-secondary">
                        <div className="flex flex-wrap items-center gap-2.5">
                            {dateRange && (
                                <span className="tabular-nums">{dateRange}</span>
                            )}
                            <TechPillList
                                technologies={project.frontmatter.technologies}
                            />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            {project.frontmatter.github && (
                                <Link
                                    href={project.frontmatter.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                >
                                    <GitHubIcon />
                                    Source Code
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
                    {project.frontmatter.image ? (
                        <Image
                            src={project.frontmatter.image}
                            alt={`${project.frontmatter.title}: ${description}`}
                            fill
                            sizes="(min-width: 672px) 640px, 100vw"
                            priority
                            className="object-cover object-top"
                        />
                    ) : (
                        <BlogCover
                            title={project.frontmatter.title}
                            slug={slug}
                            className="h-full w-full"
                        />
                    )}
                </div>

                <article className="blog-content mt-10">
                    {project.content}
                </article>
            </Container>
        </main>
    );
}

export function generateStaticParams() {
    return getAllProjects().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
