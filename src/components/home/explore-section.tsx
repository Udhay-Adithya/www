import Link from 'next/link';
import { ArrowRight, Camera, FileText, Rss } from 'lucide-react';
import SectionHeading from '@/components/common/section-heading';
import { DATA } from '@/data/resume';

const ITEMS = [
    {
        name: 'POV',
        description: 'Photographs — the world the way I saw it.',
        href: '/pov',
        icon: Camera,
        external: false,
    },
    {
        name: 'Resume',
        description: 'Download the latest resume PDF.',
        href: DATA.resumeUrl,
        icon: FileText,
        external: true,
    },
    {
        name: 'RSS Feed',
        description: 'Posts delivered as RSS.',
        href: '/rss.xml',
        icon: Rss,
        external: false,
    },
];

export default function ExploreSection() {
    return (
        <section>
            <SectionHeading subHeading="More" heading="Explore" />
            <div className="mt-8 flex flex-col gap-4">
                {ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            {...(item.external
                                ? {
                                      target: '_blank',
                                      rel: 'noopener noreferrer',
                                  }
                                : {})}
                            className="group"
                        >
                            <div className="flex flex-row items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-2 transition-colors hover:bg-muted/40">
                                <div className="flex items-center justify-center rounded-md bg-muted p-2">
                                    <Icon className="size-4" />
                                </div>
                                <div className="flex w-full flex-col">
                                    <h3 className="text-base font-semibold">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                                <ArrowRight className="hidden size-4 transition-all duration-300 group-hover:block" />
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
