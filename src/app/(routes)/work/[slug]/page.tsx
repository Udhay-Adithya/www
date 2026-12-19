import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import Link from 'next/link';

import JsonLd from '@/components/seo/json-ld';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getAllWork } from '@/lib/server/content-index';
import { getWorkBySlug } from '@/lib/server/work-mdx';
import { pageMetadata } from '@/lib/seo';
import { workPageJsonLd } from '@/lib/structured-data';

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

function formatRange(startDate?: string, endDate?: string) {
    if (!startDate) return '';
    const formatOne = (value: string) => {
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? value : format(parsed, 'MMM yyyy');
    };
    const start = formatOne(startDate);
    const end = endDate ? formatOne(endDate) : 'Present';
    return `${start} – ${end}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const work = getAllWork().find((entry) => entry.slug === slug);

    if (!work) {
        return {
            title: 'Role not found',
            robots: { index: false, follow: false },
        };
    }

    return pageMetadata({
        path: `/work/${slug}`,
        title: `${work.role} at ${work.company}`,
        description:
            work.description ??
            `${work.role} at ${work.company}, work experience of Udhay Adithya.`,
        image: work.image,
    });
}

export default async function WorkDetailPage({ params }: Props) {
    const { slug } = await params;
    const work = await getWorkBySlug(slug);

    if (!work) {
        notFound();
    }

    const dateRange = formatRange(
        work.frontmatter.startDate,
        work.frontmatter.endDate,
    );
    const description =
        work.frontmatter.description ??
        `${work.frontmatter.role} at ${work.frontmatter.company}, work experience of Udhay Adithya.`;

    return (
        <main>
            <JsonLd
                data={workPageJsonLd({
                    slug,
                    company: work.frontmatter.company,
                    role: work.frontmatter.role,
                    description,
                    location: work.frontmatter.location,
                    skills: work.frontmatter.skills,
                })}
            />
            <div className="container mx-auto max-w-2xl px-4 pt-14 pb-16">
                <Link
                    className="text-cs-ink inline-flex items-center gap-1.5 text-sm font-medium"
                    href="/work"
                >
                    <ArrowLeft className="size-4" />
                    Back to Work
                </Link>

                <header className="mt-8">
                    <h1 className="font-instrument text-cs-ink mb-5 text-[52px] leading-[1.05] font-normal tracking-[-0.01em] text-balance">
                        {work.frontmatter.company}
                    </h1>
                    <p className="text-cs-ink-2 mb-4 text-xl leading-[1.3] text-pretty">
                        {work.frontmatter.role}
                    </p>
                    <div className="text-cs-ink-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        {dateRange && (
                            <span className="flex items-center gap-1.5 tabular-nums">
                                <CalendarDays className="size-3.5" />
                                {dateRange}
                            </span>
                        )}
                        {work.frontmatter.location && (
                            <span className="flex items-center gap-1.5">
                                <MapPin className="size-3.5" />
                                {work.frontmatter.location}
                            </span>
                        )}
                    </div>
                    <hr className="border-cs-line mt-6 mb-8" />
                </header>

                <p className="text-cs-ink-2 mb-8 text-base leading-[1.75] text-pretty">
                    {description}
                </p>

                <div className="blog-prose">{work.content}</div>

                {work.frontmatter.skills && work.frontmatter.skills.length > 0 && (
                    <footer className="border-cs-line mt-10 flex flex-wrap items-center gap-2 border-t pt-6">
                        {work.frontmatter.skills.map((skill: string) => (
                            <Badge key={skill} variant="secondary">
                                {skill}
                            </Badge>
                        ))}
                    </footer>
                )}

                <div className="mt-12 flex justify-center">
                    <Button variant="outline" asChild>
                        <Link href="/work" className="inline-flex items-center gap-1.5">
                            View All Work
                            <ArrowUpRight className="size-3.5" />
                        </Link>
                    </Button>
                </div>
                <Separator className="mt-12" />
            </div>
        </main>
    );
}

export function generateStaticParams() {
    return getAllWork().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
