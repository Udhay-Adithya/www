'use client';

import { useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Wraps the <figure> rehype-pretty-code emits around a code block and adds a
 * copy button.
 */
export default function CodeFigure({
    children,
    className,
    ...rest
}: ComponentPropsWithoutRef<'figure'>) {
    const figureRef = useRef<HTMLElement>(null);
    const [copied, setCopied] = useState(false);

    const isCodeBlock = 'data-rehype-pretty-code-figure' in rest;

    const copy = async () => {
        const code = figureRef.current?.querySelector('code')?.textContent;
        if (!code) return;

        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard is unavailable over plain http or without permission
        }
    };

    if (!isCodeBlock) {
        return (
            <figure className={className} {...rest}>
                {children}
            </figure>
        );
    }

    return (
        <figure
            ref={figureRef}
            className={`group relative ${className ?? ''}`}
            {...rest}
        >
            {children}
            <button
                type="button"
                onClick={copy}
                aria-label={copied ? 'copied' : 'copy code'}
                className="absolute top-3 right-3 rounded-md border border-white/15 bg-white/10 p-2 text-white/70 opacity-0 backdrop-blur transition-opacity hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
            >
                {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
        </figure>
    );
}
