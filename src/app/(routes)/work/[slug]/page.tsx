import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getAllWork } from '@/lib/server/content-index';
import { getWorkBySlug } from '@/lib/server/work-mdx';
import { workPageJsonLd } from '@/lib/structured-data';

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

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
            `${work.role} at ${work.company} — work experience of Udhay Adithya.`,
        image: work.image,
    });
}

export default async function WorkPage({ params }: Props) {
    const { slug } = await params;
    const work = await getWorkBySlug(slug);

    if (!work) {
        notFound();
    }

    let dateRange = '';
    try {
        if (work.frontmatter.startDate) {
            const startDate = new Date(work.frontmatter.startDate);
            const startFormatted = !isNaN(startDate.getTime())
                ? format(startDate, 'MMM yyyy')
                : work.frontmatter.startDate;
            const endDate = work.frontmatter.endDate
                ? new Date(work.frontmatter.endDate)
                : null;
            const endFormatted =
                endDate && !isNaN(endDate.getTime())
                    ? format(endDate, 'MMM yyyy')
                    : work.frontmatter.endDate || 'Present';
            dateRange = `${startFormatted} — ${endFormatted}`;
        }
    } catch {
        dateRange = `${work.frontmatter.startDate || ''} — ${work.frontmatter.endDate || 'Present'}`;
    }

    const description =
        work.frontmatter.description ??
        `${work.frontmatter.role} at ${work.frontmatter.company} — work experience of Udhay Adithya.`;
    const meta = [dateRange, work.frontmatter.location]
        .filter(Boolean)
        .join(' · ');

    return (
        <main className="flex-1 py-10 sm:py-14">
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
            <Container size="default" className="max-w-3xl">
                <PageHeader
                    backHref="/work"
                    backLabel="Back to Work"
                    meta={meta}
                    title={work.frontmatter.company}
                    subtitle={work.frontmatter.role}
                />

                <article className="blog-content">
                    {work.frontmatter.image && (
                        <div className="mb-10 flex justify-center">
                            <Image
                                src={work.frontmatter.image}
                                alt={work.frontmatter.company}
                                width={48}
                                height={48}
                                className="object-contain"
                                priority
                            />
                        </div>
                    )}

                    {work.frontmatter.description && (
                        <p>{work.frontmatter.description}</p>
                    )}
                    {work.content}

                    {work.frontmatter.skills &&
                        work.frontmatter.skills.length > 0 && (
                            <footer className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
                                {work.frontmatter.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </footer>
                        )}
                </article>
            </Container>
        </main>
    );
}

export function generateStaticParams() {
    return getAllWork().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
