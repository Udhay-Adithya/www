import BlogListing from '@/components/blog/blog-listing';
import type { BlogPostListItem } from '@/components/blog/blog-post-list';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getAllBlogs } from '@/lib/server/content-index';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Thoughts, tutorials and insights on engineering, Flutter, Dart and programming by Udhay Adithya.';

export const metadata = pageMetadata({
    path: '/blog',
    title: 'Blog',
    description: DESCRIPTION,
});

export default function BlogsListPage() {
    const blogs = getAllBlogs().filter((blog) => blog.title);
    const posts: BlogPostListItem[] = blogs.map((blog) => ({
        slug: blog.slug!,
        title: blog.title,
        description: blog.description,
        date: blog.date,
        tags: blog.tags,
    }));

    return (
        <main className="flex-1 pb-16">
            <JsonLd
                data={collectionPageJsonLd({
                    path: '/blog',
                    name: 'Blog',
                    description: DESCRIPTION,
                    items: posts.map((post) => ({
                        name: post.title,
                        path: `/blog/${post.slug}`,
                    })),
                })}
            />
            <Container size="narrow" className="pt-8">
                <section className="space-y-4">
                    <div className="pb-8">
                        <h1 className="text-2xl font-bold">Blog</h1>
                        <p className="text-xs text-secondary md:text-base">
                            Thoughts, tutorials, and insights on engineering and
                            programming.
                        </p>
                    </div>

                    <BlogListing posts={posts} />
                </section>
            </Container>
        </main>
    );
}
