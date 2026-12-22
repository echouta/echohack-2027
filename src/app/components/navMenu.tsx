"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/* id must match the id of the <section> in page.tsx */
const LINKS = [
  { id: "about", label: "About" },
  { id: "tracks", label: "Tracks" },
  { id: "speakers", label: "Speakers" },
  { id: "sponsors", label: "Sponsors" },
  { id: "schedule", label: "Schedule" },
  { id: "livestream", label: "Livestream" },
  { id: "participate", label: "Participate" },
  { id: "faq", label: "FAQ" },
];

export default function NavMenu({ docked }: { docked: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [fullWidth, setFullWidth] = useState(48);

  useEffect(() => {
    const measure = () => {
      const badge = document.getElementById("mlh-trust-badge");
      const right = badge ? badge.getBoundingClientRect().left - 12 : window.innerWidth - 18;
      setFullWidth(right - 50);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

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
      <motion.div
        className="echo-bar"
        initial={false}
        animate={
          docked
            ? { width: fullWidth, height: 48, top: 12 }
            : { width: 48, height: 48, top: 12 }
        }
        transition={{ duration: 0.8, delay: docked ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
      />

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

      <a
        id="mlh-trust-badge"
        style={{
          display: "block",
          maxWidth: "100px",
          minWidth: "60px",
          position: "fixed",
          right: "50px",
          top: 0,
          width: "10%",
          zIndex: 10000,
        }}
        href="https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=white"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-white.svg"
          alt="Major League Hacking 2027 Hackathon Season"
          style={{ width: "100%" }}
        />
      </a>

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

        .echo-bar {
          position: fixed;
          left: 18px;
          z-index: 1999997;

          background: linear-gradient(
            to right, black, transparent, transparent
          );

          clip-path: polygon(
            12px 0,
            100% 0,
            calc(100% - 12px) 100%,
            0 100%
          );

          pointer-events: none;
          overflow: hidden;
        }

        .echo-bar::after {
          content: "";
          position: absolute;
          inset: 0;

          background-image: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.55) 1.1px,
            transparent 1.7px
          );

          background-size: 9px 9px;

          mask-image: linear-gradient(
            to right,
            transparent 50%,
            black 100%
          );

          -webkit-mask-image: linear-gradient(
            to right,
            transparent 50%,
            black 100%
          );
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
          clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
        }

        .echo-nav button:hover {
          background: var(--accent);
        }

        .echo-dock {
          position: fixed;
          top: 3px;
          z-index: 1999998;
          display: flex;
          justify-content: center;
          pointer-events: none;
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