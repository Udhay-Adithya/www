import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import Link from 'next/link';

import BlogListItem from '@/components/blog/BlogListItem';
import JsonLd from '@/components/seo/json-ld';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { blogCoverSrc, normalizeTags } from '@/lib/blog-utils';
import { getAllBlogs } from '@/lib/server/content-index';
import { getBlogBySlug } from '@/lib/server/mdx';
import { articleAuthors, pageMetadata, toIsoDate } from '@/lib/seo';
import { blogPostingJsonLd } from '@/lib/structured-data';

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const blog = getAllBlogs().find((entry) => entry.slug === slug);

    if (!blog) {
        return {
            title: 'Post not found',
            robots: { index: false, follow: false },
        };
    }

    return pageMetadata({
        path: `/blog/${slug}`,
        title: blog.title,
        description:
            blog.description ??
            `Read ${blog.title} by Udhay Adithya: notes on Flutter, Dart and software development.`,
        image: blogCoverSrc(slug, blog.image),
        type: 'article',
        publishedTime: toIsoDate(blog.date),
        modifiedTime: toIsoDate(blog.updatedDate ?? blog.date),
        tags: blog.tags,
        authors: articleAuthors,
    });
}

export default async function BlogDetailPage({ params }: Props) {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
        notFound();
    }

    let formattedDate = blog.frontmatter.date;
    try {
        const dateObject = new Date(blog.frontmatter.date);
        if (!Number.isNaN(dateObject.getTime())) {
            formattedDate = format(dateObject, 'MMMM d, yyyy');
        }
    } catch {
        // Keep the raw date if it cannot be parsed
    }

    let formattedUpdatedDate: string | null = null;
    if (blog.frontmatter.updatedDate) {
        try {
            const updatedObject = new Date(blog.frontmatter.updatedDate);
            if (!Number.isNaN(updatedObject.getTime())) {
                formattedUpdatedDate = format(updatedObject, 'MMMM d, yyyy');
            }
        } catch {
            // Ignore unparseable updated date
        }
    }

    const wordsPerMinute = 200;
    const contentText = (blog.rawContent || '').replace(/<\/?[a-zA-Z][^>]*>/g, '');
    const wordCount = contentText ? contentText.split(/\s+/).length : 0;
    const readingTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute));

    const tags = normalizeTags(blog.frontmatter.tags);
    const publishedIso = toIsoDate(blog.frontmatter.date) ?? blog.frontmatter.date;
    const modifiedIso =
        toIsoDate(blog.frontmatter.updatedDate ?? blog.frontmatter.date) ?? publishedIso;
    const description =
        blog.frontmatter.description ??
        `Read ${blog.frontmatter.title} by Udhay Adithya: notes on Flutter, Dart and software development.`;
    const cover = blogCoverSrc(slug, blog.frontmatter.image);

    const relatedPosts = getAllBlogs()
        .filter((post) => post.title && post.slug !== slug)
        .map((post) => {
            const shared = normalizeTags(post.tags).filter((tag) =>
                tags.some((current) => current.toLowerCase() === tag.toLowerCase()),
            ).length;
            return { post, shared };
        })
        .filter((item) => item.shared > 0)
        .sort((a, b) => b.shared - a.shared)
        .slice(0, 3)
        .map((item) => ({
            ...item.post,
            slug: item.post.slug ?? item.post.id ?? '',
        }));

    return (
        <main>
            <JsonLd
                data={blogPostingJsonLd({
                    slug,
                    title: blog.frontmatter.title,
                    description,
                    datePublished: publishedIso,
                    dateModified: modifiedIso,
                    image: cover,
                    keywords: tags,
                    category: blog.frontmatter.category,
                    wordCount,
                    readingTime,
                })}
            />
            <div className="container mx-auto max-w-2xl px-4 py-16">
                <div className="space-y-12">
                    <div>
                        <Link
                            href="/blog"
                            className="group text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-colors"
                        >
                            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                            <span>Back to Blog</span>
                        </Link>
                    </div>

                    <div className="space-y-12">
                        <div className="mx-auto max-w-5xl">
                            <Image
                                src={cover}
                                alt={blog.frontmatter.title}
                                width={1200}
                                height={630}
                                priority
                                className="border-border w-full rounded-xl border object-cover"
                            />
                        </div>

                        <article className="mx-auto max-w-4xl">
                            <header className="mb-8 space-y-4">
                                <div className="space-y-4">
                                    <h1 className="font-instrument text-4xl leading-tight font-bold lg:text-5xl">
                                        {blog.frontmatter.title}
                                    </h1>
                                    {blog.frontmatter.description && (
                                        <p className="text-muted-foreground text-xl">
                                            {blog.frontmatter.description}
                                        </p>
                                    )}
                                    <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
                                        <CalendarDays className="size-4" />
                                        <time dateTime={blog.frontmatter.date}>
                                            {formattedDate}
                                        </time>
                                        {formattedUpdatedDate && (
                                            <span>· Updated {formattedUpdatedDate}</span>
                                        )}
                                        <span>· {readingTime} min read</span>
                                    </div>
                                </div>
                                <Separator />
                            </header>

                            <div className="blog-prose max-w-none">
                                {blog.content}
                            </div>
                        </article>
                    </div>

                    {relatedPosts.length > 0 && (
                        <div className="space-y-6">
                            <Separator />
                            <h2 className="text-2xl font-semibold">Related Posts</h2>
                            <div className="blog-list blog-list--static flex flex-col">
                                {relatedPosts.map((post, index) => (
                                    <BlogListItem
                                        key={post.slug}
                                        post={post}
                                        showTags={false}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="text-center">
                        <Separator className="mb-8" />
                        <Button asChild size="lg">
                            <Link href="/blog" className="inline-flex items-center gap-1.5">
                                View All Blogs
                                <ArrowUpRight className="size-3.5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    );
}

export function generateStaticParams() {
    return getAllBlogs().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
