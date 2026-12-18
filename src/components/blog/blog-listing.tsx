'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import BlogCover from '@/components/blog/blog-cover';

export type BlogCardPost = {
    slug: string;
    title: string;
    description?: string;
    date: string;
    tags?: string[];
    category?: string;
    image?: string;
};

function CalendarIcon() {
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
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M16 2v4" />
            <path d="M8 2v4" />
            <path d="M3 10h18" />
        </svg>
    );
}

function ArrowRightIcon() {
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
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}

function BlogCard({ post }: { post: BlogCardPost }) {
    const date = new Date(post.date);
    const formattedDate = Number.isNaN(date.getTime())
        ? post.date
        : format(date, 'MMMM d, yyyy');

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-none transition-all hover:border-border hover:shadow-md">
            <Link
                href={`/blog/${post.slug}`}
                aria-label={post.title}
                className="relative block aspect-video overflow-hidden border-b border-border"
            >
                {post.image ? (
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                ) : (
                    <BlogCover
                        title={post.title}
                        slug={post.slug}
                        eyebrow={post.category}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                )}
            </Link>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <Link href={`/blog/${post.slug}`}>
                    <h3 className="line-clamp-2 text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-muted-foreground">
                        {post.title}
                    </h3>
                </Link>
                {post.description && (
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.description}
                    </p>
                )}

                <div className="mt-auto flex flex-col gap-3 pt-2">
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {post.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
                                >
                                    {tag}
                                </span>
                            ))}
                            {post.tags.length > 3 && (
                                <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                                    +{post.tags.length - 3} more
                                </span>
                            )}
                        </div>
                    )}
                    <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                        <time
                            className="flex items-center gap-2"
                            dateTime={post.date}
                        >
                            <CalendarIcon />
                            {formattedDate}
                        </time>
                        <Link
                            href={`/blog/${post.slug}`}
                            className="flex items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                        >
                            Read More
                            <ArrowRightIcon />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function BlogListing({ posts }: { posts: BlogCardPost[] }) {
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    const tags = useMemo(() => {
        const counts = new Map<string, number>();
        for (const post of posts) {
            for (const tag of post.tags ?? []) {
                counts.set(tag, (counts.get(tag) ?? 0) + 1);
            }
        }
        return [...counts.entries()]
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .map(([tag, count]) => ({ tag, count }));
    }, [posts]);

    const filtered = selectedTag
        ? posts.filter((post) =>
              (post.tags ?? []).some(
                  (tag) => tag.toLowerCase() === selectedTag.toLowerCase()
              )
          )
        : posts;

    return (
        <div className="space-y-8">
            {tags.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Popular Tags</h2>
                        {selectedTag && (
                            <button
                                type="button"
                                onClick={() => setSelectedTag(null)}
                                className="text-sm text-muted-foreground underline hover:text-foreground"
                            >
                                Clear filter
                            </button>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {tags.map(({ tag, count }) => {
                            const isSelected = selectedTag === tag;
                            return (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() =>
                                        setSelectedTag(isSelected ? null : tag)
                                    }
                                    className={`rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                                        isSelected
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                                >
                                    {tag} ({count})
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold">
                        {selectedTag
                            ? `Posts tagged "${selectedTag}"`
                            : 'Latest Posts'}
                        {filtered.length > 0 && (
                            <span className="ml-2 text-sm font-normal text-muted-foreground">
                                ({filtered.length}{' '}
                                {filtered.length === 1 ? 'post' : 'posts'})
                            </span>
                        )}
                    </h2>
                </div>

                {filtered.length === 0 ? (
                    <div className="flex min-h-[240px] flex-col items-center justify-center gap-2 text-center">
                        <h3 className="text-xl font-semibold">
                            No blog posts found
                        </h3>
                        <p className="text-muted-foreground">
                            Try another tag or check back later.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {filtered.map((post) => (
                            <BlogCard key={post.slug} post={post} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
