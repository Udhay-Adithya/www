import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { MoveUpRight } from 'lucide-react';
import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';
import CoverImage from '@/components/common/cover-image';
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
                ? format(startDate, 'MMM yyyy')
                : project.frontmatter.startDate;
            const endDate = project.frontmatter.endDate
                ? new Date(project.frontmatter.endDate)
                : null;
            const endFormatted =
                endDate && !isNaN(endDate.getTime())
                    ? format(endDate, 'MMM yyyy')
                    : project.frontmatter.endDate || 'Present';
            dateRange = `${startFormatted} — ${endFormatted}`;
        }
    } catch {
        dateRange = `${project.frontmatter.startDate || ''} — ${project.frontmatter.endDate || 'Present'}`;
    }

    const description =
        project.frontmatter.description ??
        `${project.frontmatter.title} — a project built by Udhay Adithya.`;

    return (
        <main className="flex-1 py-10 sm:py-14">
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
            <Container size="default" className="max-w-3xl">
                <PageHeader
                    backHref="/projects"
                    backLabel="Back to Projects"
                    meta={dateRange}
                    title={project.frontmatter.title}
                    subtitle={description}
                />

                <article className="blog-content">
                    {project.frontmatter.image && (
                        <div className="mb-12 overflow-hidden rounded-lg border border-border">
                            <CoverImage
                                src={project.frontmatter.image}
                                alt={project.frontmatter.title}
                                className="h-auto w-full"
                            />
                        </div>
                    )}

                    {project.content}

                    <footer className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-8">
                        {project.frontmatter.github && (
                            <Link
                                href={project.frontmatter.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-muted"
                            >
                                Source
                                <MoveUpRight size={12} className="inline-block" />
                            </Link>
                        )}
                        {project.frontmatter.technologies?.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                            >
                                {tech}
                            </span>
                        ))}
                    </footer>
                </article>
            </Container>
        </main>
    );
}

export function generateStaticParams() {
    return getAllProjects().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
