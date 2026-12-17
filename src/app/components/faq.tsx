"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { assetSrc } from "./assets";

const ASSET_EXT: "png" | "svg" = "png";

const placeholderSrc = (p: Placeholder) =>
  `https://examples.motion.dev/photos/app-store/${p}.jpg`;



type Placeholder = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";

function imgSrc(item: CardItem) {
  return assetSrc(
    "faq",
    item.id,
    item.placeholder.charCodeAt(0) - "a".charCodeAt(0),
  );
}

interface CardItem {
  id: string; // also the asset filename: q1 -> q1.png / q1.svg
  placeholder: Placeholder; // temporary image, ignored once assets are live
  category: string;
  title: string;
  content: string;
  theme?: "light" | "dark";
}

//  Each layout is a list of rows; each number is a panel's relative
//  width in that row.
const LAYOUTS = {
  4: [
    [3, 2],
    [2, 3],
  ],
  3: [[1], [1, 1]],
  2: [[1], [1]],
} as const;

type LayoutKey = keyof typeof LAYOUTS;

const PAGES: { layout: LayoutKey; ids: string[] }[] = [
  { layout: 4, ids: ["q1", "q2", "q3", "q4"] },
  { layout: 3, ids: ["q5", "q6", "q7"] },
  { layout: 4, ids: ["q8", "q9", "q10", "q11"] },
];

const items: CardItem[] = [
  {
    id: "q1",
    placeholder: "a",
    category: "General",
    title: "Who can attend?",
    content: `
      <p class="big">
        Any student aged 18+ can sign up to be a hacker. Regardless of your
        experience, education, or background, as long as you are excited about
        learning, building, and having fun, we'd love for you to attend.
      </p>
      <p class="big">
        (TBD) If you are currently under the age of 18 AND do not attend UTA,
        unfortunately we will not be able to host you at ECHO-Hack 2027, but
        we hope to see you next year!
      </p>
    `,
    theme: "light",
  },
  {
    id: "q2",
    placeholder: "b",
    category: "Times",
    title: "What are the venue hours?",
    content: `
      <p class="big">
        (TBD) The venue will be open on Saturday, April 10th from 7 AM to
        Sunday, April 11th at 7 PM.
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q3",
    placeholder: "c",
    category: "Cost",
    title: "How much does it cost to attend?",
    content: `
      <p class="big">
        Nothing! ECHO-Hack is completely free for all accepted hackers.
      </p>
      <p class="big">
        Your registration covers meals, snacks, swag, workshops, and
        everything else you need for the weekend.
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q4",
    placeholder: "d",
    category: "Teams",
    title: "Do I need a team?",
    content: `
      <p class="big">
        Teams can have up to 4 members. You're welcome to sign up with
        friends, but you don't need a team to apply.
      </p>
      <p class="big">
        (TBD) If you're coming solo, we'll host a team-formation session at the
        start of the event so you can meet other hackers with similar
        interests.
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q5",
    placeholder: "e",
    category: "Experience",
    title: "What if I've never been to a hackathon?",
    content: `
      <p class="big">
        Perfect, this event is for you. Beginners are not just welcome,
        they're a big part of what makes the weekend fun.
      </p>
      <p class="big">
        (TBD) We'll have workshops, mentors, and organizers around the entire
        time to help you get unstuck and ship your first project.
      </p>
    `,
    theme: "light",
  },
  {
    id: "q6",
    placeholder: "f",
    category: "Packing",
    title: "What should I bring?",
    content: `
      <p class="big">
        Bring your laptop, charger, a valid student ID, and any hardware
        you want to hack on.
      </p>
      <p class="big">
        (TBD) If you plan to stay overnight, pack a sleeping bag, a pillow,
        and a few counting sheep.
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q7",
    placeholder: "g",
    category: "Food",
    title: "Will there be food?",
    content: `
      <p class="big">
        Yes! We'll provide meals, snacks, and drinks throughout the event
        so you can stay fueled while you build.
      </p>
      <p class="big">
        Dietary restrictions? Let us know when you register and we'll make
        sure there's something for you.
      </p>
    `,
    theme: "light",
  },
  {
    id: "q8",
    placeholder: "h",
    category: "Projects",
    title: "What can I build?",
    content: `
      <p class="big">
        (Super TBD) This is a hardware-focused hackathon, so we want you to design and
        create something physical, software only projects will not be judged.
      </p>
      <p class="big">
        Projects must be started at the event, but you're welcome to plan
        and brainstorm ahead of time.
      </p>
    `,
    theme: "light",
  },
  {
    id: "q9",
    placeholder: "a",
    category: "Submission",
    title: "What do I need to submit?",
    content: `
      <p class="big">
        (TBD) All teams are REQUIRED to complete a Devpost submission for their
        project to be considered for judging.
      </p>
      <p class="big">
        (TBD) Submitting a 2-minute video demo on Devpost is MANDATORY!
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q10",
    placeholder: "b",
    category: "Beginner Hackers",
    title: "What classifies a project as a 'beginner hack'?",
    content: `
      <p class="big">
        (TBD) A beginner hack is a project where 50% or more of the team
        members have never participated in a hackathon before. If
        you're not sure if your project qualifies, just ask us!
      </p>
    `,
    theme: "dark",
  },
  {
    id: "q11",
    placeholder: "c",
    category: "Judging",
    title: "How does judging work?",
    content: `
      <p class="big">
        Judging begins at (TBD) PM on Sunday and will be conducted 
        in-person. Participants will have their showcases in NH 100
        and judges will pop in and out to evaluate projects.
      </p>
      <p class="big">
        The specific setup and instructions will be communicated in
        person at the event.
      </p>
    `,
    theme: "dark",
  },
];

const cardTransition = {
  type: "spring" as const,
  visualDuration: 0.3,
  bounce: 0.2,
};

const openCardTransition = {
  type: "spring" as const,
  visualDuration: 0.4,
  bounce: 0.3,
};

const PAGES_PER_SPREAD = 2;

const spreads = Array.from(
  { length: Math.ceil(PAGES.length / PAGES_PER_SPREAD) },
  (_, i) => PAGES.slice(i * PAGES_PER_SPREAD, (i + 1) * PAGES_PER_SPREAD),
);

function useIsWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 991px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide;
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        d={dir === "left" ? "M15 4 7 12l8 8" : "M9 4l8 8-8 8"}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [spread, setSpread] = useState(0);
  const wide = useIsWide();

  const openItem = items.find((item) => item.id === openId);
  const byId = (id: string) => items.find((item) => item.id === id);

  const visiblePages = wide ? spreads[spread] : PAGES;

  function flip(delta: number) {
    setSpread((s) => Math.min(spreads.length - 1, Math.max(0, s + delta)));
  }

  function renderPage(page: (typeof PAGES)[number], pageIndex: number) {
    let cursor = 0;
    return (
      <div className="page" key={`page-${pageIndex}`}>
        {LAYOUTS[page.layout].map((row, rowIndex) => (
          <div className="row" key={rowIndex}>
            {row.map((weight, i) => {
              const id = page.ids[cursor++];
              const item = id ? byId(id) : undefined;
              if (!item) return null;
              const slantLeft = i > 0;
              const slantRight = i < row.length - 1;
              return (
                <div
                  key={item.id}
                  className={`panel ${item.theme || ""} ${
                    slantLeft ? "follow" : ""
                  }`}
                  style={
                    {
                      "--w": weight,
                      "--sl": slantLeft ? "var(--slant)" : "0px",
                      "--sr": slantRight ? "var(--slant)" : "0px",
                    } as React.CSSProperties
                  }
                >
                  <motion.div
                    layoutId={`card-${item.id}`}
                    transition={cardTransition}
                    className="card-content"
                    onClick={() => setOpenId(item.id)}
                  >
                    <div className="card-image-container">
                      <img
                        className="card-image"
                        src={imgSrc(item)}
                        alt=""
                      />
                    </div>
                    <div className="title-container">
                      <span className="h6">{item.category}</span>
                      <h2 className="h3">{item.title}</h2>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="app-store">
        <header>
          <h2 className="store-title">FAQ</h2>
        </header>

        <div className="stage">
          {wide && (
            <button
              type="button"
              className="arrow-button"
              onClick={() => flip(-1)}
              disabled={spread === 0}
              aria-label="Previous pages"
            >
              <Arrow dir="left" />
            </button>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={wide ? `spread-${spread}` : "scroll"}
              className={`spread ${wide ? "" : "stack"}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {visiblePages.map((page, i) => renderPage(page, i))}
            </motion.div>
          </AnimatePresence>

          {wide && (
            <button
              type="button"
              className="arrow-button"
              onClick={() => flip(1)}
              disabled={spread === spreads.length - 1}
              aria-label="Next pages"
            >
              <Arrow dir="right" />
            </button>
          )}
        </div>

        <AnimatePresence>
          {openItem && (
            <motion.div
              key="open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="overlay" onClick={() => setOpenId(null)} />

              <div
                className={`card-content-container open ${openItem.theme || ""}`}
              >
                <motion.div
                  layoutId={`card-${openItem.id}`}
                  transition={openCardTransition}
                  className="card-content"
                >
                  <div className="card-image-container">
                    <img
                      className="card-image"
                      src={imgSrc(openItem)}
                      alt=""
                    />
                  </div>

                  <div className="title-container">
                    <span className="h6">{openItem.category}</span>
                    <h2 className="h3">{openItem.title}</h2>
                  </div>

                  <div className="content-container small">
                    <div
                      dangerouslySetInnerHTML={{ __html: openItem.content }}
                    />
                  </div>

                  <button
                    type="button"
                    className="close-button"
                    onClick={() => setOpenId(null)}
                    aria-label="Close card"
                  >
                    ×
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        ::view-transition-image-pair(*) {
          mix-blend-mode: normal;
        }

        #sandbox {
          justify-content: flex-start;
        }

        body {
          scrollbar-gutter: stable;
        }

        .app-store {
          --slant: 36px;
          --gutter: 14px;
          --edge: 7px;
          --page-h: 760px;
          --open-img-h: 420px;

          margin: 0 auto;
          width: 100%;
          max-width: 1400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 150px 20px;
          box-sizing: border-box;
        }

        .app-store header {
          margin-bottom: 20px;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .app-store .store-title {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 4rem;
          color: var(--foreground);
          -webkit-text-stroke: 0.5px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
          letter-spacing: -0.05em;
          margin: 5px 0;
          text-align: center;
        }

        .app-store ul,
        .app-store li {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .app-store .stage {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }

        .app-store .spread {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          justify-content: center;
          gap: 28px;
        }

        .app-store .spread.stack {
          flex-direction: column;
          gap: 24px;
        }

        .app-store .page {
          flex: 0 1 calc(50% - 14px);
          min-width: 0;
          height: var(--page-h);
          display: flex;
          flex-direction: column;
          gap: var(--gutter);
          padding: var(--edge);
          box-sizing: border-box;
        }

        .app-store .spread.stack .page {
          flex: 0 0 auto;
          width: 100%;
        }

        .app-store .row {
          flex: 1 1 0;
          min-height: 0;
          display: flex;
          gap: var(--gutter);
        }

        .app-store .panel {
          position: relative;
          flex: var(--w) 1 0;
          min-width: 0;
          height: 100%;

          filter: drop-shadow(var(--edge) 0 0 var(--color-white))
            drop-shadow(calc(var(--edge) * -1) 0 0 var(--color-white))
            drop-shadow(0 var(--edge) 0 var(--color-white))
            drop-shadow(0 calc(var(--edge) * -1) 0 var(--color-white));
        }

        .app-store .panel.follow {
          margin-left: calc(var(--slant) * -1);
        }

        .app-store .panel .card-content {
          clip-path: polygon(
            var(--sl) 0,
            100% 0,
            calc(100% - var(--sr)) 100%,
            0 100%
          );
        }

        .app-store .arrow-button {
          flex: 0 0 auto;
          width: 64px;
          height: 140px;
          border: 0;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-black);
          color: var(--foreground);
          cursor: pointer;
          clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          transition:
            background 150ms,
            transform 150ms,
            opacity 150ms;
        }

        .app-store .arrow-button:hover:not(:disabled) {
          background: var(--accent);
          transform: scale(1.06);
        }

        .app-store .arrow-button:disabled {
          opacity: 0.25;
          cursor: default;
        }

        .app-store .card-content-container {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          pointer-events: none;
          flex-direction: column;
          justify-content: flex-end;
        }

        .app-store .card-content-container.open {
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          position: fixed;
          z-index: 1000001;
          overflow-y: auto;
          padding: 40px 0;
          justify-content: center;
          align-items: center;

          filter: drop-shadow(var(--edge) 0 0 var(--color-white))
            drop-shadow(calc(var(--edge) * -1) 0 0 var(--color-white))
            drop-shadow(0 var(--edge) 0 var(--color-white))
            drop-shadow(0 calc(var(--edge) * -1) 0 var(--color-white));
        }

        .app-store .card-content {
          pointer-events: auto;
          position: relative;
          background: var(--background-alt);
          overflow: hidden;
          width: 100%;
          height: 100%;
          margin: 0 auto;
          cursor: pointer;
        }

        .app-store .open .card-content {
          width: min(92vw, 900px);
          height: auto;
          min-height: 560px;
          max-width: 900px;
          overflow: hidden;
          pointer-events: auto;
          cursor: default;
          flex-shrink: 0;

          clip-path: polygon(
            var(--slant) 0,
            100% 0,
            calc(100% - var(--slant)) 100%,
            0 100%
          );
        }

        .app-store .card-image-container {
          overflow: hidden;
          height: 100%;
          position: relative;
        }

        .app-store .open .card-image-container {
          height: var(--open-img-h);
        }

        .app-store .card-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .app-store .card-image-container::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .app-store .dark .card-image-container::after {
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.75),
            rgba(0, 0, 0, 0) 70%
          );
        }

        .app-store .light .card-image-container::after {
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.85),
            rgba(255, 255, 255, 0) 70%
          );
        }

        .app-store .open .card-image-container,
        .app-store .open .title-container {
          z-index: 1;
        }

        .app-store .title-container {
          position: absolute;
          top: 22px;
          left: calc(var(--sl, 0px) + 22px);
          max-width: calc(100% - var(--sl, 0px) - var(--sr, 0px) - 44px);
          pointer-events: none;
        }

        .app-store .open .title-container {
          top: 40px;
          left: calc(var(--slant) + 30px);
          max-width: min(80%, 640px);
        }

        .app-store .title-container h2 {
          color: var(--foreground);
          margin: 10px 0;
          text-wrap: balance;
          font-family: var(--font-thezore);
          font-weight: 300;
          font-size: clamp(1.3rem, 2vw, 2.1rem);
          line-height: 1.05;
        }

        .app-store .open .title-container h2 {
          font-size: clamp(2rem, 5vw, 3.4rem);
        }

        .app-store .dark .h3 {
          color: var(--foreground);
          font-family: var(--font-thezore);
          font-weight: 300;
        }

        .app-store .light .h3 {
          color: var(--foreground-alt);
          font-family: var(--font-thezore);
          font-weight: 300;
        }

        .app-store .h6 {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 1.1rem;
          text-transform: uppercase;
          color: var(--foreground);
          -webkit-text-stroke: 0.5px var(--color-black);
          text-shadow: 3px 3px 0 var(--accent);
        }

        .app-store .overlay {
          inset: 0;
          z-index: 1000000;
          position: fixed;
          background: rgba(0, 0, 0, 0.8);
          will-change: opacity;
        }

        .app-store .content-container {
          padding: 45px calc(var(--slant) + 40px) 55px;
          width: 100%;
          box-sizing: border-box;
          color: var(--foreground-alt);
          background: var(--background-alt);
          font-size: 1.3rem;
          line-height: 1.6;
        }

        .app-store .content-container p.big {
          margin-bottom: 18px;
        }

        .app-store .close-button {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 3;
          width: 44px;
          height: 44px;
          border: 0;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          font-size: 30px;
          cursor: pointer;
        }

        @media only screen and (max-width: 990px) {
          .app-store {
            --slant: 16px;
            --gutter: 10px;
            --edge: 5px;
            --page-h: 560px;
            --open-img-h: 320px;
            padding: 60px 10px;
          }

          .app-store .store-title {
            font-size: 3rem;
          }

          .app-store .title-container {
            top: 14px;
            left: calc(var(--sl, 0px) + 14px);
            max-width: calc(100% - var(--sl, 0px) - var(--sr, 0px) - 28px);
          }

          .app-store .title-container h2 {
            font-size: 1.15rem;
          }

          .app-store .h6 {
            font-size: 0.85rem;
          }

          .app-store .open .title-container {
            top: 24px;
            left: calc(var(--slant) + 16px);
            max-width: calc(100% - var(--slant) - 40px);
          }

          .app-store .open .title-container h2 {
            font-size: 1.8rem;
          }

          .app-store .open .card-content {
            min-height: 0;
          }

          .app-store .card-content-container.open {
            padding: 20px 10px;
          }

          .app-store .content-container {
            padding: 28px calc(var(--slant) + 18px) 36px;
            font-size: 1.1rem;
          }
        }
      `}</style>
    </>
  );
}