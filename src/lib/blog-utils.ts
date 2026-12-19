export function blogCoverSrc(slug: string, image?: string): string {
    return image ?? `/images/blog/${slug}.png`;
}

export function normalizeTags(tags?: string[] | string | null): string[] {
    if (!tags) return [];
    if (Array.isArray(tags)) {
        return tags
            .flatMap((tag) => String(tag).split(','))
            .map((tag) => tag.trim())
            .filter(Boolean);
    }
    return String(tags)
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
}

export function formatDate(date: string, fallbackToRaw = true): string {
    if (!date) return '';
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return fallbackToRaw ? date : '';
    return parsed.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export function formatShortDate(date: string): string {
    if (!date) return '';
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return date;
    return parsed.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
    });
}
