import Container from '@/components/common/Container';
import PageDescription from '@/components/common/PageDescription';
import BlogListClient from '@/components/blog/BlogListClient';
import JsonLd from '@/components/seo/json-ld';
import { normalizeTags } from '@/lib/blog-utils';
import { getAllBlogs } from '@/lib/server/content-index';
import { pageMetadata } from '@/lib/seo';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION = 'thoughts worth sharing';

export const metadata = pageMetadata({
    path: '/blog',
    title: 'Blog',
    description: DESCRIPTION,
});

export default function BlogPage() {
    const posts = getAllBlogs()
        .filter((blog) => blog.title)
        .map((blog) => ({
            ...blog,
            slug: blog.slug ?? blog.id ?? '',
            tags: normalizeTags(blog.tags),
        }));

    return (
        <main>
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/blog',
                    name: 'Blog',
                    description: DESCRIPTION,
                    items: posts.map((blog) => ({
                        name: blog.title,
                        path: `/blog/${blog.slug}`,
                    })),
                })}
            />
            <Container>
                <section className="space-y-4 pt-8">
                    <div className="animate-in-up pb-8">
                        <h1 className="text-2xl font-bold">Blog</h1>
                        <PageDescription primary="thoughts">
                            worth sharing
                        </PageDescription>
                    </div>
                    <BlogListClient posts={posts} />
                </section>
            </Container>
        </main>
    );
}
