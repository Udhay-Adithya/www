"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface BlurFadeProps {
    children: ReactNode;
    className?: string;
    duration?: number;
    delay?: number;
    yOffset?: number;
    blur?: string;
}

export function BlurFade({
    children,
    className,
    duration = 0.4,
    delay = 0,
    yOffset = 6,
    blur = "6px",
}: BlurFadeProps) {
    return (
        <motion.div
            initial={{ y: -yOffset, opacity: 0, filter: `blur(${blur})` }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{
                delay: 0.04 + delay,
                duration,
                ease: "easeOut",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface BlurFadeTextProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    yOffset?: number;
}

export function BlurFadeText({
    children,
    className = "",
    delay = 0,
    yOffset = 8,
}: BlurFadeTextProps) {
    return (
        <div className="flex">
            <motion.span
                initial={{ y: -yOffset, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{
                    delay: 0.04 + delay,
                    duration: 0.4,
                    ease: "easeOut",
                }}
                className={`inline-block ${className}`}
            >
                {children}
            </motion.span>
        </div>
    );
}
