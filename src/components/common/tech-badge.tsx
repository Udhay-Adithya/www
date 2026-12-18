/* eslint-disable @next/next/no-img-element */
const DEVICON = (slug: string) =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

type TechIcon = {
    src: string;
    /** Used instead of src in dark mode, when the brand ships one. */
    srcDark?: string;
    /** Black marks flip to white on the dark theme. */
    invertInDark?: boolean;
    /** Marks wider than they are tall keep their shape. */
    wide?: boolean;
};

// Devicon covers the mainstream stack; the rest are the projects' own
// marks, saved in public/tech so they never depend on a third-party CDN.
export const TECH_ICONS: Record<string, TechIcon> = {
    flutter: { src: DEVICON("flutter") },
    dart: { src: DEVICON("dart") },
    typescript: { src: DEVICON("typescript") },
    javascript: { src: DEVICON("javascript") },
    fastapi: { src: DEVICON("fastapi") },
    github: { src: DEVICON("github"), invertInDark: true },
    android: { src: DEVICON("android") },
    kotlin: { src: DEVICON("kotlin") },
    python: { src: DEVICON("python") },
    java: { src: DEVICON("java") },
    cplusplus: { src: DEVICON("cplusplus") },
    c: { src: DEVICON("c") },
    go: { src: DEVICON("go") },
    bash: {
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-plain.svg",
        invertInDark: true,
    },
    sqlite: { src: DEVICON("sqlite") },
    pytest: { src: DEVICON("pytest") },
    nodejs: { src: DEVICON("nodejs") },
    express: { src: DEVICON("express"), invertInDark: true },
    react: { src: DEVICON("react") },
    reactnative: { src: DEVICON("reactnative") },
    nextjs: { src: DEVICON("nextjs"), invertInDark: true },
    nestjs: { src: DEVICON("nestjs") },
    jetpackcompose: { src: DEVICON("jetpackcompose") },
    postgresql: { src: DEVICON("postgresql") },
    mongodb: { src: DEVICON("mongodb") },
    redis: { src: DEVICON("redis") },
    socketio: { src: DEVICON("socketio"), invertInDark: true },
    supabase: { src: DEVICON("supabase") },
    firebase: { src: DEVICON("firebase") },
    docker: { src: DEVICON("docker") },
    linux: { src: DEVICON("linux") },
    git: { src: DEVICON("git") },
    postman: { src: DEVICON("postman") },
    bullmq: { src: "/tech/bullmq.png", invertInDark: true, wide: true },
    postgis: { src: "/tech/postgis.png" },
    llamacpp: { src: "/tech/llamacpp.jpg" },
    skia: { src: "/tech/skia.svg" },
    reanimated: { src: "/tech/reanimated.svg", srcDark: "/tech/reanimated-dark.svg", wide: true },
    arcore: { src: "/tech/arcore.svg" },
    sceneview: { src: "/tech/sceneview.svg" },
    hugin: { src: "/tech/hugin.svg" },
    colmap: { src: "/tech/colmap.svg" },
    hloc: { src: "/tech/hloc.png", wide: true },
};

// Display names that don't reduce to their icon id on their own.
const ALIASES: Record<string, string> = {
    expressjs: "express",
    nodejs: "nodejs",
};

/** "Socket.IO" -> socketio, "Express.js" -> express; undefined if no icon. */
export function iconIdFor(name: string) {
    const key = name.toLowerCase().replace(/[^a-z0-9+]/g, "").replace(/\+\+/g, "plusplus");
    const id = ALIASES[key] ?? key;
    return TECH_ICONS[id] ? id : undefined;
}

function FallbackGlyph({ className }: { className: string }) {
    // A quiet stacked-layers mark for tools without a devicon.
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${className} text-muted-foreground`}
            aria-hidden="true"
        >
            <path d="m12 2 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 17 9 5 9-5" />
        </svg>
    );
}

function IconImg({ icon, className }: { icon: TechIcon; className: string }) {
    const base = `${className} object-contain ${icon.invertInDark ? "dark:invert" : ""}`;
    if (icon.srcDark) {
        return (
            <>
                <img src={icon.src} alt="" loading="lazy" className={`${base} dark:hidden`} />
                <img src={icon.srcDark} alt="" loading="lazy" className={`${base} hidden dark:block`} />
            </>
        );
    }
    return <img src={icon.src} alt="" loading="lazy" className={base} />;
}

/**
 * The Skills-section badge, scaled down for lists inside cards: same logo
 * and shape, but shorter, lighter edged and quieter text so it doesn't
 * outweigh the bullets above it.
 */
export function TechBadge({ name, icon }: { name: string; icon?: string }) {
    const id = icon ?? iconIdFor(name);
    const entry = id ? TECH_ICONS[id] : undefined;
    return (
        <span className="flex h-6 w-fit items-center gap-1.5 rounded-lg border border-border/70 bg-background/60 px-2 transition-colors hover:bg-muted/60">
            {entry ? (
                <IconImg
                    icon={entry}
                    className={entry.wide ? "h-3 w-auto max-w-6" : "size-3 rounded-[3px] overflow-hidden"}
                />
            ) : (
                <FallbackGlyph className="size-3" />
            )}
            <span className="text-[11px] font-medium text-muted-foreground">{name}</span>
        </span>
    );
}
