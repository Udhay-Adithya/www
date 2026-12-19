"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
    SOCIAL_DATA as DATA,
    type ContributionDay,
    type GitHubProfile,
    type LeetCodeProfile,
    type SocialProfiles,
} from "@/config/Social";

/**
 * Small profile previews shown when hovering the hero's social icons.
 * One plain layout for every platform, in the site's own colours.
 * The frame (border, background, shadow) belongs to the popover in social-links.tsx.
 */

export const CARD_WIDTH = 300;

function monthYear(iso: string | null) {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    });
}

function monthDay(dateStr: string) {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
}

type Platform = "github" | "linkedin" | "leetcode" | "x" | "email";

const PLATFORM_STYLES: Record<
    Platform,
    { banner: string; badge: string; ring: string; button: string }
> = {
    github: {
        banner: "bg-[#f3f5f7] dark:bg-[#161b22]",
        badge: "bg-[#24292f] text-white dark:bg-white dark:text-[#24292f]",
        ring: "ring-[#24292f]/15 dark:ring-white/15",
        button:
            "hover:border-[#24292f]/30 hover:bg-[#f3f5f7] dark:hover:border-white/25 dark:hover:bg-[#161b22]",
    },
    linkedin: {
        banner: "bg-[#eaf2fb] dark:bg-[#142437]",
        badge: "bg-[#0a66c2] text-white",
        ring: "ring-[#0a66c2]/25 dark:ring-[#4a9fe8]/30",
        button:
            "hover:border-[#0a66c2]/30 hover:bg-[#eaf2fb] dark:hover:border-[#4a9fe8]/30 dark:hover:bg-[#142437]",
    },
    leetcode: {
        banner: "bg-[#fff4e5] dark:bg-[#2a1d0a]",
        badge: "bg-[#ffa116] text-[#1a1a1a]",
        ring: "ring-[#ffa116]/35 dark:ring-[#ffa116]/30",
        button:
            "hover:border-[#ffa116]/50 hover:bg-[#fff4e5] dark:hover:border-[#ffa116]/40 dark:hover:bg-[#2a1d0a]",
    },
    x: {
        banner: "bg-[#0f1419]",
        badge: "bg-white text-[#0f1419]",
        ring: "ring-[#0f1419]/20 dark:ring-white/20",
        button:
            "hover:border-[#0f1419]/30 hover:bg-[#eef2f6] dark:hover:border-white/25 dark:hover:bg-[#0f1419]",
    },
    email: {
        banner: "bg-[#fff3e6] dark:bg-[#2a1d10]",
        badge: "bg-[#c2410c] text-white dark:bg-[#fb923c] dark:text-[#1c1208]",
        ring: "ring-[#c2410c]/20 dark:ring-[#fb923c]/25",
        button:
            "hover:border-[#c2410c]/25 hover:bg-[#fff3e6] dark:hover:border-[#fb923c]/25 dark:hover:bg-[#2a1d10]",
    },
};

function buttonClass(platform: Platform) {
    return `inline-flex h-8 flex-1 items-center justify-center rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors ${PLATFORM_STYLES[platform].button}`;
}

function PlatformIcon({
    platform,
    className,
}: {
    platform: Platform;
    className?: string;
}) {
    switch (platform) {
        case "github":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
            );
        case "linkedin":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            );
        case "leetcode":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
            );
        case "x":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
                    <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.38l7.24-8.28L1 2h6.39l4.41 5.83L18.9 2Zm-1.1 18.1h1.73L7.36 3.8H5.5l12.3 16.3Z" />
                </svg>
            );
        case "email":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
                    <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v.3l-9.06 5.66a1.75 1.75 0 0 1-1.88 0L2 6.8v-.3Z" />
                    <path d="M2 8.97v8.53A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5V8.97l-8.27 5.17a3.25 3.25 0 0 1-3.46 0L2 8.97Z" />
                </svg>
            );
    }
}

/** Shared frame: banner, avatar overlapping it, name and handle, then content. */
function Shell({
    platform,
    avatar,
    name,
    handle,
    children,
}: {
    platform: Platform;
    avatar: string;
    name: string;
    handle: string;
    children: ReactNode;
}) {
    const tone = PLATFORM_STYLES[platform];
    return (
        <div>
            <div className={`relative h-14 border-b border-border ${tone.banner}`}>
                <span
                    className={`absolute top-3 right-3 flex size-6 items-center justify-center rounded-md shadow-sm ${tone.badge}`}
                >
                    <PlatformIcon platform={platform} className="size-3.5" />
                </span>
            </div>
            <div className="px-4 pb-4">
                <img
                    src={avatar}
                    alt=""
                    className={`relative z-10 -mt-8 size-16 rounded-full border-4 border-background bg-muted object-cover ring-2 ${tone.ring}`}
                />
                <div className="mt-2 font-semibold leading-tight">{name}</div>
                <div className="text-sm text-muted-foreground">{handle}</div>
                {children}
            </div>
        </div>
    );
}

function ListLink({
    href,
    title,
    meta,
}: {
    href: string;
    title: string;
    meta?: string | null;
}) {
    return (
        <li>
            <a
                href={href}
                {...(href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                className="-mx-2 block rounded-md px-2 py-1.5 transition-colors hover:bg-muted/60"
            >
                <div className="truncate text-sm">{title}</div>
                {meta && (
                    <div className="truncate text-xs text-muted-foreground">
                        {meta}
                    </div>
                )}
            </a>
        </li>
    );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="mt-3 border-t border-border pt-2.5">
            <div className="mb-1 text-xs text-muted-foreground">{label}</div>
            <ul>{children}</ul>
        </div>
    );
}

/** Height of the heatmap, in boxes. */
const ROWS = 4;

/** GitHub's own greens, light theme then dark. Empty days stay neutral. */
const LEVEL_CLASSES = [
    "bg-muted",
    "bg-[#9be9a8] dark:bg-[#0e4429]",
    "bg-[#40c463] dark:bg-[#006d32]",
    "bg-[#30a14e] dark:bg-[#26a641]",
    "bg-[#216e39] dark:bg-[#39d353]",
] as const;

/** The last two months of contributions, four days to a column, oldest first. */
function Heatmap({ days }: { days: ContributionDay[] }) {
    if (days.length === 0) return null;
    const total = days.reduce((sum, d) => sum + d.count, 0);

    return (
        <div className="mt-3 border-t border-border pt-2.5">
            <div className="mb-2.5 flex items-baseline justify-between text-xs text-muted-foreground">
                <span>Last 2 months</span>
                <span>
                    {total.toLocaleString("en-US")}{" "}
                    {total === 1 ? "contribution" : "contributions"}
                </span>
            </div>
            <div
                role="img"
                aria-label={`${total} GitHub contributions in the last 2 months`}
                className="grid grid-flow-col gap-[5px]"
                style={{
                    gridTemplateColumns: `repeat(${Math.ceil(days.length / ROWS)}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${ROWS}, auto)`,
                }}
            >
                {days.map((d) => (
                    <div
                        key={d.date}
                        title={`${d.count} on ${monthDay(d.date)}`}
                        className={`aspect-square rounded-[4px] ${LEVEL_CLASSES[Math.min(Math.max(d.level, 0), 4)]}`}
                    />
                ))}
            </div>
        </div>
    );
}

function GitHubCard({
    profile,
    activity,
}: {
    profile: GitHubProfile | null;
    activity: ContributionDay[];
}) {
    const joined = monthYear(profile?.createdAt ?? null);
    const stats = profile
        ? [
              `${profile.followers} followers`,
              `${profile.publicRepos} repos`,
              joined && `joined ${joined}`,
          ].filter(Boolean)
        : [];

    return (
        <Shell
            platform="github"
            avatar={DATA.avatarUrl}
            name={profile?.name ?? DATA.name}
            handle={`@${profile?.login ?? DATA.githubUsername}`}
        >
            {profile?.bio && <p className="mt-2 text-sm">{profile.bio}</p>}
            {stats.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                    {stats.join(" · ")}
                </p>
            )}
            <Heatmap days={activity} />
            <div className="mt-3 flex">
                <a
                    href={DATA.social.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("github")}
                >
                    View on GitHub
                </a>
            </div>
        </Shell>
    );
}

function LinkedInCard() {
    const job = DATA.work[0];
    const handle = DATA.social.linkedin.url.match(/\/in\/([^/?#]+)/)?.[1] ?? "";

    return (
        <Shell
            platform="linkedin"
            avatar={DATA.avatarUrl}
            name={DATA.name}
            handle={`in/${handle}`}
        >
            {job && (
                <p className="mt-2 text-sm">
                    {job.title} at {job.company}
                </p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">
                {DATA.location}
            </p>
            <div className="mt-3 space-y-2 border-t border-border pt-3">
                {DATA.work.map((item) => (
                    <Row
                        key={item.company}
                        logo={item.logoUrl}
                        monogram={item.logoMonogram}
                        title={item.company}
                        meta={`${item.start} – ${item.end}`}
                    />
                ))}
                {DATA.education.map((item) => (
                    <Row
                        key={item.school}
                        logo={item.logoUrl}
                        monogram={item.logoMonogram}
                        title={item.school}
                        meta={`${item.start} – ${item.end}`}
                    />
                ))}
            </div>
            <div className="mt-3 flex">
                <a
                    href={DATA.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("linkedin")}
                >
                    View on LinkedIn
                </a>
            </div>
        </Shell>
    );
}

function Row({
    logo,
    monogram,
    title,
    meta,
}: {
    logo?: string;
    monogram?: string;
    title: string;
    meta: string;
}) {
    return (
        <div className="flex items-center gap-2.5">
            {logo ? (
                <img
                    src={logo}
                    alt=""
                    className="h-8 w-12 shrink-0 rounded-md border border-border bg-white object-contain p-0.5"
                />
            ) : (
                <div className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-xs font-semibold text-muted-foreground">
                    {monogram ?? title.charAt(0)}
                </div>
            )}
            <div className="min-w-0 leading-tight">
                <div className="truncate text-sm">{title}</div>
                <div className="truncate text-xs text-muted-foreground">
                    {meta}
                </div>
            </div>
        </div>
    );
}

const LEETCODE_TOPICS = [
    "Algorithms",
    "Data structures",
    "Problem solving",
];

function LeetCodeCard({ profile }: { profile: LeetCodeProfile | null }) {
    const handle =
        profile?.username ??
        DATA.social.leetcode.url.match(/\/u\/([^/?#]+)/)?.[1] ??
        "UdhayFtw";

    return (
        <Shell
            platform="leetcode"
            avatar={DATA.avatarUrl}
            name={DATA.name}
            handle={`@${handle}`}
        >
            {profile ? (
                <>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="rounded-lg border border-border bg-muted/30 px-2.5 py-2">
                            <div className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                                Solved
                            </div>
                            <div className="text-lg leading-tight font-semibold tabular-nums">
                                {profile.solved.all}
                            </div>
                        </div>
                        <div className="rounded-lg border border-border bg-muted/30 px-2.5 py-2">
                            <div className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                                Global rank
                            </div>
                            <div className="text-lg leading-tight font-semibold tabular-nums">
                                {profile.ranking
                                    ? `#${profile.ranking.toLocaleString("en-US")}`
                                    : "N/A"}
                            </div>
                        </div>
                    </div>

                    <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
                        <div className="rounded-md bg-[#00b8a3]/10 px-1.5 py-1.5">
                            <div className="text-sm font-semibold text-[#008f7f] tabular-nums dark:text-[#3fe0cc]">
                                {profile.solved.easy}
                            </div>
                            <div className="text-[10px] text-muted-foreground">
                                Easy
                            </div>
                        </div>
                        <div className="rounded-md bg-[#ffb800]/15 px-1.5 py-1.5">
                            <div className="text-sm font-semibold text-[#a87500] tabular-nums dark:text-[#ffc01e]">
                                {profile.solved.medium}
                            </div>
                            <div className="text-[10px] text-muted-foreground">
                                Medium
                            </div>
                        </div>
                        <div className="rounded-md bg-[#ef4743]/10 px-1.5 py-1.5">
                            <div className="text-sm font-semibold text-[#c73834] tabular-nums dark:text-[#ff6b67]">
                                {profile.solved.hard}
                            </div>
                            <div className="text-[10px] text-muted-foreground">
                                Hard
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5 text-xs text-muted-foreground">
                        <span>{profile.totalActiveDays} active days</span>
                        <span>
                            {profile.streak} day streak
                        </span>
                    </div>
                    {profile.badges[0] && (
                        <div className="mt-2 truncate text-xs text-muted-foreground">
                            <span className="mr-1.5 text-[#c47a00] dark:text-[#ffc01e]">
                                ★
                            </span>
                            {profile.badges[0].displayName}
                        </div>
                    )}
                    <div className="mt-3 flex">
                        <a
                            href={DATA.social.leetcode.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClass("leetcode")}
                        >
                            View on LeetCode
                        </a>
                    </div>
                </>
            ) : (
                <>
                    <p className="mt-2 text-sm">
                        Practicing algorithms and data structures.
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {DATA.location}
                    </p>
                    <div className="mt-3 border-t border-border pt-3">
                        <div className="mb-1.5 text-xs text-muted-foreground">
                            Focused on
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {LEETCODE_TOPICS.map((topic) => (
                                <span
                                    key={topic}
                                    className="rounded-full border border-border bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="mt-3 flex">
                        <a
                            href={DATA.social.leetcode.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClass("leetcode")}
                        >
                            View on LeetCode
                        </a>
                    </div>
                </>
            )}
        </Shell>
    );
}

const X_TOPICS = ["Flutter", "Design", "Mobile apps", "Open source"];

function XCard() {
    const handle =
        DATA.social.x.url.match(/x\.com\/([^/?#]+)/)?.[1] ?? "UdhayFtw";

    return (
        <Shell
            platform="x"
            avatar={DATA.avatarUrl}
            name={DATA.name}
            handle={`@${handle}`}
        >
            <p className="mt-2 text-sm">
                Flutter, design and mobile apps.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
                {DATA.location}
            </p>
            <div className="mt-3 border-t border-border pt-3">
                <div className="mb-1.5 text-xs text-muted-foreground">
                    Usually posting about
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {X_TOPICS.map((topic) => (
                        <span
                            key={topic}
                            className="rounded-full border border-border bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                        >
                            {topic}
                        </span>
                    ))}
                </div>
            </div>
            <div className="mt-3 flex">
                <a
                    href={DATA.social.x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("x")}
                >
                    View on X
                </a>
            </div>
        </Shell>
    );
}

/** Mail links with the subject filled in, one per common reason to write. */
const EMAIL_TOPICS = [
    { title: "A role or internship", subject: "Opportunity for you" },
    { title: "A project or collaboration", subject: "Project idea" },
    { title: "Just saying hi", subject: "Hello from your portfolio" },
];

function EmailCard() {
    const [copied, setCopied] = useState(false);
    const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    useEffect(() => () => clearTimeout(resetTimer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(DATA.email);
            setCopied(true);
            clearTimeout(resetTimer.current);
            resetTimer.current = setTimeout(() => setCopied(false), 1500);
        } catch {
            /* clipboard blocked: the mail link still works */
        }
    };

    return (
        <Shell platform="email" avatar={DATA.avatarUrl} name={DATA.name} handle={DATA.email}>
            <p className="mt-2 text-xs text-muted-foreground">
                {DATA.location}
            </p>
            <Section label="Write about">
                {EMAIL_TOPICS.map((t) => (
                    <ListLink
                        key={t.title}
                        href={`mailto:${DATA.email}?subject=${encodeURIComponent(t.subject)}`}
                        title={t.title}
                    />
                ))}
            </Section>
            <div className="mt-3 flex gap-2">
                <a href={DATA.social.email.url} className={buttonClass("email")}>
                    Send email
                </a>
                <button type="button" onClick={copy} className={buttonClass("email")}>
                    {copied ? "Copied" : "Copy address"}
                </button>
            </div>
        </Shell>
    );
}

export function ProfileCard({
    id,
    profiles,
}: {
    id: string;
    profiles: SocialProfiles;
}) {
    switch (id) {
        case "github":
            return (
                <GitHubCard
                    profile={profiles.github}
                    activity={profiles.githubActivity}
                />
            );
        case "linkedin":
            return <LinkedInCard />;
        case "leetcode":
            return <LeetCodeCard profile={profiles.leetcode} />;
        case "x":
            return <XCard />;
        case "email":
            return <EmailCard />;
        default:
            return null;
    }
}
