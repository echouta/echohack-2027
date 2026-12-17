"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Countdown from "./countdown";

/* id must match the id of the <section> in page.tsx */
const LINKS = [
  { id: "about", label: "About" },
  { id: "tracks", label: "Tracks" },
  { id: "speakers", label: "Speakers" },
  { id: "sponsors", label: "Sponsors" },
  { id: "schedule", label: "Schedule" },
  { id: "participate", label: "Participate" },
  { id: "faq", label: "FAQ" },
];

export default function NavMenu({ docked }: { docked: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  function go(id: string) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <nav className="echo-nav">
        <button
          type="button"
          className="echo-nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? "×" : "≡"}
        </button>
      </nav>

      {docked && (
        <>
          <div className="echo-dock echo-dock-countdown">
            <motion.div layoutId="eh-countdown" transition={{ duration: 0.8 }}>
              <div className="echo-countdown-size"><Countdown /></div>
            </motion.div>
          </div>
        </>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="echo-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    className={active === id ? "on" : ""}
                    onClick={() => go(id)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .echo-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 2000000;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 12px 18px;
          pointer-events: none;
        }

        .echo-nav button {
          pointer-events: auto;
          border: 0;
          cursor: pointer;
          background: #000;
          color: #fff;
          width: 48px;
          height: 48px;
          font-size: 30px;
          font-family: var(--font-craze);
          -webkit-text-stroke: 2px #000;
          paint-order: stroke fill;
          clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
        }

        .echo-nav button:hover {
          background: var(--accent);
        }

        .echo-dock {
          position: fixed;
          top: 12px;
          z-index: 1999998;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }

        .echo-dock-countdown {
          left: 0;
          right: 0;
        }

        .echo-countdown-size {
          zoom: 0.55;
          margin-top: 0;
        }

        @media (max-width: 640px) {
          .echo-countdown-size {
            zoom: 0.45;
          }
        }

        .echo-menu {
          position: fixed;
          inset: 0;
          z-index: 1999999;
          background: rgba(0, 0, 0, 0.92);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .echo-menu ul {
          list-style: none;
          margin: 0;
          padding: 0;
          width: min(86vw, 420px);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .echo-menu button {
          width: 100%;
          padding: 12px 0;
          border: 4px solid #fff;
          background: transparent;
          color: #fff;
          font-family: var(--font-craze);
          -webkit-text-stroke: 2px #000;
          paint-order: stroke fill;
          font-weight: 700;
          font-size: 1.5rem;
          text-transform: uppercase;
          cursor: pointer;
        }

        .echo-menu button:hover,
        .echo-menu button.on {
          background: var(--accent);
          border-color: var(--accent);
        }
      `}</style>
    </>
  );
}