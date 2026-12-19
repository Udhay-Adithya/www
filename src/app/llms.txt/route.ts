import {
    getAllBlogs,
    getAllProjects,
    getAllWork,
} from '@/lib/server/content-index';
import {
    absoluteUrl,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    SOCIAL_LINKS,
} from '@/lib/site';

export const dynamic = 'force-static';

function oneLine(value: string): string {
    return value.replace(/\s+/g, ' ').trim();
}

function markdownLabel(value: string): string {
    return oneLine(value).replace(/([\[\]])/g, '\\$1');
}

export function GET() {
    const blogs = getAllBlogs().filter((blog) => blog.title);
    const work = getAllWork();
    const projects = getAllProjects();

    const blogLines = blogs
        .map((blog) => {
            const note = blog.description ? `: ${oneLine(blog.description)}` : '';
            return `- [${markdownLabel(blog.title)}](${absoluteUrl(`/blog/${blog.slug}`)})${note}`;
        })
        .join('\n');

    const workLines = work
        .map((entry) => {
            const note = entry.description ? `: ${oneLine(entry.description)}` : '';
            return `- [${markdownLabel(`${entry.role} at ${entry.company}`)}](${absoluteUrl(`/work/${entry.slug}`)})${note}`;
        })
        .join('\n');

    const projectLines = projects
        .map((project) => {
            const note = project.description
                ? `: ${oneLine(project.description)}`
                : '';
            return `- [${markdownLabel(project.title)}](${absoluteUrl(`/projects/${project.slug}`)})${note}`;
        })
        .join('\n');

    const elsewhereLines = SOCIAL_LINKS.map(
        (link) => `- [${markdownLabel(link.label)}](${link.href})`,
    ).join('\n');

    const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Base URL: ${SITE_URL}/

${SITE_NAME} is a Flutter developer and designer who builds mobile apps. This site collects his writing, work experience, projects and photography.

## Pages

- [Home](${absoluteUrl('/')}): Profile and links.
- [Blog](${absoluteUrl('/blog')}): thoughts worth sharing. Articles on Flutter, Dart, architecture, design and open source.
- [Work](${absoluteUrl('/work')}): the path to the person i want to be. Work experience and roles.
- [Projects](${absoluteUrl('/projects')}): building solutions that matter. Projects and open-source work.
- [Pov](${absoluteUrl('/pov')}): The world the way I saw it. Photography.

## Blog

${blogLines}

## Work

${workLines}

## Projects

${projectLines}

## Elsewhere

${elsewhereLines}
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Content-Disposition': 'inline',
            'Cache-Control':
                'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
