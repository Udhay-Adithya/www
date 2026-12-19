import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { TechIcon } from '../technologies/TechIcon';
import type { ProjectCardData } from '@/types';

interface ProjectCardProps {
    project: ProjectCardData;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link
            className="group/card bg-card shadow-(--shadow-raised) hover:shadow-(--shadow-raised-hover) flex h-full flex-col rounded-xl p-1.5 no-underline transition-shadow duration-150 ease-out"
            href={`/projects/${project.slug}`}
        >
            {project.image && (
                <div className="bg-muted relative overflow-hidden rounded-[calc(var(--radius-xl)-0.375rem)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline-1 after:-outline-offset-1 after:outline-black/10 dark:after:outline-white/10">
                    <Image
                        src={project.image}
                        alt={project.title}
                        width={2000}
                        height={592}
                        sizes="(min-width: 640px) 640px, 100vw"
                        className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
                    />
                </div>
            )}
            <div
                className={`flex flex-1 flex-col gap-1.5 px-1.5 pt-2.5 pb-1 ${
                    project.image ? '' : 'pt-3 pb-2'
                }`}
            >
                <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-primary text-base leading-tight font-semibold text-balance">
                        {project.title}
                    </h3>
                    <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                        {project.year}
                    </span>
                </div>
                <p className="text-secondary line-clamp-3 text-xs text-pretty sm:text-sm">
                    {project.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                    <ul aria-label="Technologies" className="flex flex-wrap items-center gap-2.5">
                        {project.technologies.map((technology) => (
                            <li key={technology} className="size-4 [&_svg]:size-4">
                                <span className="sr-only">{technology}</span>
                                <TechIcon name={technology} />
                            </li>
                        ))}
                    </ul>
                    <ArrowUpRight className="text-muted-foreground size-4 shrink-0 opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover/card:translate-x-0.5 group-hover/card:opacity-100" />
                </div>
            </div>
        </Link>
    );
}
