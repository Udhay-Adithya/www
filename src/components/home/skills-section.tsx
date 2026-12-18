/* eslint-disable @next/next/no-img-element */
'use client';

import { DATA, type SkillItem } from '@/data/resume';
import { BlurFade } from '@/components/common/blur-fade';
import { TECH_ICONS } from '@/components/common/tech-badge';

function SkillIcon({ skill }: { skill: SkillItem }) {
    const icon = skill.icon ? TECH_ICONS[skill.icon] : undefined;
    if (icon?.src) {
        return (
            <img
                src={icon.src}
                alt=""
                width={16}
                height={16}
                loading="lazy"
                className={`size-4 overflow-hidden rounded object-contain ${
                    icon.invertInDark || skill.invertInDark ? 'dark:invert' : ''
                }`}
            />
        );
    }

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 text-muted-foreground"
            aria-hidden="true"
        >
            <path d="m12 2 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 17 9 5 9-5" />
        </svg>
    );
}

export function SkillsSection() {
    return (
        <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, idx) => (
                <BlurFade key={skill.name} delay={0.04 * 8 + idx * 0.03}>
                    <div className="flex h-8 w-fit items-center gap-2 rounded-xl border border-border bg-background px-4 ring-2 ring-border/20 transition-colors hover:bg-muted/60">
                        <SkillIcon skill={skill} />
                        <span className="text-sm font-medium text-foreground">
                            {skill.name}
                        </span>
                    </div>
                </BlurFade>
            ))}
        </div>
    );
}
