import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import type { Experience } from '@/config/Experience';

import TechChip from './TechChip';

function renderBold(text: string) {
    return text.split(/(\*.*?\*)/g).map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
                <strong key={index} className="font-semibold text-foreground">
                    {part.slice(1, -1)}
                </strong>
            );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
    });
}

export default function ExperienceDetails({
    experience,
    showDetailsLink = false,
}: {
    experience: Experience;
    showDetailsLink?: boolean;
}) {
    return (
        <div className="mt-4 space-y-4 border-t border-border pt-4">
            <div>
                <h4 className="mb-2 text-sm font-semibold">Technologies &amp; Tools</h4>
                <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                        <TechChip key={technology.name} name={technology.name} />
                    ))}
                </div>
            </div>
            <div>
                <h4 className="mb-2 text-sm font-semibold">What I&apos;ve done</h4>
                <ul className="text-secondary flex flex-col gap-1 text-sm">
                    {experience.description.map((item, index) => (
                        <li key={index} className="flex gap-2">
                            • <span>{renderBold(item)}</span>
                        </li>
                    ))}
                </ul>
            </div>
            {showDetailsLink && experience.slug && (
                <div className="pt-1">
                    <Link
                        href={`/work/${experience.slug}`}
                        className="text-secondary hover:text-primary inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline"
                    >
                        Read the full write-up <ArrowUpRight className="size-3.5" />
                    </Link>
                </div>
            )}
        </div>
    );
}

export function formatFullRange(experience: Experience) {
    const end = experience.isCurrent ? 'Present' : (experience.endDate ?? 'Present');
    return `${experience.startDate} – ${end}`;
}

function shortMonth(value: string) {
    const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(value);
    if (!match) return value;
    return `${match[1].slice(0, 3)} ${match[2].slice(2)}`;
}

export function formatShortRange(experience: Experience) {
    const end = experience.isCurrent
        ? 'Present'
        : shortMonth(experience.endDate ?? 'Present');
    return `${shortMonth(experience.startDate)} – ${end}`;
}
