import BlogListing, {
    type BlogCardPost,
} from '@/components/blog/blog-listing';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/seo';
import { getAllBlogs } from '@/lib/server/content-index';
import { collectionPageJsonLd } from '@/lib/structured-data';

const DESCRIPTION =
    'Notes on Flutter, Dart, app architecture, testing, caching and open source by Udhay Adithya.';

export const metadata = pageMetadata({
    path: '/blog',
    title: 'Blog',
    description: DESCRIPTION,
});

export default function BlogsListPage() {
    const blogs = getAllBlogs().filter((blog) => blog.title);
    const posts: BlogCardPost[] = blogs.map((blog) => ({
        slug: blog.slug!,
        title: blog.title,
        description: blog.description,
        date: blog.date,
        tags: blog.tags,
        category: blog.category,
        image: blog.image,
    }));

    return (
        <main className="flex-1 py-12 sm:py-16">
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
            <Container size="default" className="space-y-8">
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                        Blogs
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Thoughts, tutorials and notes on Flutter, Dart,
                        architecture and open source.
                    </p>
                </div>

                <div className="border-t border-border" />

                <BlogListing posts={posts} />
            </Container>
        </main>
    );
}
