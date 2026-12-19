import type { ReactNode } from 'react';

/**
 * Page tagline styled like the main site: the leading word sits in the
 * handwritten display face, with the rest in the regular body copy.
 */
export default function PageDescription({
    primary,
    children,
}: {
    primary: string;
    children: ReactNode;
}) {
    return (
        <p className="text-secondary text-xs md:text-base">
            <i>
                <span className="font-petemoss-text mr-1.5 text-2xl font-medium">
                    {primary}
                </span>
            </i>{" "}
            {children}
        </p>
    );
}
