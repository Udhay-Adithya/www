import { ImageResponse } from 'next/og';
import { getAllBlogs } from '@/lib/server/content-index';

const size = { width: 1200, height: 630 };

const PALETTES = [
    ['#1e1b4b', '#312e81', '#0f172a'],
    ['#1f2937', '#374151', '#030712'],
    ['#3b0764', '#581c87', '#111827'],
    ['#0c4a6e', '#075985', '#020617'],
    ['#431407', '#7c2d12', '#111827'],
    ['#052e16', '#166534', '#020617'],
    ['#27272a', '#3f3f46', '#09090b'],
];

function hashString(value: string): number {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    return hash;
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const meta = getAllBlogs().find(
        (blog) => blog.slug === slug || blog.id === slug
    );

    const title = meta?.title ?? 'Udhay Adithya';
    const tag = meta?.tags?.[0] ?? 'Blog';
    const palette = PALETTES[hashString(meta?.slug ?? slug) % PALETTES.length];

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px',
                    color: '#fafafa',
                    backgroundImage: [
                        `radial-gradient(circle at 15% 15%, ${palette[1]} 0%, transparent 58%)`,
                        `radial-gradient(circle at 85% 85%, ${palette[2]} 0%, transparent 60%)`,
                        `linear-gradient(135deg, ${palette[0]} 0%, ${palette[2]} 100%)`,
                    ].join(', '),
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 22,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.65)',
                    }}
                >
                    <span>udhay-adithya.me</span>
                    <span>{tag}</span>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 1,
                        padding: '24px 0',
                        textAlign: 'center',
                        fontSize: title.length > 55 ? 58 : 72,
                        fontWeight: 600,
                        lineHeight: 1.12,
                        letterSpacing: '-0.03em',
                    }}
                >
                    {title}
                </div>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 24,
                        color: 'rgba(255,255,255,0.65)',
                    }}
                >
                    <span>Udhay Adithya</span>
                    <span>Flutter · Dart · Architecture</span>
                </div>
            </div>
        ),
        { ...size }
    );
}
