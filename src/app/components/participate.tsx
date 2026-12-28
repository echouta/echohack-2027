"use client"

import Link from "next/link";
import { StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Loading from "@/app/components/loading";

import applyHack from "@/assets/images/participate/apply.webp"
import applyVolunteer from "@/assets/images/participate/volunteer.webp"
import applyMentor from "@/assets/images/participate/mentor.webp"

const LOADING_MS = 2000; // extra wait for showing off

interface Method {
    id: string;
    title: string;
    desc: string[];
    image: StaticImageData;
    link: string | null;
}

const METHODS: Method[] = [
    {
        id: "Apply",
        title: "Hack Applications",
        desc: ["Hack applications are open", "HEEE HEE HAW"],
        image: applyHack,
        link: "/apply?method=hacker",
    },
    {
        id: "Volunteer",
        title: "Volunteer",
        desc: ["IEEE YAOI"],
        image: applyVolunteer,
        link: "/apply?method=volunteer",
    },
    {
        id: "Mentor",
        title: "Mentorship",
        desc: ["Drunk driving is illegal guys, don't do it.", "But if you were to, it would be convenient to at a drive thru"],
        image: applyMentor,
        link:  "/apply?method=mentor",
    }
];

export default function Participate() {
    const reduceMotion = useReducedMotion();
    const [busy, setBusy] = useState(false);
    const router = useRouter();

    return (
        <>
            {busy && (
                <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "var(--background)" }}>
                    <Loading />
                </div>
            )}
            <section className="echo-participate">
                <header>
                    <h2 className="echo-participate-title">How do I <br/> Participate?</h2>
                </header>
                {METHODS.map((m, i) => (
                    <motion.div
                        key={m.id}
                        className={`echo-participate-method echo-participate-${m.id.toLowerCase()}`}
                        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.08 }}
                    >
                        <div className="echo-participate-method-image-box">
                            <motion.img
                                className="echo-participate-method-image"
                                src={m.image.src}
                                alt=""
                                whileHover={reduceMotion ? undefined : { rotate: i % 2 ? 3 : -3, scale: 1.05 }}
                            />
                        </div>
                        <div className="echo-participate-method-body">
                            <h3 className="echo-participate-method-title">{m.title}</h3>
                            <div className="echo-participate-method-desc">
                                {m.desc.map((description, index) => (
                                    <p key={index}>{description}</p>
                                ))}
                            </div>
                            {m.link && (
                                <Link
                                    className="echo-participate-method-button"
                                    href={m.link}
                                    onNavigate={(e) => {
                                        e.preventDefault();
                                        setBusy(true);
                                        setTimeout(() => router.push(m.link!), LOADING_MS);
                                    }}
                                >
                                    {m.id}
                                </Link>
                            )}
                        </div>
                    </motion.div>
                ))}
            </section>
            <style jsx global>{`
                .echo-participate {
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 48px;
                    width: 100%;
                    background: var(--background);
                    color: var(--foreground);
                }

                .echo-participate header {
                    display: flex;
                    justify-content: center;
                    width: 100%;
                    margin-bottom: 20px;
                }

                .echo-participate-title {
                    font-family: var(--font-craze);
                    font-weight: 700;
                    font-size: 3.5rem;
                    color: var(--foreground);
                    -webkit-text-stroke: 0.5px var(--color-black);
                    text-shadow: 6px 6px 0 var(--accent);
                    letter-spacing: -0.05em;
                    margin: 0;
                    text-align: center;
                }

                .echo-participate-method {
                    --box: 200px;
                    display: grid;
                    grid-template-columns: var(--box) 1fr;
                    align-items: center;
                    gap: 40px;
                    width: 100%;
                    max-width: 680px;
                }

                .echo-participate-apply { --frame: 0.785; --nudge: 3px; }
                .echo-participate-volunteer { --frame: 0.85; --nudge: -1px; }
                .echo-participate-mentor { --frame: 0.83; --nudge: -2px; }

                .echo-participate-method-image-box {
                    align-self: center;
                    aspect-ratio: 1;
                }

                .echo-participate-method-image {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                }

                .echo-participate-method-body {
                    position: relative;
                    top: var(--nudge);
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    min-width: 0;
                    min-height: calc(var(--box) * var(--frame));
                }

                .echo-participate-method-title {
                    font-family: var(--font-thezore);
                    font-weight: 800;
                    font-size: 2rem;
                    line-height: 1;
                    text-transform: uppercase;
                    margin: -4px 0 10px;
                }

                .echo-participate-method-desc {
                    font-size: 1.05rem;
                    line-height: 1.3;
                }

                .echo-participate-method-desc p {
                    margin: 0;
                }

                .echo-participate-method-button {
                    margin-top: auto;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 160px;
                    min-height: 48px;
                    padding: 0 24px;
                    border-radius: 16px;
                    background: var(--color-white);
                    color: var(--color-black);
                    font-weight: 800;
                    text-transform: uppercase;
                    transition: translate 0.15s, rotate 0.15s, box-shadow 0.15s;
                }

                .echo-participate-apply .echo-participate-method-button {
                    background: var(--accent);
                    color: var(--color-white);
                }

                .echo-participate-method-button:hover,
                .echo-participate-method-button:focus-visible {
                    translate: -2px -3px;
                    rotate: -2deg;
                    box-shadow: 4px 5px 0 var(--accent);
                }

                .echo-participate-apply .echo-participate-method-button:hover,
                .echo-participate-apply .echo-participate-method-button:focus-visible {
                    box-shadow: 4px 5px 0 var(--color-white);
                }

                .echo-participate-method-button:focus-visible {
                    outline: 3px solid var(--color-gray-blue);
                    outline-offset: 4px;
                }

                /* Mobile */
                @media (max-width: 640px) {
                    .echo-participate { padding: 56px 20px; gap: 28px; }
                    .echo-participate-method { --box: 130px; gap: 16px; }
                    .echo-participate-method-title { font-size: 1.125rem; margin: -2px 0 4px; }
                    .echo-participate-method-desc { font-size: 0.875rem; margin-bottom: 4px; }
                    .echo-participate-method-desc p { line-height: 1.2; }
                    .echo-participate-method-button {
                        min-width: 110px;
                        min-height: 36px;
                        padding: 0 16px;
                        border-radius: 12px;
                        font-size: 0.8rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .echo-participate-method-button { transition: none; }
                }
            `}</style>
        </>
    )
}