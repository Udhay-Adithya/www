import type { Experience } from '@/config/Experience';
import React from 'react';

import ExperienceDetails, {
    formatFullRange,
    formatShortRange,
} from './ExperienceDetails';

export default function ExperienceFullList({
    experiences,
}: {
    experiences: Experience[];
}) {
    return (
        <div className="flex flex-col gap-6">
            {experiences.map((experience, index) => (
                <div
                    key={experience.company}
                    className="animate-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                >
                    <div>
                        <div className="flex flex-row flex-nowrap items-start justify-between gap-3">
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
                                </div>
                                <p className="text-secondary text-sm">
                                    {experience.position}
                                </p>
                            </div>
                            <div className="text-secondary flex shrink-0 flex-col text-right text-sm min-w-[88px] md:min-w-[140px]">
                                <p className="md:hidden">{formatShortRange(experience)}</p>
                                <p className="hidden md:block">
                                    {formatFullRange(experience)}
                                </p>
                                <p className="md:hidden">
                                    {experience.locationShort ?? experience.location}
                                </p>
                                <p className="hidden md:block">{experience.location}</p>
                            </div>
                        </div>
                        <ExperienceDetails experience={experience} showDetailsLink />
                    </div>
                </div>
            ))}
        </div>
    );
}
