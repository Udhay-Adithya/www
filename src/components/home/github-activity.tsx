import { fetchContributions } from "@/lib/github-contributions";
import type { ContributionDay } from "@/lib/github-contributions";
import { DATA } from "@/data/resume";

type Contribution = ContributionDay;

const LEVEL_CLASSES = [
    "rounded-[2px] bg-muted",
    "rounded-[2px] bg-foreground/20",
    "rounded-[2px] bg-foreground/40",
    "rounded-[2px] bg-foreground/65",
    "rounded-[2px] bg-foreground",
] as const;

const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];

function formatDate(dateStr: string) {
    const d = new Date(`${dateStr}T00:00:00Z`);
    return d.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
}

async function loadContributions(
    username: string,
): Promise<{ total: number; contributions: Contribution[] }> {
    const { total, days } = await fetchContributions(username);
    return {
        total: total ?? days.reduce((acc, c) => acc + c.count, 0),
        contributions: days,
    };
}

function buildFallbackGrid(): { total: number; contributions: Contribution[] } {
    const today = new Date();
    const contributions: Contribution[] = [];
    for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setUTCDate(today.getUTCDate() - i);
        const iso = d.toISOString().slice(0, 10);
        contributions.push({ date: iso, count: 0, level: 0 });
    }
    return { total: 0, contributions };
}

export async function GitHubActivity() {
    const username = DATA.githubUsername;
    const fetched = await loadContributions(username);
    const { total, contributions } =
        fetched.contributions.length > 0 ? fetched : buildFallbackGrid();

    // Pad leading days to align first column to Sunday (matching GitHub)
    const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
    const leadingBlanks = firstDate.getUTCDay();
    const padded: (Contribution | null)[] = [
        ...Array.from({ length: leadingBlanks }, () => null),
        ...contributions,
    ];
    while (padded.length % 7 !== 0) {
        padded.push(null);
    }

    const totalWeeks = padded.length / 7;
    const monthLabels: string[] = [];
    let lastMonth = -1;
    for (let w = 0; w < totalWeeks; w++) {
        let label = "";
        for (let d = 0; d < 7; d++) {
            const cell = padded[w * 7 + d];
            if (cell) {
                const m = new Date(`${cell.date}T00:00:00Z`).getUTCMonth();
                if (m !== lastMonth) {
                    label = MONTHS[m];
                    lastMonth = m;
                }
                break;
            }
        }
        monthLabels.push(label);
    }

    return (
        <div className="border border-border rounded-xl p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="text-sm text-muted-foreground">
                    {total > 0 ? (
                        <>
                            <span className="text-foreground font-semibold">
                                {total.toLocaleString()}
                            </span>{" "}
                            contributions in the last year
                        </>
                    ) : (
                        <>GitHub contributions in the last year</>
                    )}
                </p>
                <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    href={DATA.social.github.url}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-3"
                        aria-hidden="true"
                    >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    @{username}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3"
                        aria-hidden="true"
                    >
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                    </svg>
                </a>
            </div>

            <div className="overflow-x-auto scrollbar-none">
                <div className="inline-flex flex-col gap-1">
                    <div
                        className="grid grid-flow-col text-[10px] text-muted-foreground"
                        style={{ gridAutoColumns: "9px", gap: "2px" }}
                    >
                        {monthLabels.map((label, idx) => (
                            <span
                                key={idx}
                                className="h-3 leading-3 whitespace-nowrap"
                            >
                                {label}
                            </span>
                        ))}
                    </div>

                    <div
                        className="grid grid-flow-col"
                        style={{
                            gridAutoColumns: "9px",
                            gridTemplateRows: "repeat(7, 9px)",
                            gap: "2px",
                        }}
                    >
                        {padded.map((cell, idx) => {
                            if (!cell) {
                                return (
                                    <div
                                        key={`blank-${idx}`}
                                        className="rounded-[2px] bg-transparent"
                                    />
                                );
                            }
                            const levelIdx = Math.min(
                                Math.max(cell.level, 0),
                                4,
                            );
                            const plural =
                                cell.count === 1
                                    ? "contribution"
                                    : "contributions";
                            return (
                                <div
                                    key={cell.date}
                                    title={`${cell.count} ${plural} on ${formatDate(cell.date)}`}
                                    className={LEVEL_CLASSES[levelIdx]}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
