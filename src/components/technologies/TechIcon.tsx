import type { CSSProperties } from 'react';
import {
    siAndroid,
    siBun,
    siDart,
    siDocker,
    siDrizzle,
    siExpress,
    siFastapi,
    siFigma,
    siFirebase,
    siFlutter,
    siGit,
    siGithub,
    siGooglecloud,
    siHuggingface,
    siJavascript,
    siJetpackcompose,
    siKotlin,
    siKtor,
    siMaterialdesign,
    siModal,
    siMongodb,
    siNextdotjs,
    siNodedotjs,
    siOllama,
    siOnnx,
    siOpenjdk,
    siPostman,
    siPostgresql,
    siPrisma,
    siPydantic,
    siPython,
    siQdrant,
    siReact,
    siRust,
    siSqlite,
    siSupabase,
    siTailwindcss,
    siTypescript,
    siVercel,
} from 'simple-icons';
import {
    Cable,
    Code2,
    Database,
    GitMerge,
    Layers,
    LayoutGrid,
    Plug,
    ShieldCheck,
    Soup,
    Webhook,
    type LucideIcon,
} from 'lucide-react';

import { cn } from '@/lib/utils';

type SimpleIcon = {
    title: string;
    hex: string;
    path: string;
};

function normalize(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const iconMap: Record<string, SimpleIcon> = {
    flutter: siFlutter,
    dart: siDart,
    python: siPython,
    fastapi: siFastapi,
    pydantic: siPydantic,
    rust: siRust,
    kotlin: siKotlin,
    java: siOpenjdk,
    javascript: siJavascript,
    typescript: siTypescript,
    nextjs: siNextdotjs,
    next: siNextdotjs,
    react: siReact,
    reactnative: siReact,
    tailwindcss: siTailwindcss,
    tailwind: siTailwindcss,
    bun: siBun,
    express: siExpress,
    expressjs: siExpress,
    nodejs: siNodedotjs,
    node: siNodedotjs,
    drizzle: siDrizzle,
    mongodb: siMongodb,
    prisma: siPrisma,
    firebase: siFirebase,
    firestore: siFirebase,
    docker: siDocker,
    googlecloud: siGooglecloud,
    gcp: siGooglecloud,
    postgresql: siPostgresql,
    git: siGit,
    github: siGithub,
    figma: siFigma,
    postman: siPostman,
    supabase: siSupabase,
    vercel: siVercel,
    sqlite: siSqlite,
    android: siAndroid,
    jetpackcompose: siJetpackcompose,
    ktor: siKtor,
    material3: siMaterialdesign,
    materialdesign: siMaterialdesign,
    ollama: siOllama,
    qdrant: siQdrant,
    onnx: siOnnx,
    modal: siModal,
    modernbert: siHuggingface,
    huggingface: siHuggingface,
};

function isDarkColor(hex: string) {
    const r = parseInt(hex.slice(0, 2), 16) / 255;
    const g = parseInt(hex.slice(2, 4), 16) / 255;
    const b = parseInt(hex.slice(4, 6), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.16;
}

function fallbackIconFor(name: string): LucideIcon {
    const key = normalize(name);
    if (key.includes('riverpod') || key.includes('provider')) return Layers;
    if (key.includes('mvvm')) return LayoutGrid;
    if (key.includes('ffi')) return Cable;
    if (
        key === 'room' ||
        key.includes('objectbox') ||
        key.includes('database') ||
        key.includes('nosql')
    )
        return Database;
    if (key.includes('rest') || key.includes('api')) return Webhook;
    if (
        key.includes('auth') ||
        key.includes('fido') ||
        key.includes('totp') ||
        key.includes('mfa')
    )
        return ShieldCheck;
    if (key.includes('mcp') || key.includes('plugin')) return Plug;
    if (key.includes('hybrid') || key.includes('retrieval') || key.includes('fusion'))
        return GitMerge;
    if (key.includes('soup')) return Soup;
    return Code2;
}

export function TechIcon({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    const icon = iconMap[normalize(name)];

    if (!icon) {
        const Fallback = fallbackIconFor(name);
        return (
            <Fallback
                className={cn('size-full text-neutral-500 dark:text-neutral-400', className)}
                aria-hidden
            />
        );
    }

    const light = `#${icon.hex}`;
    const dark = isDarkColor(icon.hex) ? '#e5e5e5' : `#${icon.hex}`;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
            style={
                {
                    '--tech-light': light,
                    '--tech-dark': dark,
                } as CSSProperties
            }
            className={cn(
                'size-full text-[color:var(--tech-light)] dark:text-[color:var(--tech-dark)]',
                className,
            )}
        >
            <path d={icon.path} />
        </svg>
    );
}
