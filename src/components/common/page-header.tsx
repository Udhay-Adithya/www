import Link from 'next/link';

type PageHeaderProps = {
    backHref?: string;
    backLabel?: string;
    meta?: string;
    title: string;
    subtitle?: string;
    centered?: boolean;
};

export default function PageHeader({
    backHref,
    backLabel,
    meta,
    title,
    subtitle,
    centered = false,
}: PageHeaderProps) {
    return (
        <header
            className={`mb-10 space-y-4 ${centered ? 'text-center' : ''}`}
        >
            {backHref && backLabel && (
                <div className={centered ? '' : 'mb-2'}>
                    <Link
                        href={backHref}
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-4"
                            aria-hidden="true"
                        >
                            <path d="m12 19-7-7 7-7" />
                            <path d="M19 12H5" />
                        </svg>
                        {backLabel}
                    </Link>
                </div>
            )}

            {meta && (
                <p className="text-sm text-muted-foreground">{meta}</p>
            )}

            <h1
                className={`font-bold leading-tight tracking-tight ${
                    centered
                        ? 'text-4xl lg:text-5xl'
                        : 'text-3xl sm:text-4xl'
                }`}
            >
                {title}
            </h1>

            {subtitle && (
                <p
                    className={`text-lg leading-relaxed text-muted-foreground ${
                        centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
                    }`}
                >
                    {subtitle}
                </p>
            )}

            <div className="border-t border-border" />
        </header>
    );
}
