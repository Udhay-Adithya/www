'use client';

import { useState } from 'react';

export default function ShareButton({
    title,
    path,
}: {
    title: string;
    path: string;
}) {
    const [label, setLabel] = useState('Share');

    const share = async () => {
        const url = `${window.location.origin}${path}`;
        try {
            if (navigator.share) {
                await navigator.share({ title, url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setLabel('Copied!');
            setTimeout(() => setLabel('Share'), 1800);
        } catch {
            // User dismissed the share sheet or clipboard was unavailable.
        }
    };

    return (
        <button
            type="button"
            onClick={share}
            className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
            {label}
        </button>
    );
}
