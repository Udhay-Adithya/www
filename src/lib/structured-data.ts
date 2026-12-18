import {
    absoluteUrl,
    AUTHOR,
    PERSON_ID,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    WEBSITE_ID,
} from './site';

type Crumb = {
    name: string;
    path: string;
};

type CollectionItem = {
    name: string;
    path: string;
};

export const personSchema = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR.name,
    alternateName: AUTHOR.alternateName,
    url: SITE_URL,
    image: AUTHOR.avatar,
    jobTitle: AUTHOR.jobTitle,
    description: AUTHOR.description,
    email: AUTHOR.email,
    sameAs: AUTHOR.sameAs,
    knowsAbout: AUTHOR.knowsAbout,
    alumniOf: AUTHOR.alumniOf,
};

export const websiteSchema = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: 'udhay-adithya.me',
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
};

export function siteGraphJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@graph': [personSchema, websiteSchema],
    };
}

function breadcrumbList(items: Crumb[]) {
    return {
        '@type': 'BreadcrumbList',
        '@id': `${absoluteUrl(items[items.length - 1]?.path ?? '/')}#breadcrumb`,
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}

export function profilePageJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${absoluteUrl('/')}#profile`,
        url: absoluteUrl('/'),
        name: `${SITE_NAME} — ${AUTHOR.jobTitle}`,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        about: { '@id': PERSON_ID },
    };
}

export function blogPostingJsonLd(input: {
    slug: string;
    title: string;
    description: string;
    datePublished: string;
    dateModified: string;
    image?: string;
    keywords?: string[];
    category?: string;
    wordCount?: number;
    readingTime?: number;
}) {
    const url = absoluteUrl(`/blog/${input.slug}`);

    const article = {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: input.title,
        description: input.description,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        inLanguage: 'en',
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
        ...(input.image ? { image: [absoluteUrl(input.image)] } : {}),
        ...(input.keywords?.length ? { keywords: input.keywords } : {}),
        ...(input.category ? { articleSection: input.category } : {}),
        ...(input.wordCount ? { wordCount: input.wordCount } : {}),
        ...(input.readingTime ? { timeRequired: `PT${input.readingTime}M` } : {}),
    };

    return {
        '@context': 'https://schema.org',
        '@graph': [
            article,
            breadcrumbList([
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
                { name: input.title, path: `/blog/${input.slug}` },
            ]),
        ],
    };
}

export function collectionPageJsonLd(input: {
    path: string;
    name: string;
    description: string;
    items: CollectionItem[];
}) {
    const url = absoluteUrl(input.path);

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${url}#collection`,
                url,
                name: input.name,
                description: input.description,
                inLanguage: 'en',
                isPartOf: { '@id': WEBSITE_ID },
                mainEntity: {
                    '@type': 'ItemList',
                    itemListElement: input.items.map((item, index) => ({
                        '@type': 'ListItem',
                        position: index + 1,
                        name: item.name,
                        url: absoluteUrl(item.path),
                    })),
                },
            },
            breadcrumbList([
                { name: 'Home', path: '/' },
                { name: input.name, path: input.path },
            ]),
        ],
    };
}

export function workPageJsonLd(input: {
    slug: string;
    company: string;
    role: string;
    description: string;
    location?: string;
    skills?: string[];
}) {
    const path = `/work/${input.slug}`;
    const url = absoluteUrl(path);

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: `${input.role} at ${input.company}`,
                description: input.description,
                inLanguage: 'en',
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': PERSON_ID },
                mentions: { '@type': 'Organization', name: input.company },
                ...(input.location
                    ? {
                          contentLocation: {
                              '@type': 'Place',
                              name: input.location,
                          },
                      }
                    : {}),
                ...(input.skills?.length ? { keywords: input.skills } : {}),
            },
            breadcrumbList([
                { name: 'Home', path: '/' },
                { name: 'Work', path: '/work' },
                { name: input.company, path },
            ]),
        ],
    };
}

export function projectJsonLd(input: {
    slug: string;
    title: string;
    description: string;
    startDate?: string;
    endDate?: string;
    technologies?: string[];
    github?: string;
    image?: string;
}) {
    const path = `/projects/${input.slug}`;
    const url = absoluteUrl(path);

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'SoftwareSourceCode',
                '@id': `${url}#project`,
                name: input.title,
                description: input.description,
                url,
                author: { '@id': PERSON_ID },
                isPartOf: { '@id': WEBSITE_ID },
                ...(input.github ? { codeRepository: input.github } : {}),
                ...(input.technologies?.length
                    ? { programmingLanguage: input.technologies }
                    : {}),
                ...(input.startDate ? { dateCreated: input.startDate } : {}),
                ...(input.image ? { image: absoluteUrl(input.image) } : {}),
            },
            breadcrumbList([
                { name: 'Home', path: '/' },
                { name: 'Projects', path: '/projects' },
                { name: input.title, path },
            ]),
        ],
    };
}

export function imageGalleryJsonLd(input: {
    path: string;
    name: string;
    description: string;
    images: string[];
}) {
    const url = absoluteUrl(input.path);

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'ImageGallery',
                '@id': `${url}#gallery`,
                url,
                name: input.name,
                description: input.description,
                inLanguage: 'en',
                author: { '@id': PERSON_ID },
                isPartOf: { '@id': WEBSITE_ID },
                numberOfItems: input.images.length,
                image: input.images.map((image) => absoluteUrl(image)),
            },
            breadcrumbList([
                { name: 'Home', path: '/' },
                { name: input.name, path: input.path },
            ]),
        ],
    };
}
