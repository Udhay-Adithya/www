'use client';

import { ArrowRight, CalendarDays } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { createPortal } from 'react-dom';

import { blogCoverSrc, formatDate, normalizeTags } from '@/lib/blog-utils';
import type { BlogMeta } from '@/types';

type PreviewPosition = { left: number; top: number };

function previewPosition(clientX: number, clientY: number): PreviewPosition {
    const width = 300;
    const height = 160;
    const padding = 16;
    let left = clientX + 60;
    let top = clientY + 88;

    if (left + width > window.innerWidth - padding) {
        left = clientX - width - 60;
    }
    if (top + height > window.innerHeight - padding) {
        top = clientY - height - 24;
    }

    return {
        left: Math.max(padding, left),
        top: Math.max(padding, top),
    };
}

export default function BlogListItem({
    post,
    showTags = true,
    index = 0,
}: {
    post: BlogMeta;
    showTags?: boolean;
    index?: number;
}) {
    const slug = post.slug ?? post.id ?? '';
    const tags = normalizeTags(post.tags);
    const date = formatDate(post.date);
    const cover = blogCoverSrc(slug, post.image);
    const [preview, setPreview] = useState<PreviewPosition | null>(null);

    const showPreview = (event: React.MouseEvent) => {
        if (typeof window === 'undefined') return;
        if (!window.matchMedia('(hover: hover)').matches) return;
        setPreview(previewPosition(event.clientX, event.clientY));
    };

    return (
        <div
            className="blog-list-item"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <article
                className="group relative isolate py-4"
                onMouseEnter={showPreview}
                onMouseMove={showPreview}
                onMouseLeave={() => setPreview(null)}
            >
                <Link
                    className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    href={`/blog/${slug}`}
                >
                    <div className="min-w-0 flex-1 space-y-1">
                        <h3 className="group-hover:text-primary z-10 text-lg leading-tight font-semibold transition-colors">
                            {post.title}
                        </h3>
                        {post.description && (
                            <p className="text-secondary line-clamp-2 text-sm">
                                {post.description}
                            </p>
                        )}
                        {showTags && tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {tags.slice(0, 5).map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-muted text-muted-foreground inline-flex items-center rounded-md px-2 py-0.5 text-xs"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                        <time
                            className="text-muted-foreground hidden items-center gap-1.5 text-xs sm:flex"
                            dateTime={post.date}
                        >
                            <CalendarDays className="size-3.5" />
                            {date}
                        </time>
                    </div>
                    <div className="flex flex-row items-center justify-between gap-4 sm:contents">
                        <time
                            className="text-muted-foreground flex items-center gap-1.5 text-xs sm:hidden"
                            dateTime={post.date}
                        >
                            <CalendarDays className="size-3.5" />
                            {date}
                        </time>
                        <span className="text-secondary group-hover:text-primary inline-flex shrink-0 items-center gap-1.5 text-sm transition-colors">
                            Read more <ArrowRight className="size-4" />
                        </span>
                    </div>
                </Link>
            </article>

            {preview &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        aria-hidden
                        className="border-border bg-background pointer-events-none fixed z-[60] overflow-hidden rounded-2xl border shadow-2xl"
                        style={{
                            left: preview.left,
                            top: preview.top,
                            width: 300,
                            height: 160,
                        }}
                    >
                        <Image
                            src={cover}
                            alt=""
                            fill
                            sizes="300px"
                            className="object-cover"
                        />
                    </div>,
                    document.body,
                )}
        </div>
    );
}
