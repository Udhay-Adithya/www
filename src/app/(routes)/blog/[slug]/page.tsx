import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { format } from 'date-fns';
import BlogCover from '@/components/blog/blog-cover';
import BlogPostList from '@/components/blog/blog-post-list';
import ShareButton from '@/components/blog/share-button';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { getAllBlogs } from '@/lib/server/content-index';
import { getBlogBySlug } from '@/lib/server/mdx';
import { articleAuthors, pageMetadata, toIsoDate } from '@/lib/seo';
import { blogPostingJsonLd } from '@/lib/structured-data';

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

function formatDate(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : format(date, 'MMMM d, yyyy');
}

export async function generateStaticParams() {
    return getAllBlogs()
        .filter((blog) => Boolean(blog.slug))
        .map((blog) => ({ slug: blog.slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const blog = getAllBlogs().find(
        (entry) => entry.slug === slug || entry.id === slug
    );

    if (!blog || !blog.slug) {
        return {
            title: 'Post not found',
            robots: { index: false, follow: false },
        };
    }

    return pageMetadata({
        path: `/blog/${blog.slug}`,
        title: blog.title,
        description:
            blog.description ??
            `Read ${blog.title} by Udhay Adithya — notes on Flutter, Dart and software development.`,
        image: blog.image ?? `/blog/${blog.slug}/cover`,
        type: 'article',
        publishedTime: toIsoDate(blog.date),
        modifiedTime: toIsoDate(blog.updatedDate ?? blog.date),
        tags: blog.tags,
        authors: articleAuthors,
    });
}

function CalendarIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            fill="currentColor"
            className="size-5"
            aria-hidden="true"
        >
            <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z" />
        </svg>
    );
}

function BackIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
        >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
        </svg>
    );
}

export default async function BlogPage({ params }: Props) {
    const { slug } = await params;
    const meta = getAllBlogs().find(
        (entry) => entry.slug === slug || entry.id === slug
    );

    if (!meta || !meta.slug) {
        notFound();
    }

    // Old short-id links permanently move to the readable title slug.
    if (meta.slug !== slug) {
        permanentRedirect(`/blog/${meta.slug}`);
    }

    const blog = await getBlogBySlug(meta.slug);

    if (!blog) {
        notFound();
    }

    const formattedDate = formatDate(blog.frontmatter.date);
    const wordsPerMinute = 200;
    const contentText = (blog.rawContent || '').replace(
        /<\/?[a-zA-Z][^>]*>/g,
        ''
    );
    const wordCount = contentText ? contentText.split(/\s+/).length : 0;
    const readingTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
    const publishedIso =
        toIsoDate(blog.frontmatter.date) ?? blog.frontmatter.date;
    const modifiedIso =
        toIsoDate(blog.frontmatter.updatedDate ?? blog.frontmatter.date) ??
        publishedIso;
    const description =
        blog.frontmatter.description ??
        `Read ${blog.frontmatter.title} by Udhay Adithya — notes on Flutter, Dart and software development.`;
    const coverImage = blog.frontmatter.image ?? `/blog/${meta.slug}/cover`;

    const related = getAllBlogs()
        .filter((entry) => entry.slug !== meta.slug && entry.title)
        .map((entry) => ({
            entry,
            shared: (entry.tags ?? []).filter((tag) =>
                (blog.frontmatter.tags ?? []).includes(tag)
            ).length,
        }))
        .filter((item) => item.shared > 0)
        .sort((a, b) => b.shared - a.shared)
        .slice(0, 3)
        .map((item) => item.entry);

    return (
        <main className="flex-1 pb-16">
            <JsonLd
                data={blogPostingJsonLd({
                    slug: meta.slug,
                    title: blog.frontmatter.title,
                    description,
                    datePublished: publishedIso,
                    dateModified: modifiedIso,
                    image: coverImage,
                    keywords: blog.frontmatter.tags,
                    category: blog.frontmatter.category,
                    wordCount,
                    readingTime,
                })}
            />

            <Container size="narrow" className="py-16">
                <div className="space-y-12">
                    <div>
                        <Link
                            href="/blog"
                            className="group inline-flex h-8 items-center gap-2 rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <BackIcon />
                            <span>Back to Blog</span>
                        </Link>
                    </div>

                    <div className="space-y-12">
                        <div className="mx-auto max-w-5xl">
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
                                {blog.frontmatter.image ? (
                                    <Image
                                        src={blog.frontmatter.image}
                                        alt={blog.frontmatter.title}
                                        fill
                                        sizes="(min-width: 672px) 640px, 100vw"
                                        priority
                                        className="object-cover"
                                    />
                                ) : (
                                    <BlogCover
                                        title={blog.frontmatter.title}
                                        slug={meta.slug}
                                        className="h-full w-full"
                                    />
                                )}
                            </div>
                        </div>

                        <article className="mx-auto max-w-4xl">
                            <header className="mb-8 space-y-4">
                                <div className="space-y-4">
                                    <h1 className="font-serif text-4xl font-bold leading-tight lg:text-5xl">
                                        {blog.frontmatter.title}
                                    </h1>
                                    <p className="text-xl text-muted-foreground">
                                        {description}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <CalendarIcon />
                                            <time dateTime={blog.frontmatter.date}>
                                                {formattedDate}
                                            </time>
                                        </div>
                                        <ShareButton
                                            title={blog.frontmatter.title}
                                            path={`/blog/${meta.slug}`}
                                        />
                                    </div>
                                </div>
                                <div className="border-t border-border" />
                            </header>

                            <div className="blog-content" id="blog-content">
                                {blog.content}
                            </div>
                        </article>
                    </div>

                    {related.length > 0 && (
                        <div className="mx-auto max-w-4xl space-y-6">
                            <div className="border-t border-border" />
                            <h2 className="text-2xl font-semibold">
                                Related Posts
                            </h2>
                            <BlogPostList
                                posts={related.map((post) => ({
                                    slug: post.slug!,
                                    title: post.title,
                                    description: post.description,
                                    date: post.date,
                                    tags: post.tags,
                                }))}
                            />
                        </div>
                    )}

                    <div className="text-center">
                        <div className="mb-8 border-t border-border" />
                        <Link
                            href="/blog"
                            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            View All Blogs
                        </Link>
                    </div>
                </div>
            </Container>
        </main>
    );
}
