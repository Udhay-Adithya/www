/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { DATA, type WorkItem } from "@/data/resume";
import { TechBadge } from "@/components/common/tech-badge";

/** Logo inside a framed, rounded-square tile. */
export function LogoTile({
    src,
    imageClassName,
    monogram,
}: {
    src?: string;
    imageClassName?: string;
    monogram: string;
}) {
    return (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-card p-0.5 shadow-md">
            <span className="flex size-full items-center justify-center overflow-hidden rounded-[7px] border border-black/10 bg-white">
                {src ? (
                    <img
                        src={src}
                        alt=""
                        className={`size-full object-cover ${imageClassName ?? ""}`}
                    />
                ) : (
                    <span className="text-[11px] font-semibold tracking-tight text-neutral-900">
                        {monogram}
                    </span>
                )}
            </span>
        </span>
    );
}

function Badge({ item, label }: { item: WorkItem; label: string }) {
    if (item.badgeVariant === "ongoing") {
        return (
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/15 px-2 py-0.5 text-[11px] font-medium text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400">
                <span className="size-1.5 rounded-full bg-yellow-500 dark:bg-yellow-400" />
                {label}
            </span>
        );
    }
    return (
        <span className="inline-flex items-center rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            {label}
        </span>
    );
}

function ExperienceCard({ work }: { work: WorkItem }) {
    const [open, setOpen] = useState(false);
    const end = work.end;
    const bullets = work.highlights?.length
        ? work.highlights
        : [work.description];

    return (
        <li className="border-dotted border-border [&:not(:last-child)]:border-b">
            <div
                className="flex flex-col gap-3 rounded-lg px-3 py-4"
            >
                <div className="flex items-start gap-4">
                    <LogoTile
                        src={work.logoUrl}
                        imageClassName={work.logoImageClassName}
                        monogram={
                            work.logoMonogram ??
                            work.company.slice(0, 2).toUpperCase()
                        }
                    />
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <span className="flex flex-wrap items-center gap-2 text-[17px] font-bold leading-tight text-foreground">
                            {work.href ? (
                                <a
                                    href={work.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline underline-offset-4"
                                >
                                    {work.company}
                                </a>
                            ) : (
                                work.company
                            )}
                            {work.badges.map((badge) => (
                                <Badge key={badge} item={work} label={badge} />
                            ))}
                        </span>
                        <span className="text-[15px] leading-normal text-muted-foreground">
                            {work.title}
                        </span>
                    </div>
                </div>

                <div className="pl-14">
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-label={`${open ? "Hide" : "Show"} what I did at ${work.company}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium tabular-nums text-foreground cursor-pointer"
                    >
                        {work.start} - {end}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`size-[15px] text-muted-foreground transition-[transform,color] duration-300 group-hover:text-foreground ${
                                open ? "rotate-180" : ""
                            }`}
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>
                </div>

                <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                >
                    <div className="overflow-hidden" aria-hidden={!open}>
                        <div className="flex flex-col gap-4 pt-1">
                            <ul className="flex flex-col gap-2">
                                {bullets.map((line) => (
                                    <li
                                        key={line}
                                        className="flex gap-1.5 text-[13px] leading-relaxed text-muted-foreground"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="text-muted-foreground/70"
                                        >
                                            •
                                        </span>
                                        <span>{line}</span>
                                    </li>
                                ))}
                            </ul>
                            {work.topics && work.topics.length > 0 && (
                                <div
                                    className="flex flex-wrap gap-1.5"
                                    aria-label="Topics"
                                >
                                    {work.topics.map((topic) => (
                                        <span
                                            key={topic}
                                            className="inline-flex h-6 items-center rounded-full bg-secondary px-2.5 text-[11px] font-medium text-muted-foreground"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {work.technologies && work.technologies.length > 0 && (
                                <div
                                    className="flex flex-wrap gap-1.5"
                                    aria-label="Technology stack"
                                >
                                    {work.technologies.map((tech) => (
                                        <TechBadge key={tech} name={tech} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
}

export function WorkSection() {
    return (
        <ul className="flex w-full flex-col">
            {DATA.work.map((work) => (
                <ExperienceCard key={work.company} work={work} />
            ))}
        </ul>
    );
}
