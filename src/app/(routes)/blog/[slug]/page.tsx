// src/app/(routes)/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { getBlogBySlug } from '@/lib/server/mdx';
import { getAllBlogs } from '@/lib/server/content-index';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import CoverImage from '@/components/common/cover-image';
import TableOfContents from '@/components/blog/table-of-contents';
import ArticleHeader from '@/components/common/article-header';
import JsonLd from '@/components/seo/json-ld';
import { extractHeadings } from '@/lib/server/headings';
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
            `Read ${blog.title} by Udhay Adithya — notes on Flutter, Dart and software development.`,
        image: blog.image,
        type: 'article',
        publishedTime: toIsoDate(blog.date),
        modifiedTime: toIsoDate(blog.updatedDate ?? blog.date),
        tags: blog.tags,
        authors: articleAuthors,
    });
}

export default async function BlogPage({ params }: Props) {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
        notFound();
    }

    let formattedDate = blog.frontmatter.date;
    try {
        const dateObject = new Date(blog.frontmatter.date);
        if (!isNaN(dateObject.getTime())) {
            formattedDate = format(dateObject, 'MMMM d, yyyy');
        }
    } catch (error) {
        console.error("Error formatting date:", error);
    }

    let formattedUpdatedDate: string | null = null;
    if (blog.frontmatter.updatedDate) {
        try {
            const updatedObject = new Date(blog.frontmatter.updatedDate);
            if (!isNaN(updatedObject.getTime())) {
                formattedUpdatedDate = format(updatedObject, 'MMMM d, yyyy');
            }
        } catch (error) {
            console.error("Error formatting updated date:", error);
        }
    }

    // Calculate reading time (rough estimate).
    // Only strip things that actually open like a tag: a bare < in code, as in
    // `if (value.length < 8)`, would otherwise swallow everything up to the
    // next > anywhere later in the post.
    const wordsPerMinute = 200;
    const contentText = (blog.rawContent || '').replace(/<\/?[a-zA-Z][^>]*>/g, '');
    const wordCount = contentText ? contentText.split(/\s+/).length : 0;
    const readingTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute));

    const title = blog.frontmatter.title.toLowerCase();
    const headings = extractHeadings(blog.rawContent ?? '');
    const publishedIso = toIsoDate(blog.frontmatter.date) ?? blog.frontmatter.date;
    const modifiedIso =
        toIsoDate(blog.frontmatter.updatedDate ?? blog.frontmatter.date) ?? publishedIso;
    const description =
        blog.frontmatter.description ??
        `Read ${blog.frontmatter.title} by Udhay Adithya — notes on Flutter, Dart and software development.`;

    return (
        <main className="flex-1 container-wide py-16">
            <JsonLd
                data={blogPostingJsonLd({
                    slug,
                    title: blog.frontmatter.title,
                    description,
                    datePublished: publishedIso,
                    dateModified: modifiedIso,
                    image: blog.frontmatter.image,
                    keywords: blog.frontmatter.tags,
                    category: blog.frontmatter.category,
                    wordCount,
                    readingTime,
                })}
            />
            <ArticleHeader
                backHref="/blog"
                backLabel="blogs"
                meta={
                    formattedUpdatedDate
                        ? `${formattedDate} · updated ${formattedUpdatedDate}`
                        : formattedDate
                }
                title={title}
                subtitle={`${readingTime} min read · by udhay adithya`}
            />

            <article className="article-column mt-24">
                {blog.frontmatter.image && (
                    <CoverImage src={blog.frontmatter.image} alt={blog.frontmatter.title} />
                )}

                <TableOfContents headings={headings} />

                <div className="blog-content" id="blog-content">
                    {blog.content}
                </div>

                {blog.frontmatter.tags && blog.frontmatter.tags.length > 0 && (
                    <footer className="mt-20 flex flex-wrap gap-2">
                        {blog.frontmatter.tags.map((tag: string) => (
                            <span
                                key={tag}
                                className="text-xs px-3 py-1.5 border border-border rounded-full text-muted-foreground"
                            >
                                {tag.toLowerCase()}
                            </span>
                        ))}
                    </footer>
                )}
            </article>
        </main>
    );
}

// Pre-generate all blog pages at build time for instant navigations
export function generateStaticParams() {
    return getAllBlogs().map(({ slug }) => ({ slug }));
}

// Treat unknown slugs as 404 and avoid per-request rendering
export const dynamicParams = false;
