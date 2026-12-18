import Container from '@/components/layout/container';
import { BlurFade } from '@/components/common/blur-fade';
import { TechPillList } from '@/components/common/tech-icon-list';
import JsonLd from '@/components/seo/json-ld';
import { DATA } from '@/data/resume';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Work experience and roles held by Udhay Adithya, including Flutter development, open-source work and mobile app engineering.';

export const metadata = pageMetadata({
    path: '/work',
    title: 'Work',
    description: DESCRIPTION,
});

export default function WorkListPage() {
    return (
        <main className="flex-1 pb-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/work',
                    name: 'Work',
                    description: DESCRIPTION,
                    items: DATA.work.map((work) => ({
                        name: `${work.title} at ${work.company}`,
                        path: '/work',
                    })),
                })}
            />
            <Container size="narrow" className="pt-8">
                <section className="space-y-4">
                    <div className="pb-8">
                        <h1 className="text-2xl font-bold">Work Experience</h1>
                        <p className="text-xs text-secondary md:text-base">
                            My work experiences across different companies and
                            roles.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {DATA.work.map((work, index) => (
                            <BlurFade
                                key={work.company}
                                delay={index * 0.05}
                            >
                                <article>
                                    <div className="flex flex-row flex-nowrap items-start justify-between gap-3">
                                        <div className="flex min-w-0 flex-1 flex-col">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-lg font-bold">
                                                    {work.company}
                                                </h3>
                                                {work.badges.length > 0 && (
                                                    <div className="flex items-center gap-1 rounded-md border border-border bg-muted/50 px-2 py-1 text-xs">
                                                        <span>{work.badges[0]}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-sm text-secondary">
                                                {work.title}
                                            </p>
                                        </div>
                                        <div className="flex min-w-[88px] shrink-0 flex-col text-right text-sm text-secondary md:min-w-[140px]">
                                            <p>
                                                {work.start} – {work.end}
                                            </p>
                                            <p>{work.location}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 space-y-4 border-t border-border pt-4">
                                        {work.technologies &&
                                            work.technologies.length > 0 && (
                                                <div>
                                                    <h4 className="mb-2 text-sm font-semibold">
                                                        Technologies &amp; Tools
                                                    </h4>
                                                    <TechPillList
                                                        technologies={
                                                            work.technologies
                                                        }
                                                    />
                                                </div>
                                            )}

                                        <div>
                                            <h4 className="mb-2 text-sm font-semibold">
                                                What I&apos;ve done
                                            </h4>
                                            <ul className="flex flex-col gap-1 text-sm text-secondary">
                                                {(
                                                    work.highlights ?? [
                                                        work.description,
                                                    ]
                                                ).map((line, idx) => (
                                                    <li key={idx}>
                                                        • {line}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </article>
                            </BlurFade>
                        ))}
                    </div>
                </section>
            </Container>
        </main>
    );
}
