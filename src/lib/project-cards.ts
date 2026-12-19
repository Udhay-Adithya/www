import { getAllProjects } from './server/content-index';
import type { ProjectCardData } from '@/types';

function projectYear(startDate?: string) {
    if (!startDate) return '';
    const parsed = new Date(startDate);
    if (!Number.isNaN(parsed.getTime())) return String(parsed.getFullYear());
    const match = /\b(20\d{2})\b/.exec(startDate);
    return match ? match[1] : startDate;
}

export function getProjectCards(): ProjectCardData[] {
    return getAllProjects().map((project) => ({
        slug: project.slug,
        title: project.title ?? project.slug,
        description: project.description ?? '',
        image: project.image,
        technologies: project.technologies ?? [],
        github: project.github,
        live: project.live,
        isWorking: project.status !== 'completed',
        year: projectYear(project.startDate),
    }));
}

export function getProjectCardBySlug(slug: string): ProjectCardData | null {
    return getProjectCards().find((project) => project.slug === slug) ?? null;
}
