"use client";

import { useEffect, useRef, useState } from "react";
import {
    motion,
    MotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

import footerArt from "@/assets/images/footer/gateway-tower-trace.svg";
import footerPhoto from "@/assets/images/footer/gateway-tower.jpeg";

// (TBD) change every # for the real link
const COLUMNS = [
    {
        title: "Socials",
        links: [
            ["Instagram", "#"],
            ["LinkedIn", "#"],
            ["Discord", "#"],
        ],
    },
    {
        title: "Links",
        links: [["Devpost", "#"]],
    },
    {
        title: "Resources",
        links: [
            ["Hacker guide", "#"],
            ["MLH Code of Conduct", "#"],
        ],
    },
];

interface Shape {
    d: string;
    fill: string;
    transform?: string;
}

interface Art {
    viewBox: string;
    width: number;
    shapes: Shape[];
}

function parseArt(source: string): Art | null {
    const svg = new DOMParser()
        .parseFromString(source, "image/svg+xml")
        .querySelector("svg");
    if (!svg) return null;

    const viewBox =
        svg.getAttribute("viewBox") ??
        `0 0 ${parseFloat(svg.getAttribute("width") ?? "100")} ${parseFloat(
            svg.getAttribute("height") ?? "100",
        )}`;

    return {
        viewBox,
        width: Number(viewBox.split(/[\s,]+/)[2]),
        shapes: Array.from(svg.querySelectorAll("path"), (p) => ({
            d: p.getAttribute("d") ?? "",
            fill: p.getAttribute("fill") ?? "#ffffff",
            transform: p.getAttribute("transform") ?? undefined,
        })),
    };
}

function TracedPath({ shape, progress, start, strokeWidth,} : {
    shape: Shape;
    progress: MotionValue<number>;
    start: number;
    strokeWidth: number;
}) {
    const pathLength = useTransform(
        progress,
        [start + 0.3, start + 0.6],
        [0, 1],
    );

    const opacity = useTransform(
        progress,
        [start + 0.3, start + 0.31],
        [0, 1],
    );

    return (
        <g transform={shape.transform}>
            <motion.path
                d={shape.d}
                fill="none"
                stroke={shape.fill}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength, opacity }}
            />
        </g>
    );
}

export default function Footer() {
    const ref = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const [art, setArt] = useState<Art | null>(null);

    useEffect(() => {
        const abort = new AbortController();
        fetch(footerArt.src, { signal: abort.signal })
            .then((r) =>
                r.ok
                    ? r.text()
                    : Promise.reject(new Error(`${r.status} ${footerArt.src}`)),
            )
            .then((text) => setArt(parseArt(text)))
            .catch((e) => {
                if (e.name !== "AbortError") console.error(e);
            });
        return () => abort.abort();
    }, []);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end end"],
    });
    const smooth = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 30,
        restDelta: 0.001,
    });

    const done = useTransform(() => 1);
    const progress = reduceMotion ? done : smooth;

    const opacity = useTransform(progress, [0, 0.6], [0.15, 1]);
    const y = useTransform(progress, [0, 1], [-60, 0]);
    const photoOpacity = useTransform(progress, [0.7, 1], [0, 0.5]);

    return (
        <>
            <footer ref={ref} className="echo-footer">
                <div className="echo-footer-under">
                    <motion.div className="echo-footer-inner" style={{ opacity, y }}>
                        <div className="echo-footer-art">
                            {art && (
                                <svg
                                    viewBox={art.viewBox}
                                    preserveAspectRatio="xMidYMin slice"
                                    aria-hidden="true"
                                >
                                    {/* the base image*/}
                                    <motion.image
                                        href={footerPhoto.src}
                                        width={art.width}
                                        height={Number(art.viewBox.split(/[\s,]+/)[3])}
                                        style={{ opacity: photoOpacity }}
                                    />
                                    {/* the trace of the base image */}
                                    {art.shapes.map((shape, i) => (
                                        <TracedPath
                                            key={i}
                                            shape={shape}
                                            progress={progress}
                                            start={(i / art.shapes.length) * 0.4}
                                            strokeWidth={art.width / 1600}
                                        />
                                    ))}
                                </svg>
                            )}
                        </div>

                        <div className="echo-footer-content">
                            <div className="echo-footer-event">
                                <p className="echo-footer-name">ECHOHACK 2027</p>
                                <p>April 2027</p>
                                <p>University of Texas at Arlington</p>
                                <p>(TBD) Nedderman Hall,<br/>416 Yates St, Arlington, TX 76010</p>
                            </div>

                            <nav className="echo-footer-columns" aria-label="Footer">
                                {COLUMNS.map((column) => (
                                    <div key={column.title}>
                                        <h3>{column.title}</h3>
                                        <ul>
                                            {column.links.map(([label, href]) => (
                                                <li key={label}>
                                                    <a className="echo-footer-links" href={href}>{label}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </nav>

                            <div className="echo-footer-bottom">
                                <span>
                                    {/* TBD Change the email */}
                                    Interested in sponsoring? <a className="echo-footer-links" href="mailto:hello@example.com">(TBD) Email us</a>
                                </span>
                                <span>© 2026 ECHOHACK</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </footer>

            <style jsx global>{`

                .echo-footer {
                    position: relative;
                    width: 100%;
                    height: min(100svh, 900px);
                    clip-path: inset(0);
                    padding-top: 100svh;
                }

                .echo-footer-under {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: min(100svh, 900px);
                    background: var(--background);
                    color: var(--foreground);
                }

                .echo-footer-inner {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }

                .echo-footer-art {
                    position: relative;
                    flex: 1;
                    min-height: 0;
                    mask-image: linear-gradient(to bottom, var(--color-black) 55%, transparent 100%);
                }
                .echo-footer-art svg {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                }

                .echo-footer-content {
                    position: relative;
                    display: grid;
                    grid-template-columns: 1fr auto;
                    gap: 32px 48px;
                    box-sizing: border-box;
                    width: 100%;
                    max-width: 1300px;
                    margin: -40px auto 0;
                    padding: 0 40px 24px;
                }

                .echo-footer-event {
                    color: var(--muted);
                }

                .echo-footer-event p {
                    margin: 0 0 4px;
                }
                .echo-footer-event .echo-footer-name {
                    margin-bottom: 12px;
                    font-family: var(--font-thezore);
                    font-size: clamp(1.8rem, 4vw, 3rem);
                    line-height: 1;
                    color: var(--foreground);
                }

                .echo-footer-columns {
                    display: flex;
                    gap: 48px;
                }

                .echo-footer-columns h3 {
                    margin: 0 0 8px;
                    font-size: 0.95rem;
                    font-weight: 400;
                    color: var(--muted);
                }

                .echo-footer-columns ul {
                    margin: 0;
                    padding: 0;
                    list-style: none;
                }

                .echo-footer-columns li {
                    margin-bottom: 8px;
                    font-weight: 700;
                }

                .echo-footer-links {
                    color: var(--color-foreground);
                }

                .echo-footer-links:hover {
                    color: var(--accent);
                }

                .echo-footer-bottom {
                    grid-column: 1 / -1;
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    gap: 8px;
                    font-size: 0.85rem;
                    color: var(--muted);
                }

                /* Mobile */
                @media (max-width: 760px) {
                    .echo-footer-content {
                        grid-template-columns: 1fr;
                        gap: 20px;
                        padding: 0 16px 20px;
                        text-align: center;
                    }
                    .echo-footer-columns {
                        justify-content: center;
                        gap: 24px;
                    }

                    .echo-footer-bottom {
                        justify-content: center;
                        flex-direction: column;
                    }
                }
            `}</style>
        </>
    );
}