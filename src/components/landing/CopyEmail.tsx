'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            // clipboard unavailable
        }
    };

    return (
        <span
            role="button"
            tabIndex={0}
            onClick={copy}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    copy();
                }
            }}
            className="group text-secondary inline-flex cursor-pointer items-center gap-1.5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            aria-label="Copy email"
        >
            <span className="group-hover:text-primary hidden md:block">{email}</span>
            <span className="group-hover:text-primary block md:hidden">Email</span>
            <span className="group-hover:text-primary relative inline-flex size-4 shrink-0 items-center justify-center">
                <Copy
                    className={`absolute size-4 transition-[opacity,transform] duration-200 ease-out ${
                        copied ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
                    }`}
                />
                <Check
                    className={`absolute size-4 transition-[opacity,transform] duration-200 ease-out ${
                        copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                    }`}
                />
            </span>
        </span>
    );
}
