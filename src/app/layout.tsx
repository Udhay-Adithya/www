import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import localFont from 'next/font/local';
import './globals.css';
import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import { FlickeringGrid } from '@/components/common/flickering-grid';
import JsonLd from '@/components/seo/json-ld';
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

const hanken = localFont({
    src: [
        {
            path: './fonts/hanken/HankenGrotesk-Variable.ttf',
            weight: '100 900',
            style: 'normal',
        },
        {
            path: './fonts/hanken/HankenGrotesk-Italic-Variable.ttf',
            weight: '100 900',
            style: 'italic',
        },
    ],
    variable: '--font-hanken',
    display: 'swap',
});

const instrument = localFont({
    src: [
        {
            path: './fonts/instrument/InstrumentSerif-Regular.ttf',
            weight: '400',
            style: 'normal',
        },
        {
            path: './fonts/instrument/InstrumentSerif-Italic.ttf',
            weight: '400',
            style: 'italic',
        },
    ],
    variable: '--font-instrument',
    display: 'swap',
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#000000',
    colorScheme: 'dark',
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: {
        default: SITE_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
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
    return (
        <html
            lang="en"
            className={`dark ${GeistSans.variable} ${GeistMono.variable} ${hanken.variable} ${instrument.variable}`}
            style={{ colorScheme: 'dark' }}
            suppressHydrationWarning
        >
            <body className="relative flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
                <JsonLd data={siteGraphJsonLd()} />

                <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[200px] overflow-hidden">
                    <FlickeringGrid
                        className="h-full w-full"
                        squareSize={3}
                        gridGap={3}
                        maxOpacity={0.45}
                        style={{
                            maskImage:
                                'linear-gradient(to bottom, black, transparent)',
                            WebkitMaskImage:
                                'linear-gradient(to bottom, black, transparent)',
                        }}
                    />
                </div>

                <Navbar />
                <div className="relative z-10 flex flex-1 flex-col">
                    {children}
                </div>
                <Footer />
            </body>
        </html>
    );
}
