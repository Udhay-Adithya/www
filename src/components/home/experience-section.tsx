import Link from 'next/link';
import SectionHeading from '@/components/common/section-heading';
import SkillBadge from '@/components/common/skill-badge';
import { DATA, type WorkItem } from '@/data/resume';

function CompanyTile({ monogram }: { monogram: string }) {
    return (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-border bg-card text-xs font-bold text-foreground">
            {monogram}
        </span>
    );
}

function ExperienceCard({ work }: { work: WorkItem }) {
    const lines = work.highlights ?? [work.description];
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 md:flex-row md:justify-between">
                <div className="flex items-center gap-4">
                    <CompanyTile
                        monogram={
                            work.logoMonogram ??
                            work.company.slice(0, 2).toUpperCase()
                        }
                    />
                    <div className="flex flex-col">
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
                        <p className="text-sm text-secondary">{work.title}</p>
                    </div>
                </div>
                <div className="flex flex-col text-sm text-secondary md:text-right">
                    <p>
                        {work.start} – {work.end}
                    </p>
                    <p>{work.location}</p>
                </div>
            </div>

            {work.technologies && work.technologies.length > 0 && (
                <div>
                    <h4 className="mb-2 mt-4 text-sm font-semibold">
                        Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {work.technologies.map((tech) => (
                            <SkillBadge key={tech} name={tech} />
                        ))}
                    </div>
                </div>
            )}

            <div className="flex flex-col text-sm text-secondary">
                {lines.map((line, index) => (
                    <p key={index}>• {line}</p>
                ))}
            </div>
        </div>
    );
}

export default function ExperienceSection() {
    return (
        <section>
            <SectionHeading subHeading="Featured" heading="Experience" />
            <div className="mt-4 flex flex-col gap-8">
                {DATA.work.slice(0, 2).map((work) => (
                    <ExperienceCard key={work.company} work={work} />
                ))}
            </div>
            <div className="mt-8 flex justify-center">
                <Link
                    href="/work"
                    className="btn-inner-shadow inline-flex h-9 items-center justify-center rounded-md border border-input bg-input/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-input/50"
                >
                    Show all work experiences
                </Link>
            </div>
        </section>
    );
}
