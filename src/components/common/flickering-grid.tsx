"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
    squareSize?: number;
    gridGap?: number;
    flickerChance?: number;
    color?: string;
    width?: number;
    height?: number;
    maxOpacity?: number;
    /** Gently lift the squares near the cursor. */
    interactive?: boolean;
    /** Reach of the cursor when interactive, in px. */
    hoverRadius?: number;
}

export function FlickeringGrid({
    squareSize = 2,
    gridGap = 2,
    flickerChance = 0.3,
    color = "rgb(115, 115, 115)",
    width,
    height,
    className = "",
    maxOpacity = 0.25,
    interactive = false,
    hoverRadius = 70,
    style,
    ...props
}: FlickeringGridProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);
    const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
    // Cursor position relative to the canvas (CSS px) and a 0..1 fade-in.
    const hoverRef = useRef({ x: 0, y: 0, strength: 0 });

    const memoizedColor = useMemo(() => {
        if (typeof window === "undefined") {
            return "rgba(115, 115, 115,";
        }
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const ctx = canvas.getContext("2d");
        if (!ctx) return "rgba(115, 115, 115,";
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data);
        return `rgba(${r}, ${g}, ${b},`;
    }, [color]);

    const setupCanvas = useCallback(
        (canvas: HTMLCanvasElement, w: number, h: number) => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            const cols = Math.floor(w / (squareSize + gridGap));
            const rows = Math.floor(h / (squareSize + gridGap));

            const squares = new Float32Array(cols * rows);
            for (let i = 0; i < squares.length; i++) {
                squares[i] = Math.random() * maxOpacity;
            }
            return { cols, rows, squares, dpr };
        },
        [squareSize, gridGap, maxOpacity],
    );

    const updateSquares = useCallback(
        (squares: Float32Array, deltaTime: number) => {
            for (let i = 0; i < squares.length; i++) {
                if (Math.random() < flickerChance * deltaTime) {
                    squares[i] = Math.random() * maxOpacity;
                }
            }
        },
        [flickerChance, maxOpacity],
    );

    const drawGrid = useCallback(
        (
            ctx: CanvasRenderingContext2D,
            w: number,
            h: number,
            cols: number,
            rows: number,
            squares: Float32Array,
            dpr: number,
        ) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = "transparent";
            ctx.fillRect(0, 0, w, h);

            const step = squareSize + gridGap;
            const hover = hoverRef.current;
            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    let opacity = squares[i * rows + j];
                    let size = squareSize;
                    if (hover.strength > 0.001) {
                        const d = Math.hypot(
                            i * step + squareSize / 2 - hover.x,
                            j * step + squareSize / 2 - hover.y,
                        );
                        if (d < hoverRadius) {
                            const u = 1 - d / hoverRadius;
                            const f = u * u * (3 - 2 * u) * hover.strength;
                            opacity += f * 0.15;
                            size = squareSize * (1 + 0.3 * f);
                        }
                    }
                    const off = (size - squareSize) / 2;
                    ctx.fillStyle = `${memoizedColor}${opacity})`;
                    ctx.fillRect(
                        (i * step - off) * dpr,
                        (j * step - off) * dpr,
                        size * dpr,
                        size * dpr,
                    );
                }
            }
        },
        [memoizedColor, squareSize, gridGap, hoverRadius],
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let gridParams: ReturnType<typeof setupCanvas>;

        const updateCanvasSize = () => {
            const newWidth = width || container.clientWidth;
            const newHeight = height || container.clientHeight;
            setCanvasSize({ width: newWidth, height: newHeight });
            gridParams = setupCanvas(canvas, newWidth, newHeight);
        };

        updateCanvasSize();

        // Pointer is read from the window so content layered over the
        // canvas doesn't block it.
        let clientX = 0;
        let clientY = 0;
        let hasPointer = false;
        const onPointerMove = (e: PointerEvent) => {
            clientX = e.clientX;
            clientY = e.clientY;
            hasPointer = true;
        };
        const onPointerEnd = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") hasPointer = false;
        };
        const onMouseOut = (e: MouseEvent) => {
            if (!e.relatedTarget) hasPointer = false;
        };
        if (interactive) {
            window.addEventListener("pointermove", onPointerMove, {
                passive: true,
            });
            window.addEventListener("pointerup", onPointerEnd, {
                passive: true,
            });
            window.addEventListener("pointercancel", onPointerEnd, {
                passive: true,
            });
            window.addEventListener("mouseout", onMouseOut, { passive: true });
        }

        const updateHover = (deltaTime: number) => {
            const hover = hoverRef.current;
            if (!interactive) {
                hover.strength = 0;
                return;
            }
            const rect = canvas.getBoundingClientRect();
            hover.x = clientX - rect.left;
            hover.y = clientY - rect.top;
            const near =
                hasPointer &&
                hover.x > -hoverRadius &&
                hover.x < rect.width + hoverRadius &&
                hover.y > -hoverRadius &&
                hover.y < rect.height + hoverRadius;
            const k = 1 - Math.exp(-Math.min(deltaTime, 0.1) * 6);
            hover.strength += ((near ? 1 : 0) - hover.strength) * k;
        };

        let lastTime = 0;
        const animate = (time: number) => {
            if (!isInView) return;
            const deltaTime = (time - lastTime) / 1000;
            lastTime = time;
            updateSquares(gridParams.squares, deltaTime);
            updateHover(deltaTime);
            drawGrid(
                ctx,
                canvas.width,
                canvas.height,
                gridParams.cols,
                gridParams.rows,
                gridParams.squares,
                gridParams.dpr,
            );
            animationFrameId = requestAnimationFrame(animate);
        };

        const resizeObserver = new ResizeObserver(() => {
            updateCanvasSize();
        });
        resizeObserver.observe(container);

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0 },
        );
        intersectionObserver.observe(canvas);

        if (isInView) {
            animationFrameId = requestAnimationFrame(animate);
        }

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerEnd);
            window.removeEventListener("pointercancel", onPointerEnd);
            window.removeEventListener("mouseout", onMouseOut);
        };
    }, [
        setupCanvas,
        updateSquares,
        drawGrid,
        width,
        height,
        isInView,
        interactive,
        hoverRadius,
    ]);

    return (
        <div
            ref={containerRef}
            className={`h-full w-full ${className}`}
            style={style}
            {...props}
        >
            <canvas
                ref={canvasRef}
                className="pointer-events-none"
                style={{
                    width: canvasSize.width,
                    height: canvasSize.height,
                }}
            />
        </div>
    );
}
