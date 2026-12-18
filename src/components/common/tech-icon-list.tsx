/* eslint-disable @next/next/no-img-element */
import { iconIdFor, TECH_ICONS } from '@/components/common/tech-badge';

function FallbackTechIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-full"
            aria-hidden="true"
        >
            <path d="m12 2 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 17 9 5 9-5" />
        </svg>
    );
}

export function TechIcon({ name }: { name: string }) {
    const id = iconIdFor(name);
    const entry = id ? TECH_ICONS[id] : undefined;

    if (!entry) {
        return (
            <span className="block size-full text-muted-foreground">
                <FallbackTechIcon />
            </span>
        );
    }

    return (
        <img
            src={entry.src}
            alt=""
            loading="lazy"
            className={`block size-full object-contain ${
                entry.invertInDark ? 'invert' : ''
            }`}
        />
    );
}

/** Small icon-only row used by project cards (labels are sr-only). */
export function TechIconList({ technologies }: { technologies: string[] }) {
    return (
        <ul
            aria-label="Technologies"
            className="flex flex-wrap items-center gap-2.5"
        >
            {technologies.map((tech) => (
                <li key={tech} className="size-4 [&>*]:size-4">
                    <span className="sr-only">{tech}</span>
                    <TechIcon name={tech} />
                </li>
            ))}
        </ul>
    );
}

/** Dashed pills with icon and a label that reveals on hover/focus. */
export function TechPillList({ technologies }: { technologies: string[] }) {
    return (
        <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
                <div
                    key={tech}
                    tabIndex={0}
                    className="group inline-flex items-center gap-0 rounded-md border border-dashed border-border bg-muted/50 px-2 py-1 text-sm font-medium text-foreground outline-none transition-all duration-300 ease-out hover:scale-[1.03] hover:gap-1.5 hover:border-border hover:bg-muted hover:shadow-sm focus-visible:gap-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:delay-150"
                >
                    <span className="size-4 shrink-0 [&>*]:size-4">
                        <TechIcon name={tech} />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:max-w-32 group-focus-visible:opacity-100 group-hover:delay-150 group-focus-visible:delay-150">
                        {tech}
                    </span>
                </div>
            ))}
        </div>
    );
}
