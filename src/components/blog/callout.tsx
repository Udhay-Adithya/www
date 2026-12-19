import type { ReactNode } from 'react';

type CalloutProps = {
    /** Shown above the body in a small label; omit for an unlabelled aside */
    label?: string;
    children: ReactNode;
};

/**
 * An aside inside a post.
 *
 * Registered in mdxComponents, so a post writes <Callout> directly with no
 * import. next-mdx-remote resolves capitalised tags from that map.
 */
export default function Callout({ label, children }: CalloutProps) {
    return (
        <aside className="my-8 border-l-2 border-border pl-5">
            {label && (
                <p className="mb-1 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                    {label}
                </p>
            )}
            <div className="[&>*:last-child]:mb-0">{children}</div>
        </aside>
    );
}
