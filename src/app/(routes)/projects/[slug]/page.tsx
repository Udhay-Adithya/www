import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import Link from 'next/link';

import Container from '@/components/common/Container';
import TechChip from '@/components/experience/TechChip';
import JsonLd from '@/components/seo/json-ld';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getAllProjects } from '@/lib/server/content-index';
import { getProjectBySlug } from '@/lib/server/projects-mdx';
import { pageMetadata } from '@/lib/seo';
import { projectJsonLd } from '@/lib/structured-data';

type Props = { params: Promise<{ slug: string }> };

function projectYear(startDate?: string) {
    if (!startDate) return '';
    const parsed = new Date(startDate);
    if (!Number.isNaN(parsed.getTime())) return String(parsed.getFullYear());
    const match = /\b(20\d{2})\b/.exec(startDate);
    return match ? match[1] : startDate;
}

function timelineLabel(startDate?: string, endDate?: string) {
    if (!startDate) return '';
    const formatOne = (value: string) => {
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? value : format(parsed, 'MMM yyyy');
    };
    const end = endDate ? formatOne(endDate) : 'Present';
    return `${formatOne(startDate)} – ${end}`;
}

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
            `${project.title}, a project built by Udhay Adithya.`,
        image: project.image,
    });
}

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const {
        title,
        description,
        image,
        technologies = [],
        github,
        live,
        startDate,
        endDate,
    } = project.frontmatter;

    const year = projectYear(startDate);
    const timeline = timelineLabel(startDate, endDate);

    return (
        <main>
            <JsonLd
                data={projectJsonLd({
                    slug,
                    title,
                    description:
                        description ?? `${title}, a project built by Udhay Adithya.`,
                    startDate,
                    endDate,
                    technologies,
                    github,
                    image,
                })}
            />
            <div className="container mx-auto max-w-2xl px-4 pt-14">
                <Link
                    className="text-cs-ink inline-flex items-center gap-1.5 text-sm font-medium"
                    href="/projects"
                >
                    <ArrowLeft className="size-4" />
                    Back to Projects
                </Link>

                <header className="mt-8">
                    <h1 className="font-instrument text-cs-ink mb-5 text-[52px] leading-[1.05] font-normal tracking-[-0.01em] text-balance">
                        {title}
                    </h1>
                    <p className="text-cs-ink-2 mb-4 text-xl leading-[1.3] text-pretty">
                        {description}
                    </p>
                    <div className="text-cs-ink-2 flex flex-wrap items-center justify-between gap-2.5 text-sm">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="tabular-nums" title={timeline || year}>
                                {year}
                            </span>
                            {technologies.map((tech) => (
                                <TechChip key={tech} name={tech} />
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            {live && (
                                <a
                                    href={live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-cs-ink text-cs-ground inline-flex h-8 items-center gap-1.5 rounded-lg pr-2.5 pl-3 text-[13px] font-medium transition-transform active:scale-[0.96]"
                                >
                                    Live Demo <ArrowUpRight className="size-3.5" />
                                </a>
                            )}
                            {github && (
                                <a
                                    href={github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-cs-surface text-cs-ink inline-flex h-8 items-center gap-1.5 rounded-lg pr-2.5 pl-3 text-[13px] font-medium shadow-[0_0_0_1px_var(--cs-line)] transition-transform active:scale-[0.96]"
                                >
                                    <Github className="size-3.5" />
                                    Source Code
                                    <ArrowUpRight className="size-3.5" />
                                </a>
                            )}
                        </div>
                    </div>
                    <hr className="border-cs-line mt-6 mb-8" />
                </header>

                {image && (
                    <div className="border-border mb-10 overflow-hidden rounded-xl border">
                        <Image
                            src={image}
                            alt={title}
                            width={2000}
                            height={592}
                            sizes="(min-width: 672px) 640px, 100vw"
                            className="h-auto w-full object-cover"
                            priority
                        />
                    </div>
                )}

                <div className="blog-prose">{project.content}</div>
            </div>

            <Container className="py-12">
                <div className="text-center">
                    <Separator className="mb-8" />
                    <Button asChild size="lg">
                        <Link href="/projects">View All Projects</Link>
                    </Button>
                </div>
            </Container>
        </main>
    );
}

export function generateStaticParams() {
    return getAllProjects().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
