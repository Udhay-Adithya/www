import Link from 'next/link';
import { format } from 'date-fns';
import BlogCover from '@/components/blog/blog-cover';
import SectionHeading from '@/components/common/section-heading';

export type FeaturedBlog = {
    slug: string;
    title: string;
    description?: string;
    date: string;
    tags?: string[];
    image?: string;
};

function ArrowRightIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            fill="currentColor"
            className="size-4"
            aria-hidden="true"
        >
            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
    );
}

function CalendarIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            fill="currentColor"
            className="size-4"
            aria-hidden="true"
        >
            <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z" />
        </svg>
    );
}

export default function FeaturedBlogSection({
    posts,
}: {
    posts: FeaturedBlog[];
}) {
    return (
        <section>
            <SectionHeading subHeading="Featured" heading="Blogs" />
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {posts.map((post) => {
                    const date = new Date(post.date);
                    const formattedDate = Number.isNaN(date.getTime())
                        ? post.date
                        : format(date, 'MMMM d, yyyy');
                    return (
                        <article
                            key={post.slug}
                            className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-0 shadow-none transition-all"
                        >
                            <Link
                                href={`/blog/${post.slug}`}
                                aria-label={post.title}
                                className="relative block aspect-video overflow-hidden border-b border-border"
                            >
                                <BlogCover
                                    title={post.title}
                                    slug={post.slug}
                                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                                />
                            </Link>
                            <div className="flex flex-1 flex-col gap-3 p-5">
                                <Link href={`/blog/${post.slug}`}>
                                    <h3 className="line-clamp-2 text-xl font-semibold leading-tight transition-colors group-hover:text-muted-foreground">
                                        {post.title}
                                    </h3>
                                </Link>
                                {post.description && (
                                    <p className="line-clamp-3 text-sm text-secondary">
                                        {post.description}
                                    </p>
                                )}
                                <div className="mt-auto flex flex-col gap-3 pt-2">
                                    {post.tags && post.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                            {post.tags.slice(0, 3).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                            {post.tags.length > 3 && (
                                                <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                                                    +{post.tags.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    <div className="mt-2 flex items-center justify-between gap-2">
                                        <time
                                            className="flex items-center gap-2 text-sm text-secondary"
                                            dateTime={post.date}
                                        >
                                            <CalendarIcon />
                                            {formattedDate}
                                        </time>
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="flex items-center justify-end gap-2 text-sm text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                                        >
                                            Read More
                                            <ArrowRightIcon />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className="mt-8 flex justify-center">
                <Link
                    href="/blog"
                    className="btn-inner-shadow inline-flex h-9 items-center justify-center rounded-md border border-input bg-input/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-input/50"
                >
                    Show all blogs
                </Link>
            </div>
        </section>
    );
}
