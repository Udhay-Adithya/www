import type { ProjectCardData } from '@/types';
import React from 'react';

import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
    projects: ProjectCardData[];
    className?: string;
}

export function ProjectList({ projects, className }: ProjectListProps) {
    if (projects.length === 0) {
        return (
            <div className="py-8 text-center">
                <p className="text-muted-foreground">No projects found.</p>
            </div>
        );
    }

    return (
        <div className={`grid gap-3 sm:grid-cols-2 ${className ?? ''}`}>
            {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
    );
}
