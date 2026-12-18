import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { format } from 'date-fns';
import BlogCover from '@/components/blog/blog-cover';
import TableOfContents from '@/components/blog/table-of-contents';
import Container from '@/components/layout/container';
import JsonLd from '@/components/seo/json-ld';
import { extractHeadings } from '@/lib/server/headings';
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
    const formattedUpdatedDate = blog.frontmatter.updatedDate
        ? formatDate(blog.frontmatter.updatedDate)
        : null;

    const wordsPerMinute = 200;
    const contentText = (blog.rawContent || '').replace(
        /<\/?[a-zA-Z][^>]*>/g,
        ''
    );
    const wordCount = contentText ? contentText.split(/\s+/).length : 0;
    const readingTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
    const headings = extractHeadings(blog.rawContent ?? '');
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
        .slice(0, 2)
        .map((item) => item.entry);

    return (
        <main className="flex-1 py-10 sm:py-14">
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

            <Container size="wide" className="max-w-4xl">
                <div className="mb-8">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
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
                        Back to Blog
                    </Link>
                </div>

                <article className="mx-auto max-w-4xl">
                    <header className="mb-8 space-y-6">
                        <div className="relative aspect-video overflow-hidden rounded-lg border border-border">
                            {blog.frontmatter.image ? (
                                <Image
                                    src={blog.frontmatter.image}
                                    alt={blog.frontmatter.title}
                                    fill
                                    sizes="(min-width: 896px) 896px, 100vw"
                                    priority
                                    className="object-cover"
                                />
                            ) : (
                                <BlogCover
                                    title={blog.frontmatter.title}
                                    slug={meta.slug}
                                    eyebrow={blog.frontmatter.category}
                                    className="h-full w-full"
                                />
                            )}
                        </div>

                        <div className="space-y-4">
                            {blog.frontmatter.tags &&
                                blog.frontmatter.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {blog.frontmatter.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-md border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                            <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
                                {blog.frontmatter.title}
                            </h1>

                            <p className="text-xl text-muted-foreground">
                                {description}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                                <span className="inline-flex items-center gap-2">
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
                                        <rect
                                            width="18"
                                            height="18"
                                            x="3"
                                            y="4"
                                            rx="2"
                                        />
                                        <path d="M16 2v4" />
                                        <path d="M8 2v4" />
                                        <path d="M3 10h18" />
                                    </svg>
                                    <time dateTime={blog.frontmatter.date}>
                                        {formattedDate}
                                    </time>
                                </span>
                                {formattedUpdatedDate && (
                                    <span>· Updated {formattedUpdatedDate}</span>
                                )}
                                <span>· {readingTime} min read</span>
                                <span>· by Udhay Adithya</span>
                            </div>
                        </div>

                        <div className="border-t border-border" />
                    </header>

                    <TableOfContents headings={headings} />

                    <div className="blog-content" id="blog-content">
                        {blog.content}
                    </div>

                    {blog.frontmatter.tags &&
                        blog.frontmatter.tags.length > 0 && (
                            <footer className="mt-16 flex flex-wrap gap-2">
                                {blog.frontmatter.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </footer>
                        )}

                    {related.length > 0 && (
                        <section className="mt-16 space-y-6">
                            <div className="border-t border-border" />
                            <h2 className="text-2xl font-semibold">
                                Related Posts
                            </h2>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {related.map((post) => (
                                    <Link
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        className="group flex flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/40"
                                    >
                                        <span className="text-base font-semibold leading-snug text-foreground">
                                            {post.title}
                                        </span>
                                        {post.description && (
                                            <span className="line-clamp-2 text-sm text-muted-foreground">
                                                {post.description}
                                            </span>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="mt-16 text-center">
                        <div className="mb-8 border-t border-border" />
                        <Link
                            href="/blog"
                            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            View All Blogs
                        </Link>
                    </div>
                </article>
            </Container>
        </main>
    );
}
