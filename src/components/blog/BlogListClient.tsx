'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useMemo, useState } from 'react';

import type { BlogMeta } from '@/types';
import { normalizeTags } from '@/lib/blog-utils';

import BlogListItem from './BlogListItem';

type PostItem = BlogMeta & { slug: string };

export default function BlogListClient({ posts }: { posts: PostItem[] }) {
    const [activeTag, setActiveTag] = useState<string | null>(null);
    const [showAll, setShowAll] = useState(false);

    const tags = useMemo(() => {
        const counts = new Map<string, number>();
        posts.forEach((post) => {
            normalizeTags(post.tags).forEach((tag) => {
                const key = tag.toLowerCase();
                counts.set(key, (counts.get(key) ?? 0) + 1);
            });
        });
        return Array.from(counts.entries())
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    }, [posts]);

    const visibleTags = showAll ? tags : tags.slice(0, 6);
    const hiddenCount = Math.max(0, tags.length - 6);

    const filtered = activeTag
        ? posts.filter((post) =>
              normalizeTags(post.tags).some(
                  (tag) => tag.toLowerCase() === activeTag,
              ),
          )
        : posts;

    return (
        <div className="flex flex-col gap-6">
            <div
                className="animate-in-up flex flex-wrap gap-2"
                style={{ animationDelay: '0.05s' }}
            >
                <button
                    type="button"
                    onClick={() => setActiveTag(null)}
                    className={`inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm font-normal whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                        activeTag === null
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                >
                    All
                    <span
                        className={`ml-1.5 inline-flex items-center justify-center rounded-full px-1.5 py-0 text-[10px] leading-none font-medium ${
                            activeTag === null
                                ? 'bg-primary-foreground/20 text-primary-foreground'
                                : 'bg-background text-muted-foreground'
                        }`}
                    >
                        {posts.length}
                    </span>
                </button>

                {visibleTags.map((tag) => {
                    const selected = activeTag === tag.name;
                    return (
                        <button
                            key={tag.name}
                            type="button"
                            onClick={() => setActiveTag(selected ? null : tag.name)}
                            className={`inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm font-normal whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                                selected
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                        >
                            <span className="capitalize">{tag.name}</span>
                            <span
                                className={`ml-1.5 inline-flex items-center justify-center rounded-full px-1.5 py-0 text-[10px] leading-none font-medium ${
                                    selected
                                        ? 'bg-primary-foreground/20 text-primary-foreground'
                                        : 'bg-background text-muted-foreground'
                                }`}
                            >
                                {tag.count}
                            </span>
                        </button>
                    );
                })}

                {hiddenCount > 0 && (
                    <button
                        type="button"
                        onClick={() => setShowAll((value) => !value)}
                        aria-expanded={showAll}
                        className="bg-muted text-muted-foreground hover:bg-muted/80 inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full px-2.5 text-sm font-normal whitespace-nowrap transition-colors"
                    >
                        {showAll ? (
                            <>
                                <ChevronUp className="size-3.5" /> Show less
                            </>
                        ) : (
                            <>
                                {hiddenCount} Show all
                                <ChevronDown className="size-3.5" />
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className="animate-in-up" style={{ animationDelay: '0.1s' }}>
                {filtered.length > 0 ? (
                    <div className="blog-list flex flex-col">
                        {filtered.map((post, index) => (
                            <BlogListItem key={post.slug} post={post} index={index} />
                        ))}
                    </div>
                ) : (
                    <p className="text-secondary py-8 text-sm">
                        No posts found for this tag.
                    </p>
                )}
            </div>
        </div>
    );
}
