import Image from 'next/image';
import Link from 'next/link';
import BlogCover from '@/components/blog/blog-cover';
import { TechIconList } from '@/components/common/tech-icon-list';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { DATA } from '@/data/resume';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Open-source and personal projects built by Udhay Adithya, including the VIT-AP Student App, VIT-AP VTOP API and ChefAI.';

export const metadata = pageMetadata({
    path: '/projects',
    title: 'Projects',
    description: DESCRIPTION,
});

export default function ProjectsListPage() {
    return (
        <main className="flex-1 pb-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/projects',
                    name: 'Projects',
                    description: DESCRIPTION,
                    items: DATA.projects.map((project) => ({
                        name: project.title,
                        path: `/projects/${project.slug}`,
                    })),
                })}
            />
            <Container size="narrow" className="pt-8">
                <section className="space-y-8">
                    <div>
                        <h1 className="text-2xl font-bold">Projects</h1>
                        <p className="text-xs text-secondary md:text-base">
                            Things I have built, newest first.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {DATA.projects.map((project) => (
                            <Link
                                key={project.slug}
                                href={`/projects/${project.slug}`}
                                className="group/card flex h-full flex-col rounded-xl border border-border bg-card p-1.5 no-underline shadow-sm transition-shadow duration-150 ease-out hover:shadow-md"
                            >
                                <div className="relative aspect-video overflow-hidden rounded-[calc(var(--radius-xl)-0.375rem)] bg-muted after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline-1 after:-outline-offset-1 after:outline-black/10 dark:after:outline-white/10">
                                    {project.image ? (
                                        <Image
                                            src={project.image}
                                            alt={`${project.title}: ${project.tagline}`}
                                            fill
                                            sizes="(min-width: 640px) 320px, 100vw"
                                            className="object-cover object-top transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
                                        />
                                    ) : (
                                        <BlogCover
                                            title={project.title}
                                            slug={project.slug}
                                            className="h-full w-full transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
                                        />
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col gap-1.5 px-1.5 pb-1 pt-2.5">
                                    <div className="flex items-baseline justify-between gap-3">
                                        <h3 className="text-balance text-base font-semibold leading-tight text-foreground">
                                            {project.title}
                                        </h3>
                                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                                            {project.dates}
                                        </span>
                                    </div>
                                    <p className="line-clamp-2 text-pretty text-xs text-secondary sm:text-sm">
                                        {project.tagline}
                                    </p>
                                    <div className="mt-auto flex items-center justify-between gap-3 pt-1.5">
                                        <TechIconList
                                            technologies={project.technologies}
                                        />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </Container>
        </main>
    );
}
