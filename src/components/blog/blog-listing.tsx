'use client';

import { useMemo, useState } from 'react';
import BlogPostList, {
    type BlogPostListItem,
} from '@/components/blog/blog-post-list';

const INITIAL_TAG_COUNT = 6;

export default function BlogListing({ posts }: { posts: BlogPostListItem[] }) {
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [showAllTags, setShowAllTags] = useState(false);

    const tags = useMemo(() => {
        const counts = new Map<string, { label: string; count: number }>();
        for (const post of posts) {
            for (const tag of post.tags ?? []) {
                const key = tag.toLowerCase();
                const existing = counts.get(key);
                if (existing) {
                    existing.count += 1;
                } else {
                    counts.set(key, { label: tag, count: 1 });
                }
            }
        }
        return [...counts.entries()]
            .sort(
                (a, b) =>
                    b[1].count - a[1].count || a[0].localeCompare(b[0])
            )
            .map(([key, { label, count }]) => ({ tag: key, label, count }));
    }, [posts]);

    const visibleTags = showAllTags
        ? tags
        : tags.slice(0, INITIAL_TAG_COUNT);
    const hiddenCount = tags.length - INITIAL_TAG_COUNT;

    const filtered = selectedTag
        ? posts.filter((post) =>
              (post.tags ?? []).some(
                  (tag) => tag.toLowerCase() === selectedTag
              )
          )
        : posts;

    const pillClass = (active: boolean) =>
        `inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-2.5 text-sm font-normal transition-colors ${
            active
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
        }`;

    const countClass = (active: boolean) =>
        `ml-1.5 inline-flex items-center justify-center rounded-full px-1.5 py-0 text-[10px] font-medium leading-none ${
            active
                ? 'bg-primary-foreground/20 text-primary-foreground'
                : 'bg-background text-muted-foreground'
        }`;

    return (
        <div className="flex flex-col gap-6">
            {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => setSelectedTag(null)}
                        className={pillClass(selectedTag === null)}
                    >
                        All
                        <span className={countClass(selectedTag === null)}>
                            {posts.length}
                        </span>
                    </button>

                    {visibleTags.map(({ tag, label, count }) => {
                        const active = selectedTag === tag;
                        return (
                            <button
                                key={tag}
                                type="button"
                                onClick={() =>
                                    setSelectedTag(active ? null : tag)
                                }
                                className={pillClass(active)}
                            >
                                {label}
                                <span className={countClass(active)}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}

                    {hiddenCount > 0 && (
                        <button
                            type="button"
                            onClick={() => setShowAllTags((value) => !value)}
                            aria-expanded={showAllTags}
                            className="inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-muted px-2.5 text-sm font-normal text-muted-foreground transition-colors hover:bg-muted/80"
                        >
                            {showAllTags ? 'Show less' : `${hiddenCount} Show all`}
                        </button>
                    )}
                </div>
            )}

            <div>
                <BlogPostList posts={filtered} />
            </div>
        </div>
    );
}
