'use client';

import { ChevronDown } from 'lucide-react';
import React, { useState } from 'react';

import type { Experience } from '@/config/Experience';

import ExperienceDetails, {
    formatFullRange,
    formatShortRange,
} from './ExperienceDetails';

export default function ExperienceCollapsibleList({
    experiences,
}: {
    experiences: Experience[];
}) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="flex flex-col gap-4">
            {experiences.map((experience, index) => {
                const open = openIndex === index;
                return (
                    <div
                        key={experience.company}
                        className="animate-in-up-on-view"
                        style={{ animationDelay: `${(index + 1) * 0.05}s` }}
                    >
                        <div>
                            <div className="group/card flex flex-row flex-nowrap items-start justify-between gap-3">
                                <div className="flex min-w-0 flex-1 flex-col">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-lg font-bold blur-none">
                                            {experience.company}
                                        </h3>
                                        {experience.isCurrent && (
                                            <div className="flex items-center gap-1 rounded-md border border-green-300 bg-green-500/10 px-2 py-1 text-xs dark:border-green-600">
                                                <div className="size-2 animate-pulse rounded-full bg-green-500" />
                                                <span>Working</span>
                                            </div>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenIndex(open ? null : index)
                                            }
                                            aria-label={
                                                open ? 'Collapse details' : 'Expand details'
                                            }
                                            aria-expanded={open}
                                            className={`text-muted-foreground hover:text-foreground size-6 shrink-0 items-center justify-center rounded-[min(var(--radius-md),10px)] transition-opacity duration-150 hover:bg-muted focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                                                open
                                                    ? 'inline-flex opacity-100'
                                                    : 'inline-flex opacity-100 md:opacity-0 md:group-hover/card:opacity-100'
                                            }`}
                                        >
                                            <ChevronDown
                                                className={`size-4 transition-transform duration-200 ${
                                                    open ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </button>
                                    </div>
                                    <p className="text-secondary text-sm">
                                        {experience.position}
                                    </p>
                                </div>
                                <div className="text-secondary flex shrink-0 flex-col text-right text-sm min-w-[88px] md:min-w-[140px]">
                                    <p className="md:hidden">
                                        {formatShortRange(experience)}
                                    </p>
                                    <p className="hidden md:block">
                                        {formatFullRange(experience)}
                                    </p>
                                    <p className="md:hidden">
                                        {experience.locationShort ?? experience.location}
                                    </p>
                                    <p className="hidden md:block">{experience.location}</p>
                                </div>
                            </div>
                            {open && <ExperienceDetails experience={experience} />}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
