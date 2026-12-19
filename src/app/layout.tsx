import type { Metadata } from 'next';

import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { FlickeringGrid } from '@/components/common/FlickeringGrid';
import { ThemeProvider } from '@/components/common/ThemeProviders';
import JsonLd from '@/components/seo/json-ld';
import { normalizeTags } from '@/lib/blog-utils';
import { getAllBlogs } from '@/lib/server/content-index';
import { siteGraphJsonLd } from '@/lib/structured-data';
import {
    absoluteUrl,
    AUTHOR,
    DEFAULT_OG_IMAGE,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_TITLE,
    SITE_URL,
} from '@/lib/site';

import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: {
        default: SITE_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: [
        'Udhay Adithya',
        'Flutter developer',
        'mobile app developer',
        'mobile apps',
        'designer',
        'Google Summer of Code 2025',
        'API Dash',
        'Flutter',
        'Dart',
        'Kotlin',
        'Android',
        'Jetpack Compose',
    ],
    category: 'technology',
    authors: [{ name: AUTHOR.name, url: SITE_URL }],
    creator: AUTHOR.name,
    publisher: AUTHOR.name,
    manifest: '/manifest.webmanifest',
    alternates: {
        types: {
            'application/rss+xml': [
                { url: '/rss.xml', title: `${SITE_NAME} blog RSS feed` },
            ],
        },
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        siteName: SITE_NAME,
        locale: 'en_US',
        images: [
            {
                url: absoluteUrl(DEFAULT_OG_IMAGE.url),
                width: DEFAULT_OG_IMAGE.width,
                height: DEFAULT_OG_IMAGE.height,
                alt: DEFAULT_OG_IMAGE.alt,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [absoluteUrl(DEFAULT_OG_IMAGE.url)],
        creator: '@UdhayFtw',
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: 'any' },
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        shortcut: '/favicon.ico',
        apple: '/apple-touch-icon.png',
        other: [
            {
                rel: 'android-chrome-192x192',
                url: '/android-chrome-192x192.png',
                sizes: '192x192',
            },
            {
                rel: 'android-chrome-512x512',
                url: '/android-chrome-512x512.png',
                sizes: '512x512',
            },
        ],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const searchPosts = getAllBlogs()
        .filter((blog) => blog.title)
        .map((blog) => ({
            slug: blog.slug ?? blog.id ?? '',
            title: blog.title,
            description: blog.description,
            tags: normalizeTags(blog.tags),
            date: blog.date,
        }));

    return (
        <html lang="en" suppressHydrationWarning>
            <body className="relative flex min-h-dvh flex-col antialiased">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    enableSystem={false}
                    disableTransitionOnChange
                >
                    <JsonLd data={siteGraphJsonLd()} />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[200px] overflow-hidden"
                    >
                        <FlickeringGrid
                            className="h-full w-full"
                            squareSize={3}
                            gridGap={3}
                            maxOpacity={0.45}
                            interactive
                            style={{
                                maskImage: 'linear-gradient(to bottom, black, transparent)',
                                WebkitMaskImage:
                                    'linear-gradient(to bottom, black, transparent)',
                            }}
                        />
                    </div>
                    <div className="relative z-10 flex min-h-dvh flex-col">
                        <Header posts={searchPosts} />
                        <div className="flex-1">{children}</div>
                        <Footer />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
