import type { Metadata } from 'next';
import {
    absoluteUrl,
    AUTHOR,
    DEFAULT_OG_IMAGE,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_TITLE,
} from './site';

type PageSeoInput = {
    /** Site-relative path without a trailing slash (except '/'). */
    path: string;
    title: string;
    description?: string;
    /** Optional cover image path or absolute URL. Falls back to /og.png. */
    image?: string;
    /** Skip the "| Udhay Adithya" suffix and use the title as-is. */
    absoluteTitle?: boolean;
    type?: 'website' | 'article';
    publishedTime?: string;
    modifiedTime?: string;
    tags?: string[];
    authors?: string[];
    noindex?: boolean;
};

/** Convert a frontmatter date into an ISO string, ignoring invalid values. */
export function toIsoDate(value?: string): string | undefined {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function ogImage(image?: string) {
    if (image) {
        return [{ url: absoluteUrl(image), alt: SITE_TITLE }];
    }
    return [
        {
            url: absoluteUrl(DEFAULT_OG_IMAGE.url),
            width: DEFAULT_OG_IMAGE.width,
            height: DEFAULT_OG_IMAGE.height,
            alt: DEFAULT_OG_IMAGE.alt,
        },
    ];
}

export function pageMetadata({
    path,
    title,
    description = SITE_DESCRIPTION,
    image,
    absoluteTitle = false,
    type = 'website',
    publishedTime,
    modifiedTime,
    tags,
    authors,
    noindex = false,
}: PageSeoInput): Metadata {
    const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
    const images = ogImage(image);

    const openGraph: NonNullable<Metadata['openGraph']> =
        type === 'article'
            ? {
                  type: 'article',
                  title: fullTitle,
                  description,
                  url: absoluteUrl(path),
                  siteName: SITE_NAME,
                  locale: 'en_US',
                  images,
                  ...(publishedTime ? { publishedTime } : {}),
                  ...(modifiedTime ? { modifiedTime } : {}),
                  ...(tags?.length ? { tags } : {}),
                  ...(authors?.length ? { authors } : {}),
              }
            : {
                  type: 'website',
                  title: fullTitle,
                  description,
                  url: absoluteUrl(path),
                  siteName: SITE_NAME,
                  locale: 'en_US',
                  images,
              };

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: {
            canonical: path,
            types: {
                'application/rss+xml': [
                    { url: '/rss.xml', title: `${SITE_NAME} blog RSS feed` },
                ],
            },
        },
        robots: {
            index: !noindex,
            follow: true,
            googleBot: {
                index: !noindex,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        openGraph,
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images: images.map((item) => item.url),
            creator: '@UdhayFtw',
        },
    };
}

export const articleAuthors = [AUTHOR.sameAs[0]];
