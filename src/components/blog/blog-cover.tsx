const PALETTES = [
    ['#1e1b4b', '#312e81', '#0f172a'],
    ['#1f2937', '#374151', '#030712'],
    ['#3b0764', '#581c87', '#111827'],
    ['#0c4a6e', '#075985', '#020617'],
    ['#431407', '#7c2d12', '#111827'],
    ['#052e16', '#166534', '#020617'],
    ['#27272a', '#3f3f46', '#09090b'],
] as const;

function hashString(value: string): number {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    return hash;
}

export default function BlogCover({
    title,
    slug,
    className = '',
    eyebrow,
}: {
    title: string;
    slug: string;
    className?: string;
    eyebrow?: string;
}) {
    const palette = PALETTES[hashString(slug) % PALETTES.length];

    return (
        <div
            className={`relative flex overflow-hidden bg-[#09090b] ${className}`}
            style={{
                backgroundImage: [
                    `radial-gradient(90% 120% at 15% 15%, ${palette[1]}99 0%, transparent 62%)`,
                    `radial-gradient(80% 100% at 88% 85%, ${palette[2]}cc 0%, transparent 65%)`,
                    `linear-gradient(135deg, ${palette[0]} 0%, ${palette[2]} 100%)`,
                ].join(', '),
            }}
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.18]"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                }}
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.45),transparent_55%)]"
            />

            {eyebrow && (
                <span className="absolute bottom-4 left-5 z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    {eyebrow}
                </span>
            )}

            <div className="relative z-10 flex h-full w-full items-center justify-center px-6 py-8 text-center sm:px-10">
                <p className="max-w-[88%] text-balance font-medium leading-tight tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] [font-size:clamp(1.05rem,3vw,2.25rem)]">
                    {title}
                </p>
            </div>
        </div>
    );
}
