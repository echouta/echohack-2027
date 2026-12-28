"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { assetSrc } from "@/app/components/assets";

interface Tab {
  id: string;
  label: string;
  body: string[];
}

const TABS: Tab[] = [
  {
    id: "event",
    label: "Event",
    body: [
      "(TBD) ECHO-Hack is a free, student-run hardware hackathon at UT Arlington.",
      "(TBD) Spend a weekend designing and building something physical with new friends.",
    ],
  },
  {
    id: "hardware",
    label: "Hardware",
    body: [
      "(TBD) Hardware, kits and tools available to hackers.",
      "(TBD) How to borrow parts and where to pick them up.",
    ],
  },
  {
    id: "theme",
    label: "Theme",
    body: ["(TBD) This year's theme will be announced here."],
  },
];

const list = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const line = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function About() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = TABS[index];

  function select(i: number, focus = false) {
    const n = (i + TABS.length) % TABS.length;
    setIndex(n);

    if (focus) refs.current[n]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      select(index + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      select(index - 1, true);
    }
  }

  return (
    <>
      <div className="echo-about">
        {/* Decorative animated comic background */}
        <div aria-hidden="true" className="echo-about-stripes">
          {/* Halftone dots concentrated around the content */}
          <div className="echo-about-halftone" />

          {/* Rotating red disc with horizontal transparent cutouts */}
          <motion.svg
            className="echo-comic-disc echo-comic-disc--one"
            viewBox="0 0 160 160"
            animate={reduce ? undefined : { rotate: [0, 360] }}
            transition={{
              duration: 24,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            <defs>
              <mask id="echo-disc-mask-one">
                <rect width="160" height="160" fill="white" />
                <path
                  d="
                    M0 28H160
                    M0 43H160
                    M0 58H160
                    M0 73H160
                    M0 88H160
                    M0 103H160
                    M0 118H160
                    M0 133H160
                  "
                  stroke="black"
                  strokeWidth="6"
                />
              </mask>
            </defs>

            <circle
              cx="80"
              cy="80"
              r="69"
              fill="var(--accent)"
              mask="url(#echo-disc-mask-one)"
            />
          </motion.svg>

          {/* Second disc rotates in the opposite direction */}
          <motion.svg
            className="echo-comic-disc echo-comic-disc--two"
            viewBox="0 0 160 160"
            animate={reduce ? undefined : { rotate: [0, -360] }}
            transition={{
              duration: 32,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            <defs>
              <mask id="echo-disc-mask-two">
                <rect width="160" height="160" fill="white" />
                <path
                  d="
                    M0 28H160
                    M0 43H160
                    M0 58H160
                    M0 73H160
                    M0 88H160
                    M0 103H160
                    M0 118H160
                    M0 133H160
                  "
                  stroke="black"
                  strokeWidth="6"
                />
              </mask>
            </defs>

            <circle
              cx="80"
              cy="80"
              r="69"
              fill="var(--accent)"
              mask="url(#echo-disc-mask-two)"
            />
          </motion.svg>

          {/* Expanding and contracting hollow circles */}
          <motion.span
            className="echo-comic-ring echo-comic-ring--one"
            animate={
              reduce
                ? undefined
                : {
                    scale: [0.7, 1.2, 0.7],
                    opacity: [0.85, 0.3, 0.85],
                  }
            }
            transition={{
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />

          <motion.span
            className="echo-comic-ring echo-comic-ring--two"
            animate={
              reduce
                ? undefined
                : {
                    scale: [1.15, 0.65, 1.15],
                    opacity: [0.25, 0.8, 0.25],
                  }
            }
            transition={{
              duration: 5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />

          <motion.span
            className="echo-comic-ring echo-comic-ring--three"
            animate={
              reduce
                ? undefined
                : {
                    scale: [0.8, 1.35, 0.8],
                    opacity: [0.7, 0.15, 0.7],
                  }
            }
            transition={{
              duration: 3.5,
              ease: "easeInOut",
              repeat: Infinity,
              delay: 0.8,
            }}
          />
        </div>

        <div className="echo-about-inner">
          <header>
            <h2 className="echo-about-title">About</h2>
            <h4 className="echo-about-subtitle"></h4>
          </header>

          <div className="echo-about-layout">
            <div
              className="echo-about-grid"
              role="tablist"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
            >
              {TABS.map((t, i) => {
                const sel = i === index;

                return (
                  <motion.button
                    key={t.id}
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={sel}
                    tabIndex={sel ? 0 : -1}
                    className={`echo-tile echo-tile-${i}`}
                    onClick={() => select(i)}
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      transition: {
                        type: "spring",
                        stiffness: 200,
                        damping: 22,
                        delay: i * 0.08,
                      },
                    }}
                    viewport={{ once: true, amount: 0.3 }}
                    animate={{
                      scale: sel ? 1.04 : 1,
                      filter: sel ? "brightness(1)" : "brightness(0.55)",
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      },
                    }}
                    whileHover={{ scale: sel ? 1.07 : 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{ skewX: -6 }}
                  >
                    <span className="echo-tile-clip">
                      <motion.img
                        src={assetSrc("about", t.id, i)}
                        alt=""
                        className="echo-tile-img"
                        initial={false}
                        animate={{ scale: sel ? 1.45 : 1.3 }}
                        transition={{
                          duration: 0.6,
                          ease: "easeOut",
                        }}
                        style={{ skewX: 6 }}
                      />

                      <motion.span
                        className="echo-tile-label"
                        initial={false}
                        animate={{
                          backgroundColor: sel ? "var(--accent)" : "var(--color-black)",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {t.label}
                      </motion.span>
                    </span>

                    {/* Cursor around the selected tile */}
                    <motion.span
                      aria-hidden="true"
                      className="echo-tile-cursor"
                      initial={false}
                      animate={{
                        opacity: sel ? 1 : 0,
                        scale: sel ? 1 : 1.08,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    >
                      <motion.span
                        className="pulse"
                        animate={
                          sel && !reduce
                            ? { opacity: [1, 0.35, 1] }
                            : { opacity: 1 }
                        }
                        transition={
                          sel && !reduce
                            ? { duration: 1.1, repeat: Infinity }
                            : { duration: 0.1 }
                        }
                      />
                    </motion.span>
                  </motion.button>
                );
              })}
            </div>

            <div className="echo-about-panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={tab.id}
                  role="tabpanel"
                  initial={{ opacity: 0, x: 70 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -70 }}
                  transition={{
                    duration: 0.22,
                    ease: "easeOut",
                  }}
                >
                  <h3>{tab.label}</h3>

                  <motion.div
                    variants={list}
                    initial="hidden"
                    animate="show"
                  >
                    {tab.body.map((p) => (
                      <motion.p key={p} variants={line}>
                        {p}
                      </motion.p>
                    ))}
                  </motion.div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .echo-about {
          position: relative;
          overflow: hidden;
          padding: 120px 20px;
          isolation: isolate;
        }

        .echo-about-stripes {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .echo-about-halftone {
          position: absolute;
          inset: 0;

          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.55) 1.1px,
            transparent 1.7px
          );

          background-size: 9px 9px;
          opacity: 0.55;

          mask-image:
            radial-gradient(
              ellipse 260px 300px at 2% 42%,
              var(--color-black) 0%,
              transparent 78%
            ),
            radial-gradient(
              ellipse 300px 280px at 98% 65%,
              var(--color-black) 0%,
              transparent 78%
            ),
            radial-gradient(
              ellipse 250px 190px at 65% 13%,
              var(--color-black) 0%,
              transparent 80%
            );

          mask-composite: add;
        }

        .echo-comic-disc {
          position: absolute;
          display: block;
          height: auto;
          overflow: visible;
          transform-origin: center;
        }

        .echo-comic-disc--one {
          top: 30%;
          left: -42px;
          width: clamp(110px, 13vw, 170px);
        }

        .echo-comic-disc--two {
          right: -32px;
          bottom: 12%;
          width: clamp(80px, 9vw, 120px);
        }

        .echo-comic-ring {
          position: absolute;
          display: block;
          border: 3px solid var(--accent);
          border-radius: 50%;
          box-sizing: border-box;
          will-change: transform, opacity;
        }

        .echo-comic-ring--one {
          top: 39%;
          left: -75px;
          width: 190px;
          height: 190px;
        }

        .echo-comic-ring--two {
          top: 57%;
          right: -90px;
          width: 230px;
          height: 230px;
        }

        .echo-comic-ring--three {
          bottom: 4%;
          left: 20%;
          width: 85px;
          height: 85px;
        }

        .echo-about-inner {
          position: relative;
          z-index: 1;
          max-width: 1300px;
          margin: 0 auto;
        }

        .echo-about-title {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 4rem;
          color: var(--foreground);
          -webkit-text-stroke: 1px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
          letter-spacing: -0.05em;
          margin: 5px 0;
          text-align: center;
        }

        .echo-about-layout {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 48px;
          align-items: stretch;
        }

        .echo-about-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 18px;
          height: clamp(480px, 70vh, 680px);
          padding: 12px;
        }

        .echo-tile {
          position: relative;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          display: block;
          min-width: 0;
        }

        .echo-tile-0 {
          grid-row: 1 / span 2;
        }

        .echo-tile-1 {
          margin-left: 35px;
        }

        .echo-tile-2 {
          margin-right: 35px;
        }

        .echo-tile-clip {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: var(--color-black);
        }

        .echo-tile-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .echo-tile-label {
          position: absolute;
          left: 0;
          bottom: 0;
          padding: 8px 28px 8px 20px;
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: clamp(1.4rem, 2.4vw, 2.2rem);
          text-transform: uppercase;
          color: var(--foreground);
          -webkit-text-stroke: 0.1px var(--color-black);
        }

        .echo-tile-cursor {
          position: absolute;
          inset: 0;
          border: 6px solid var(--foreground);
          pointer-events: none;
        }

        .echo-tile-cursor .pulse {
          position: absolute;
          inset: -14px;
          border: 4px solid var(--accent);
        }

        .echo-tile:focus-visible {
          outline: 3px dashed var(--foreground);
          outline-offset: 10px;
        }

        .echo-about-panel {
          background: var(--color-black);
          color: var(--foreground);
          padding: 40px 56px;
          min-height: 420px;
          clip-path: polygon(
            36px 0,
            100% 0,
            calc(100% - 36px) 100%,
            0 100%
          );
        }

        .echo-about-panel h3 {
          display: inline-block;
          margin: 0 0 24px;
          padding: 4px 32px 4px 20px;
          background: var(--accent);
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: clamp(2rem, 4vw, 3.2rem);
          line-height: 1.1;
          letter-spacing: -0.05em;
          text-transform: uppercase;
          color: var(--foreground);
          -webkit-text-stroke: 1px var(--color-black);
          clip-path: polygon(
            0 0,
            100% 0,
            calc(100% - 14px) 100%,
            0 100%
          );
        }

        .echo-about-panel p {
          margin: 0 0 20px;
          font-size: clamp(1.15rem, 1.6vw, 1.5rem);
          line-height: 1.55;
        }

        @media only screen and (max-width: 990px) {
          .echo-about {
            padding: 70px 12px;
          }

          .echo-about-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .echo-about-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-template-rows: 1fr;
            height: 130px;
            gap: 10px;
            padding: 8px;
          }

          .echo-tile-0 {
            grid-row: auto;
          }

          .echo-tile-1 {
            margin-left: 0;
          }

          .echo-tile-2 {
            margin-right: 0;
          }

          .echo-tile-label {
            font-size: 0.95rem;
            padding: 4px 14px 4px 10px;
          }

          .echo-about-panel {
            min-height: 0;
            padding: 28px 36px 36px;
            clip-path: polygon(
              18px 0,
              100% 0,
              calc(100% - 18px) 100%,
              0 100%
            );
          }

          .echo-comic-disc--one {
            width: 82px;
            left: -32px;
          }

          .echo-comic-disc--two {
            width: 65px;
            right: -28px;
          }

          .echo-comic-ring--one {
            width: 115px;
            height: 115px;
          }

          .echo-comic-ring--two {
            width: 135px;
            height: 135px;
          }

          .echo-comic-ring--three {
            width: 58px;
            height: 58px;
          }
        }

        /* Reduce decoration on very small screens */
        @media only screen and (max-width: 480px) {
          .echo-comic-disc--two {
            opacity: 0.6;
          }

          .echo-comic-ring--three {
            left: 8%;
          }

          .echo-about-halftone {
            background-size: 8px 8px;
            opacity: 0.4;
          }
        }
      `}</style>
    </>
  );
}