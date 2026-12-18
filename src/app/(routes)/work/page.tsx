import Link from 'next/link';
import { format } from 'date-fns';
import Container from '@/components/layout/container';
import PageHeader from '@/components/common/page-header';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getAllWork } from '@/lib/server/content-index';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Work experience and roles held by Udhay Adithya, including Flutter development, open-source work and mobile app engineering.';

export const metadata = pageMetadata({
    path: '/work',
    title: 'Work',
    description: DESCRIPTION,
});

function formatRange(startDate?: string, endDate?: string): string {
    if (!startDate) return '';
    try {
        const start = new Date(startDate);
        const startFormatted = !isNaN(start.getTime())
            ? format(start, 'MMM yyyy')
            : startDate;
        const end = endDate ? new Date(endDate) : null;
        const endFormatted =
            end && !isNaN(end.getTime())
                ? format(end, 'MMM yyyy')
                : endDate || 'Present';
        return `${startFormatted} — ${endFormatted}`;
    } catch {
        return `${startDate} — ${endDate || 'Present'}`;
    }
}

export default function WorkListPage() {
    const workExperiences = getAllWork();

    return (
        <main className="flex-1 py-12 sm:py-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/work',
                    name: 'Work',
                    description: DESCRIPTION,
                    items: workExperiences.map((work) => ({
                        name: `${work.role} at ${work.company}`,
                        path: `/work/${work.slug}`,
                    })),
                })}
            />
            <Container size="default">
                <PageHeader
                    centered
                    title="Work"
                    subtitle="Roles, internships and open-source work."
                />

                <div className="flex flex-col border-t border-dashed border-border">
                    {workExperiences.map((work) => (
                        <Link
                            key={work.slug}
                            href={`/work/${work.slug}`}
                            className="group flex flex-col gap-2 border-b border-dashed border-border px-1 py-5 transition-colors hover:bg-muted/20"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h2 className="text-lg font-semibold text-foreground transition-colors group-hover:text-muted-foreground">
                                    {work.role} · {work.company}
                                </h2>
                                <span className="text-sm tabular-nums text-muted-foreground">
                                    {formatRange(work.startDate, work.endDate)}
                                </span>
                            </div>
                            {work.location && (
                                <p className="text-xs text-muted-foreground">
                                    {work.location}
                                </p>
                            )}
                            {work.description && (
                                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                                    {work.description}
                                </p>
                            )}
                        </Link>
                    ))}
                </div>
            </Container>
        </main>
    );
}
