import type { MetadataRoute } from 'next';
import {
    getAllBlogs,
    getAllProjects,
    getAllWork,
} from '@/lib/server/content-index';
import { absoluteUrl } from '@/lib/site';

function isoDate(value?: string): string | undefined {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export default function sitemap(): MetadataRoute.Sitemap {
    const blogs = getAllBlogs().filter((blog) => blog.title);
    const work = getAllWork();
    const projects = getAllProjects();

    // The blog index changes whenever a post is added or updated.
    const latestBlogDate = blogs
        .map((blog) => isoDate(blog.updatedDate ?? blog.date))
        .filter((date): date is string => Boolean(date))
        .sort()
        .at(-1);

    return [
        { url: absoluteUrl('/') },
        {
            url: absoluteUrl('/blog'),
            ...(latestBlogDate ? { lastModified: latestBlogDate } : {}),
        },
        ...blogs.map((blog) => ({
            url: absoluteUrl(`/blog/${blog.slug}`),
            ...(isoDate(blog.updatedDate ?? blog.date)
                ? { lastModified: isoDate(blog.updatedDate ?? blog.date) }
                : {}),
        })),
        { url: absoluteUrl('/work') },
        ...work.map((entry) => ({ url: absoluteUrl(`/work/${entry.slug}`) })),
        { url: absoluteUrl('/projects') },
        ...projects.map((project) => ({
            url: absoluteUrl(`/projects/${project.slug}`),
        })),
        { url: absoluteUrl('/pov') },
    ];
}
