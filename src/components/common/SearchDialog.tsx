'use client';

import { ChevronsUpDown, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

export type SearchPost = {
    slug: string;
    title: string;
    description?: string;
    tags: string[];
    date: string;
};

export default function SearchDialog({
    open,
    onClose,
    posts,
}: {
    open: boolean;
    onClose: () => void;
    posts: SearchPost[];
}) {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const results = useMemo(() => {
        const trimmed = query.trim().toLowerCase();
        if (!trimmed) return [];
        return posts
            .map((post) => {
                const haystack = [post.title, post.description ?? '', ...post.tags]
                    .join(' ')
                    .toLowerCase();
                const titleMatch = post.title.toLowerCase().includes(trimmed);
                const tagMatch = post.tags.some((tag) =>
                    tag.toLowerCase().includes(trimmed),
                );
                const descMatch = (post.description ?? '').toLowerCase().includes(trimmed);
                if (!titleMatch && !tagMatch && !descMatch && !haystack.includes(trimmed)) {
                    return null;
                }
                return { post, score: titleMatch ? 3 : tagMatch ? 2 : 1 };
            })
            .filter((item): item is { post: SearchPost; score: number } => item !== null)
            .sort((a, b) => b.score - a.score)
            .slice(0, 9)
            .map((item) => item.post);
    }, [posts, query]);

    useEffect(() => {
        if (!open) return;
        setQuery('');
        setSelected(0);
        const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
        return () => window.clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                setSelected((value) =>
                    results.length ? (value + 1) % results.length : 0,
                );
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setSelected((value) =>
                    results.length ? (value - 1 + results.length) % results.length : 0,
                );
            } else if (event.key === 'Enter') {
                const target = results[selected];
                if (target) {
                    event.preventDefault();
                    onClose();
                    router.push(`/blog/${target.slug}`);
                }
            }
        };
        document.addEventListener('keydown', onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose, results, selected, router]);

    useEffect(() => {
        setSelected(0);
    }, [query]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Search Blog"
                className="fixed top-[20vh] left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 gap-0 overflow-hidden rounded-md bg-background p-0 text-sm shadow-lg ring-1 ring-foreground/10 duration-100 sm:max-w-screen-sm"
            >
                <div className="flex items-center gap-2 px-3 py-3">
                    <Search className="size-5 shrink-0 text-muted-foreground" />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search blog posts"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                        className="w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-7 shrink-0 items-center justify-center rounded-md border border-border bg-background px-2 font-mono text-[0.65rem] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        ESC
                    </button>
                </div>

                <div className="max-h-[min(28rem,60vh)] overflow-y-auto p-1">
                    {results.length > 0 ? (
                        results.map((post, index) => (
                            <button
                                key={post.slug}
                                type="button"
                                onMouseEnter={() => setSelected(index)}
                                onClick={() => {
                                    onClose();
                                    router.push(`/blog/${post.slug}`);
                                }}
                                className={`relative flex w-full cursor-pointer flex-col items-stretch gap-0.5 overflow-hidden rounded-lg px-2.5 py-2 text-left text-sm outline-none select-none ${
                                    index === selected
                                        ? 'bg-accent text-accent-foreground'
                                        : ''
                                }`}
                            >
                                <div className="inline-flex min-w-0 items-center text-xs text-muted-foreground">
                                    <span className="truncate">Blog</span>
                                </div>
                                <div className="min-w-0 font-medium text-foreground">
                                    {post.title}
                                </div>
                                {post.description && (
                                    <p className="line-clamp-1 text-xs text-muted-foreground">
                                        {post.description}
                                    </p>
                                )}
                            </button>
                        ))
                    ) : query.trim() ? (
                        <p className="px-2.5 py-6 text-center text-sm text-muted-foreground">
                            No results found.
                        </p>
                    ) : null}
                </div>

                <div className="border-t border-border/60 px-3 py-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-xs">
                        <span className="text-muted-foreground">Filter</span>
                        <span className="font-medium text-foreground">All</span>
                        <ChevronsUpDown className="size-3.5 text-muted-foreground" />
                    </span>
                </div>
            </div>
        </div>
    );
}
