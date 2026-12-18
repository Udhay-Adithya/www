"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
    { id: "hero", label: "Home" },
    // { id: "about", label: "About" }, // hidden temporarily, restore with SHOW_ABOUT in app/page.tsx
    { id: "work", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "projects", label: "Projects" },
    { id: "github-activity", label: "Activity" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
];

/** Sticky table of contents on wide screens; highlights the section in view. */
export function SectionIndex() {
    const [active, setActive] = useState(SECTIONS[0].id);

    useEffect(() => {
        const elements = SECTIONS.map((s) =>
            document.getElementById(s.id),
        ).filter((el): el is HTMLElement => el !== null);

        // A section counts as current once its top passes 35% of the viewport.
        const update = () => {
            const line = window.innerHeight * 0.35;
            let current = elements[0]?.id ?? SECTIONS[0].id;
            for (const el of elements) {
                if (el.getBoundingClientRect().top <= line) current = el.id;
            }
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
            if (atBottom && elements.length) {
                current = elements[elements.length - 1].id;
            }
            setActive(current);
        };

        // At most one measurement per frame while scrolling.
        let frame = 0;
        const schedule = () => {
            if (!frame) {
                frame = requestAnimationFrame(() => {
                    frame = 0;
                    update();
                });
            }
        };

        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    return (
        <nav
            aria-label="Sections"
            // Sits just right of the 42rem content column instead of at the window edge.
            className="hidden xl:flex fixed left-[calc(50%+21rem+5.5rem)] top-1/2 -translate-y-1/2 z-20 flex-col gap-3"
        >
            {SECTIONS.map((s) => {
                const isActive = active === s.id;
                return (
                    <a
                        key={s.id}
                        href={`#${s.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-center gap-3 text-[15px] transition-colors duration-500 ease-out ${
                            isActive
                                ? "text-foreground"
                                : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        <span
                            className={`h-px bg-current transition-[width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                isActive
                                    ? "w-8 opacity-100"
                                    : "w-4 opacity-40 group-hover:w-6 group-hover:opacity-70"
                            }`}
                        />
                        {s.label}
                    </a>
                );
            })}
        </nav>
    );
}
