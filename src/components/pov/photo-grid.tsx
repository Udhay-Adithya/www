'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Photo } from '@/lib/server/pov';

type PhotoGridProps = {
    photos: Photo[];
};

const GRID_SIZES = '(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw';

export default function PhotoGrid({ photos }: PhotoGridProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const open = openIndex === null ? null : photos[openIndex];

    const close = useCallback(() => setOpenIndex(null), []);
    const step = useCallback(
        (delta: number) =>
            setOpenIndex((value) =>
                value === null ? value : (value + delta + photos.length) % photos.length,
            ),
        [photos.length],
    );

    useEffect(() => {
        if (openIndex === null) return;

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close();
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'ArrowLeft') step(-1);
        };

        document.addEventListener('keydown', onKey);
        const { overflow } = document.body.style;
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
        };
    }, [openIndex, close, step]);

    if (photos.length === 0) {
        return <p className="text-muted-foreground text-center">nothing here yet.</p>;
    }

    return (
        <>
            <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
                {photos.map((photo, index) => (
                    <button
                        key={photo.src}
                        type="button"
                        onClick={() => setOpenIndex(index)}
                        aria-label={photo.caption ?? `view photo ${index + 1}`}
                        className="group block w-full break-inside-avoid overflow-hidden border bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <Image
                            src={photo.src}
                            alt={photo.caption ?? ''}
                            width={photo.width}
                            height={photo.height}
                            sizes={GRID_SIZES}
                            placeholder="blur"
                            blurDataURL={photo.blurDataURL}
                            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                    </button>
                ))}
            </div>

            {open && openIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={open.caption ?? 'photo'}
                    onClick={close}
                    className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background/95 p-4 backdrop-blur-sm"
                >
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            close();
                        }}
                        aria-label="close"
                        className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full border bg-background/80 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <X className="size-4" />
                    </button>

                    {photos.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    step(-1);
                                }}
                                aria-label="previous photo"
                                className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background/80 text-muted-foreground transition-colors hover:text-foreground md:left-6"
                            >
                                <ArrowLeft className="size-4" />
                            </button>
                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    step(1);
                                }}
                                aria-label="next photo"
                                className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background/80 text-muted-foreground transition-colors hover:text-foreground md:right-6"
                            >
                                <ArrowRight className="size-4" />
                            </button>
                        </>
                    )}

                    <Image
                        src={open.src}
                        alt={open.caption ?? ''}
                        width={open.width}
                        height={open.height}
                        sizes="100vw"
                        placeholder="blur"
                        blurDataURL={open.blurDataURL}
                        className="max-h-[85vh] w-auto max-w-full object-contain shadow-2xl"
                        priority
                    />

                    <div className="mt-4 text-center">
                        {open.caption && (
                            <p className="text-sm text-muted-foreground">{open.caption}</p>
                        )}
                        <p className="mt-1 text-xs text-muted-foreground/70">
                            {openIndex + 1} / {photos.length}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
