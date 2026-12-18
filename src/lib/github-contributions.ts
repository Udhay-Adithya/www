/** One day of the GitHub contribution graph. Level runs 0 (none) to 4 (most). */
export type ContributionDay = {
    date: string;
    count: number;
    level: number;
};

export type Contributions = {
    /** Contributions in the last year, or null if the API did not say. */
    total: number | null;
    /** One entry per day for the last year, oldest first, ending today. */
    days: ContributionDay[];
};

const REVALIDATE = 3600;

/**
 * The last year of contributions, read from GitHub's public contribution
 * graph. Falls back to an empty list if GitHub is unreachable so the page can
 * still render a neutral grid.
 */
export async function fetchContributions(
    username: string,
): Promise<Contributions> {
    try {
        const res = await fetch(
            `https://github.com/users/${username}/contributions`,
            {
                headers: {
                    'User-Agent': 'udhay-adithya.me',
                    Accept: 'text/html',
                },
                next: { revalidate: REVALIDATE },
                signal: AbortSignal.timeout(6000),
            },
        );
        if (!res.ok) return { total: null, days: [] };

        const html = await res.text();
        const totalMatch = html.match(
            /([\d,]+)\s+contributions?\s+in the last year/i,
        );
        const total = totalMatch
            ? Number(totalMatch[1].replace(/,/g, ''))
            : null;

        const counts = new Map<string, number>();
        for (const match of html.matchAll(
            /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g,
        )) {
            const countMatch = match[2].match(/(\d+)\s+contribution/i);
            counts.set(match[1], countMatch ? Number(countMatch[1]) : 0);
        }

        const days: ContributionDay[] = [];
        for (const match of html.matchAll(/<td\b[^>]*>/g)) {
            const tag = match[0];
            const date = tag.match(/data-date="([^"]+)"/)?.[1];
            const level = tag.match(/data-level="([^"]+)"/)?.[1];
            if (!date || level === undefined) continue;
            const id = tag.match(/\bid="([^"]+)"/)?.[1];
            days.push({
                date,
                count: id ? (counts.get(id) ?? 0) : 0,
                level: Number(level),
            });
        }

        days.sort((a, b) => a.date.localeCompare(b.date));
        return { total, days };
    } catch {
        return { total: null, days: [] };
    }
}
