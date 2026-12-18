import Link from 'next/link';
import { format } from 'date-fns';

export type BlogPostListItem = {
    slug: string;
    title: string;
    description?: string;
    date: string;
    tags?: string[];
};

function CalendarIcon({ className = 'size-3.5' }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z" />
        </svg>
    );
}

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

function formatPostDate(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : format(date, 'MMMM d, yyyy');
}

export default function BlogPostList({ posts }: { posts: BlogPostListItem[] }) {
    if (posts.length === 0) {
        return (
            <div className="flex min-h-[240px] flex-col items-center justify-center gap-2 text-center">
                <h3 className="text-xl font-semibold">No blog posts found</h3>
                <p className="text-secondary">
                    Try another tag or check back later.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col">
            {posts.map((post) => {
                const tags = post.tags ?? [];
                const visibleTags = tags.slice(0, 2);
                const extraTags = tags.length - visibleTags.length;

                return (
                    <article
                        key={post.slug}
                        className="group relative isolate border-b border-border/50 py-4 last:border-b-0"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                        >
                            <div className="min-w-0 flex-1 space-y-1">
                                <h3 className="text-lg font-semibold leading-tight transition-colors group-hover:text-primary">
                                    {post.title}
                                </h3>
                                {post.description && (
                                    <p className="line-clamp-2 text-sm text-secondary">
                                        {post.description}
                                    </p>
                                )}
                                {tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5">
                                        {visibleTags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                        {extraTags > 0 && (
                                            <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                                +{extraTags} more
                                            </span>
                                        )}
                                    </div>
                                )}
                                <time
                                    className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex"
                                    dateTime={post.date}
                                >
                                    <CalendarIcon />
                                    {formatPostDate(post.date)}
                                </time>
                            </div>

                            <div className="flex flex-row items-center justify-between gap-4 sm:contents">
                                <time
                                    className="flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden"
                                    dateTime={post.date}
                                >
                                    <CalendarIcon />
                                    {formatPostDate(post.date)}
                                </time>
                                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-secondary transition-colors group-hover:text-primary">
                                    Read more
                                    <ArrowRightIcon />
                                </span>
                            </div>
                        </Link>
                    </article>
                );
            })}
        </div>
    );
}
