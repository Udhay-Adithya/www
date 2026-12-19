import { getAllBlogs } from '@/lib/server/content-index';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export function GET() {
    const blogs = getAllBlogs().filter((blog) => blog.title);

    const items = blogs
        .map((blog) => {
            const url = absoluteUrl(`/blog/${blog.slug}`);
            const published = new Date(blog.date);
            const pubDate = Number.isNaN(published.getTime())
                ? ''
                : `<pubDate>${published.toUTCString()}</pubDate>`;
            const categories = (blog.tags ?? [])
                .map((tag) => `<category>${escapeXml(tag)}</category>`)
                .join('');

            return [
                '<item>',
                `<title>${escapeXml(blog.title)}</title>`,
                `<link>${url}</link>`,
                `<guid isPermaLink="true">${url}</guid>`,
                pubDate,
                blog.description
                    ? `<description>${escapeXml(blog.description)}</description>`
                    : '',
                categories,
                '</item>',
            ]
                .filter(Boolean)
                .join('');
        })
        .join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(SITE_NAME)} | Blog</title>
<link>${absoluteUrl('/blog')}</link>
<description>${escapeXml(SITE_DESCRIPTION)}</description>
<language>en</language>
<atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>
`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Content-Disposition': 'inline',
            'Cache-Control':
                'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
