/*
Best Overall  1st 2nd 3rd  
Best On Theme: Heroes 1st 2nd  
Best On Theme: Villains 1st 2nd  
Most Impactful 
Best in Robotics / Mechanical 
Best in Medical 
Best in Machine Learning 
Best Beginner's Project 
Best Visual Presentation / Design 
Best Interactive Media 
*/

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { assetSrc } from "./assets";

import overall from "@/assets/images/characters/superman.png";
import heroes from "@/assets/images/characters/batman.png";
import villains from "@/assets/images/characters/joker.png";
import impact from "@/assets/images/characters/wonderwoman.png";
import robotics from "@/assets/images/characters/optimus-prime.png";
import medical from "@/assets/images/characters/leo-tmnt.png";
import ml from "@/assets/images/characters/ironman.png";
import beginner from "@/assets/images/characters/spiderman.png";
import design from "@/assets/images/characters/sailor-moon.png";
import interactive from "@/assets/images/characters/link.png";

interface Track {
  id: string;
  title: string;
  short: string;
  image: StaticImageData;
  color: string;
  places: string[];
  desc: string[];
}

const TRACKS: Track[] = [
  {
    id: "overall",
    title: "Best Overall",
    short: "Overall",
    image: overall,
    color: "var(--color-deep-red)",
    places: ["1st", "2nd", "3rd"],
    desc: ["(TBD) The best project of the whole weekend.", "(TBD) Polish, idea and execution all count."],
  },
  {
    id: "heroes",
    title: "Best On Theme: Heroes",
    short: "Heroes",
    image: heroes,
    color: "var(--color-deep-blue)",
    places: ["1st", "2nd"],
    desc: ["(TBD) Build something a hero would carry.", "(TBD) Judged on how well it fits the theme."],
  },
  {
    id: "villains",
    title: "Best On Theme: Villains",
    short: "Villains",
    image: villains,
    color: "var(--color-light-purple)",
    places: ["1st", "2nd"],
    desc: ["(TBD) Build something a villain would love.", "(TBD) Judged on how well it fits the theme."],
  },
  {
    id: "impact",
    title: "Most Impactful",
    short: "Impact",
    image: impact,
    color: "var(--color-deep-green)",
    places: ["1st"],
    desc: ["(TBD) The project that could help the most people."],
  },
  {
    id: "robotics",
    title: "Best in Robotics / Mechanical",
    short: "Robotics",
    image: robotics,
    color: "var(--color-deep-yellow)",
    places: ["1st"],
    desc: ["(TBD) Moving parts, motors and clever mechanisms."],
  },
  {
    id: "medical",
    title: "Best in Medical",
    short: "Medical",
    image: medical,
    color: "var(--color-baby-blue)",
    places: ["1st"],
    desc: ["(TBD) Hardware that helps health and care."],
  },
  {
    id: "ml",
    title: "Best in Machine Learning",
    short: "ML",
    image: ml,
    color: "var(--color-terracota-brown)",
    places: ["1st"],
    desc: ["(TBD) Smart hardware powered by a trained model."],
  },
  {
    id: "beginner",
    title: "Best Beginner's Project",
    short: "Beginner",
    image: beginner,
    color: "var(--color-bright-yellow)",
    places: ["1st"],
    desc: ["(TBD) For teams where most hackers are first-timers."],
  },
  {
    id: "design",
    title: "Best Visual Presentation / Design",
    short: "Design",
    image: design,
    color: "var(--color-gray-blue)",
    places: ["1st"],
    desc: ["(TBD) Looks great, demos great, tells a story."],
  },
  {
    id: "interactive",
    title: "Best Interactive Media",
    short: "Interactive",
    image: interactive,
    color: "var(--color-silver)",
    places: ["1st"],
    desc: ["(TBD) Games, installations and things you can play with."],
  },
];

// gold / silver / bronze from palette
const MEDALS = ["var(--color-bright-yellow)", "var(--color-silver)", "var(--color-terracota-brown)"];

// Hollow pixel boxes on a fine grid, dissolving outward.
const GRID = 30;

interface Pixel {
  x: number;
  y: number;
  s: number;
  d: number;
  pop: number;
  blink: boolean;
  blinkDur: number;
  blinkDelay: number;
  white: boolean;
}

function buildPixels(): Pixel[] {
  const rand = seeded(23);
  const taken = new Set<string>();
  const out: Pixel[] = [];
  const c = (GRID - 1) / 2;

  const fits = (x: number, y: number, s: number) => {
    if (x + s > GRID || y + s > GRID) return false;
    for (let dy = 0; dy < s; dy++)
      for (let dx = 0; dx < s; dx++) if (taken.has(`${x + dx},${y + dy}`)) return false;
    return true;
  };

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const d = Math.hypot(x - c, y - c) / c;
      if (d > 1.05) continue;

      const p = 0.42 * Math.pow(Math.max(0, 1 - d * 0.9), 1.4) + 0.04;
      if (rand() > p) continue;

      let s = 1;
      const r = rand();
      if (r > 0.93 && d < 0.6) s = 3;
      else if (r > 0.78) s = 2;
      while (s > 1 && !fits(x, y, s)) s--;
      if (!fits(x, y, s)) continue;

      for (let dy = 0; dy < s; dy++)
        for (let dx = 0; dx < s; dx++) taken.add(`${x + dx},${y + dy}`);

      out.push({
        x,
        y,
        s,
        d: Math.min(d, 1),
        pop: Math.min(d, 1) * 0.5 + rand() * 0.15,
        blink: rand() < 0.3,
        blinkDur: 2.4 + rand() * 3.2,
        blinkDelay: 0.8 + rand() * 2,
        white: rand() < 0.2,
      });
    }
  }
  return out;
}

const PIXELS = buildPixels();

const DEBRIS = [
  { l: "6%", t: "22%", s: 18, k: "plus", d: 7, o: 0 },
  { l: "93%", t: "16%", s: 16, k: "tri", d: 9, o: 1.2 },
  { l: "48%", t: "7%", s: 12, k: "sq", d: 8, o: 2 },
  { l: "13%", t: "72%", s: 18, k: "tri", d: 10, o: 0.6 },
  { l: "87%", t: "60%", s: 20, k: "plus", d: 8, o: 1.8 },
  { l: "56%", t: "92%", s: 14, k: "sq", d: 11, o: 0.3 },
  { l: "30%", t: "40%", s: 10, k: "plus", d: 9, o: 2.4 },
];

// Helpers
// Deterministic PRNG
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function makeClips(seed: number, steps = 20) {
  const rand = seeded(seed);
  return Array.from({ length: steps + 1 }, () => {
    const top = Math.floor(rand() * 85);
    const bottom = Math.floor(rand() * (95 - top));
    return `inset(${top}% 0% ${bottom}% 0%)`;
  });
}

function GlitchTitle({ text }: { text: string }) {
  const clipsA = useMemo(() => makeClips(7), []);
  const clipsB = useMemo(() => makeClips(91), []);

  // font size shrinks with the number of characters
  const size = `min(2rem, calc(100cqw / ${(text.length * 0.6).toFixed(1)}))`;

  return (
    <h3 className="echo-title" aria-label={text} style={{ fontSize: size }}>
      <span className="echo-glitch">
        <span aria-hidden="true" className="echo-glitch-base">
          {text}
        </span>

        <motion.span
          aria-hidden="true"
          className="echo-glitch-layer echo-glitch-red"
          initial={{ clipPath: clipsA[0] }}
          animate={{ clipPath: clipsA }}
          transition={{ duration: 2, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
        >
          {text}
        </motion.span>

        <motion.span
          aria-hidden="true"
          className="echo-glitch-layer echo-glitch-blue"
          initial={{ clipPath: clipsB[0] }}
          animate={{ clipPath: clipsB }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
        >
          {text}
        </motion.span>
      </span>
    </h3>
  );
}

// mostly-idle glitch for small text
function FaintText({ children }: { children: string }) {
  return (
    <span className="echo-faint-wrap">
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="echo-faint echo-faint-a"
        animate={{ x: [0, 2, -2, 0, 0], opacity: [0, 0.4, 0.3, 0, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "linear", times: [0, 0.04, 0.08, 0.12, 1] }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="echo-faint echo-faint-b"
        animate={{ x: [0, -2, 2, 0, 0], opacity: [0, 0.35, 0.3, 0, 0] }}
        transition={{ duration: 4.3, repeat: Infinity, ease: "linear", times: [0, 0.04, 0.08, 0.12, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// a bar wipes across then uncovers the text
// used for description of tracks
function RevealLine({ children, delay }: { children: string; delay: number }) {
  return (
    <p className="echo-reveal">
      <motion.span
        className="echo-reveal-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.01, delay: delay + 0.28 }}
      >
        {children}
      </motion.span>

      <motion.span
        aria-hidden="true"
        className="echo-reveal-bar"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{
          clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 100%)"],
        }}
        transition={{ duration: 0.6, delay, times: [0, 0.5, 1], ease: "easeInOut" }}
      />
    </p>
  );
}

//Prizes 

const prizeVariants = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

function Prize({
  panelId,
  place,
  medal,
  src,
  open,
  onToggle,
}: {
  panelId: string;
  place: string;
  medal: string;
  src: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.li variants={prizeVariants} className={open ? "echo-prize is-open" : "echo-prize"}>
      <button
        type="button"
        className="echo-prize-btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="echo-medal" style={{ background: medal }} />
        <span className="echo-place">{place}</span>

        <span className="echo-prize-bar">
          <span className="echo-prize-tint" style={{ background: medal }} />
          <span className="echo-prize-fill" style={{ background: medal }} />
          <span className="echo-prize-text">
            <FaintText>(TBD) Prize</FaintText>
            <span className="echo-prize-icon" aria-hidden="true">
              {open ? "×" : "+"}
            </span>
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            className="echo-prize-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="echo-prize-view">
              <motion.img
                src={src}
                alt={`${place} place prize`}
                className="echo-prize-img"
                initial={{ clipPath: "inset(0 100% 0 0)", scale: 1.18 }}
                animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              />

              {/* very faint glitch: two tinted copies that flicker now and then */}
              <motion.img
                src={src}
                alt=""
                aria-hidden="true"
                className="echo-prize-img echo-prize-ghost echo-prize-ghost-a"
                animate={{
                  x: [0, 3, -3, 2, 0, 0],
                  opacity: [0, 0.3, 0.25, 0.3, 0, 0],
                  clipPath: [
                    "inset(20% 0 60% 0)",
                    "inset(45% 0 35% 0)",
                    "inset(10% 0 75% 0)",
                    "inset(65% 0 15% 0)",
                    "inset(30% 0 50% 0)",
                    "inset(30% 0 50% 0)",
                  ],
                }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "linear", times: [0, 0.06, 0.1, 0.15, 0.2, 1] }}
              />
              <motion.img
                src={src}
                alt=""
                aria-hidden="true"
                className="echo-prize-img echo-prize-ghost echo-prize-ghost-b"
                animate={{
                  x: [0, -3, 3, -2, 0, 0],
                  opacity: [0, 0.25, 0.3, 0.25, 0, 0],
                  clipPath: [
                    "inset(70% 0 10% 0)",
                    "inset(15% 0 70% 0)",
                    "inset(50% 0 30% 0)",
                    "inset(5% 0 85% 0)",
                    "inset(40% 0 40% 0)",
                    "inset(40% 0 40% 0)",
                  ],
                }}
                transition={{ duration: 4.1, repeat: Infinity, ease: "linear", times: [0, 0.06, 0.1, 0.15, 0.2, 1] }}
              />

              <span className="echo-prize-caption">(TBD) Prize name</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

//Roster 

interface TileProps {
  track: Track;
  i: number;
  selected: boolean;
  pull: { x: MotionValue<number>; y: MotionValue<number> };
  hovered: boolean;
  tileRef: (el: HTMLButtonElement | null) => void;
  onSelect: () => void;
  onHover: (h: boolean) => void;
  onMove: (e: React.PointerEvent<HTMLButtonElement>) => void;
}

function Tile({ track, i, selected, hovered, pull, tileRef, onSelect, onHover, onMove }: TileProps) {
  return (
    <motion.button
      ref={tileRef}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-label={track.title}
      tabIndex={selected ? 0 : -1}
      className={`echo-slot ${i < 5 ? "echo-slot-top" : "echo-slot-bottom"}`}
      onClick={onSelect}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 220, damping: 22, delay: i * 0.04 },
      }}
      viewport={{ once: true, amount: 0.2 }}
      animate={{ filter: selected || hovered ? "brightness(1)" : "brightness(0.55)" }}
      whileTap={{ scale: 0.95 }}
      style={{ skewX: -6 }}
    >
      <span className="echo-slot-clip">
        <motion.img
          src={track.image.src}
          alt=""
          className="echo-slot-img"
          style={{ skewX: 6, x: hovered ? pull.x : 0, y: hovered ? pull.y : 0 }}
          animate={{ scale: hovered || selected ? 1.5 : 1.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        <span
          className="echo-slot-label"
          style={{ background: selected ? "var(--accent)" : "var(--color-black)" }}
        >
          {track.short}
        </span>
      </span>

      {/* Accent frame only for the clicked tile */}
      <motion.span
        aria-hidden="true"
        className="echo-slot-selected"
        initial={false}
        animate={{ opacity: selected ? 1 : 0, scale: selected ? 1 : 1.08 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <motion.span
          className="echo-slot-selected-pulse"
          animate={selected ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
          transition={selected ? { duration: 1.1, repeat: Infinity } : { duration: 0.1 }}
        />
      </motion.span>
    </motion.button>
  );
}

export default function Tracks() {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [openPrize, setOpenPrize] = useState<string | null>(null);
  const [measureTick, setMeasureTick] = useState(0);

  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const placed = useRef(false);
  const [box, setBox] = useState({ x: 0, y: 0, w: 0, h: 0, instant: true });

  // Spring to hovered item
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pull = {
    x: useSpring(rawX, { stiffness: 300, damping: 20 }),
    y: useSpring(rawY, { stiffness: 300, damping: 20 }),
  };

  const track = TRACKS[index];

  function select(i: number, focus = false) {
    const n = (i + TRACKS.length) % TRACKS.length;
    setIndex(n);
    setOpenPrize(null);
    if (focus) tiles.current[n]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      select(index + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      select(index - 1, true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      select(index + 5, true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      select(index - 5, true);
    }
  }

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    rawY.set((e.clientY - (r.top + r.height / 2)) * 0.18);
  }

  function onHover(i: number, h: boolean) {
    setHover(h ? i : null);
    if (!h) {
      rawX.set(0);
      rawY.set(0);
    }
  }

  useEffect(() => {
    const onResize = () => setMeasureTick((t) => t + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (hover === null) return;
    const el = tiles.current[hover];
    if (!el) return;
    setBox({
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
      instant: !placed.current,
    });
    placed.current = true;
  }, [hover, measureTick]);

  return (
    <>
      <div className="echo-tracks" style={{ "--track": track.color } as React.CSSProperties}>
        <div aria-hidden="true" className="echo-tracks-fx">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={track.id}
              className="echo-ghost"
              initial={{ opacity: 0, x: 90 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -90 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <motion.span
                animate={{ x: [0, -80, 0] }}
                transition={{ duration: 24, ease: "easeInOut", repeat: Infinity }}
              >
                {track.short} {track.short}
              </motion.span>
            </motion.div>
          </AnimatePresence>

          <div className="echo-halftone-patch" />

          {DEBRIS.map((d, i) => (
            <motion.span
              key={i}
              className={`echo-debris echo-debris-${d.k}`}
              style={{ left: d.l, top: d.t, width: d.s, height: d.s }}
              animate={{ y: [0, -70], rotate: [0, 200], opacity: [0, 0.7, 0] }}
              transition={{ duration: d.d, delay: d.o, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>

        <div className="echo-tracks-inner">
          <header>
            <h2 className="echo-tracks-heading">Tracks</h2>
          </header>

          {/* Stage */}
          <div className="echo-stage">
            {/* Left: the enlarged character with everything strictly behind it */}
            <div className="echo-stage-portrait">
              {/* rays */}
              <AnimatePresence initial={false}>
                <motion.div
                  key={`burst-${track.id}`}
                  className="echo-burst"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="echo-burst-spin"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 80, ease: "linear", repeat: Infinity }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* hollow pixel boxes */}
              <div key={`px-${track.id}`} className="echo-pixels" aria-hidden="true">
                {PIXELS.map((p, i) => {
                    const color = p.white ? "rgb(255 255 255)" : track.color;
                    /* outer boxes fade toward transparent */
                    const strength = Math.round(100 - p.d * 55);

                    return (
                    <span
                        key={i}
                        className="echo-pixel"
                        style={
                        {
                            left: `calc(var(--u) * ${p.x})`,
                            top: `calc(var(--u) * ${p.y})`,
                            width: `calc(var(--u) * ${p.s})`,
                            height: `calc(var(--u) * ${p.s})`,
                            "--pd": `${p.pop.toFixed(2)}s`,
                        } as React.CSSProperties
                        }
                    >
                        <span
                        className={p.blink ? "echo-pixel-box is-blinking" : "echo-pixel-box"}
                        style={
                            {
                            borderColor: `color-mix(in srgb, ${color} ${strength}%, transparent)`,
                            "--bt": `${p.blinkDur.toFixed(2)}s`,
                            "--bd": `${p.blinkDelay.toFixed(2)}s`,
                            } as React.CSSProperties
                        }
                        />
                    </span>
                    );
                })}
              </div>

              {/* shockwave when the character changes */}
              <motion.span
                key={`ring-${track.id}`}
                aria-hidden="true"
                className="echo-shock"
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />

              {/* the character */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={track.id}
                  className="echo-portrait-frame"
                  initial={{ opacity: 0, x: -90, scale: 1.04 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <img src={track.image.src} alt="" className="echo-portrait-img" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: track title, prizes, track description */}
            <div className="echo-stage-info">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`title-${track.id}`}
                  className="echo-title-block"
                  initial={{ opacity: 0, x: 120, skewX: -16 }}
                  animate={{ opacity: 1, x: 0, skewX: 0 }}
                  exit={{ opacity: 0, x: -80, transition: { duration: 0.16 } }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                >
                  <GlitchTitle text={track.title} />
                  <motion.span
                    aria-hidden="true"
                    className="echo-title-rule"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                  />
                  <span className="echo-by">By (TBD)</span>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={`prizes-${track.id}`}
                  className="echo-prizes"
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}
                >
                  {track.places.map((p, i) => {
                    const k = `${track.id}-${i}`;
                    return (
                      <Prize
                        key={k}
                        panelId={`echo-prize-${k}`}
                        place={p}
                        medal={MEDALS[i]}
                        src={assetSrc("prizes", k, index + i + 3)}
                        open={openPrize === k}
                        onToggle={() => setOpenPrize((cur) => (cur === k ? null : k))}
                      />
                    );
                  })}
                </motion.ul>
              </AnimatePresence>

              <div className="echo-speech">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                  >
                    {track.desc.map((d, i) => (
                      <RevealLine key={d} delay={0.15 + i * 0.18}>
                        {d}
                      </RevealLine>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Roster */}
          <div className="echo-roster" role="tablist" aria-label="Prize tracks" onKeyDown={onKeyDown}>
            {TRACKS.map((t, i) => (
              <Tile
                key={t.id}
                track={t}
                i={i}
                selected={i === index}
                hovered={hover === i}
                pull={pull}
                tileRef={(el) => {
                  tiles.current[i] = el;
                }}
                onSelect={() => select(i)}
                onHover={(h) => onHover(i, h)}
                onMove={onMove}
              />
            ))}

            {/* Magnetic hover cursor */}
            <motion.span
              aria-hidden="true"
              className="echo-cursor"
              initial={false}
              animate={{
                x: box.x,
                y: box.y,
                width: box.w,
                height: box.h,
                opacity: hover === null ? 0 : 1,
              }}
              transition={
                box.instant
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 450, damping: 32, opacity: { duration: 0.12 } }
              }
              style={{ skewX: -6 }}
            >
              <motion.span className="echo-cursor-inner" style={{ x: pull.x, y: pull.y }} />
            </motion.span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .echo-tracks {
          position: relative;
          overflow: hidden;
          padding: 120px 20px;
          isolation: isolate;
        }

        /* Background effects */
        .echo-tracks-fx {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .echo-ghost {
          position: absolute;
          top: 9%;
          left: 0;
          white-space: nowrap;
          font-family: var(--font-thezore), "Thezore", var(--font-craze), sans-serif;
          font-weight: 700;
          font-size: clamp(6rem, 18vw, 16rem);
          line-height: 1;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 2px rgba(255, 255, 255, 0.07);
        }

        .echo-ghost span {
          display: inline-block;
        }

        /* small patch of dots to cover negative space */
        .echo-halftone-patch {
          position: absolute;
          right: 0;
          top: 12%;
          width: 340px;
          height: 300px;
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.5) 1.1px, transparent 1.7px);
          background-size: 9px 9px;
          opacity: 0.28;
          mask-image: radial-gradient(ellipse at 100% 40%, var(--color-black) 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at 100% 40%, var(--color-black) 0%, transparent 70%);
        }

        .echo-debris {
          position: absolute;
          display: block;
          opacity: 0;
        }

        .echo-debris-plus {
          background: var(--track);
          clip-path: polygon(
            35% 0, 65% 0, 65% 35%, 100% 35%, 100% 65%, 65% 65%,
            65% 100%, 35% 100%, 35% 65%, 0 65%, 0 35%, 35% 35%
          );
        }

        .echo-debris-tri {
          background: rgba(255, 255, 255, 0.7);
          clip-path: polygon(50% 0, 100% 100%, 0 100%);
        }

        .echo-debris-sq {
          border: 2px solid var(--track);
          box-sizing: border-box;
        }

        .echo-tracks-inner {
          position: relative;
          z-index: 1;
          max-width: 1300px;
          margin: 0 auto;
        }

        .echo-tracks-heading {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 4rem;
          color: var(--foreground);
          -webkit-text-stroke: 1px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
          letter-spacing: -0.05em;
          margin: 5px 0 48px;
          text-align: center;
        }

        /* Stage */
        .echo-stage {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: center;
          margin-bottom: 56px;
        }

        .echo-stage-portrait {
          position: relative;
          height: clamp(420px, 62vh, 620px);
        }

        .echo-burst {
          position: absolute;
          inset: -10% -20%;
          z-index: 0;
          opacity: 0.22;
          mask-image: radial-gradient(circle at 50% 55%, var(--color-black) 0%, transparent 62%);
          -webkit-mask-image: radial-gradient(circle at 50% 55%, var(--color-black) 0%, transparent 62%);
        }

        .echo-burst-spin {
          position: absolute;
          inset: -30%;
          background: repeating-conic-gradient(
            from 0deg at 50% 50%,
            var(--track) 0deg 4deg,
            transparent 4deg 11deg
          );
        }

        .echo-pixels {
            --u: clamp(10px, 1.7vw, 19px);
            position: absolute;
            left: 50%;
            top: 54%;
            width: calc(var(--u) * 30);
            height: calc(var(--u) * 30);
            transform: translate(-50%, -50%);
            z-index: 1;
            pointer-events: none;
        }

        .echo-pixel {
            position: absolute;
            display: block;
            opacity: 0;
            animation: echo-pixel-pop 0.3s ease-out var(--pd) forwards;
        }

        .echo-pixel-box {
            display: block;
            width: calc(100% - 2px);
            height: calc(100% - 2px);
            margin: 1px;
            border: 1.5px solid;
            box-sizing: border-box;
        }

        .echo-pixel-box.is-blinking {
            animation: echo-pixel-blink var(--bt) linear var(--bd) infinite;
        }

        @keyframes echo-pixel-pop {
            from {
                opacity: 0;
                transform: scale(0.3);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes echo-pixel-blink {
            0%, 70%, 78%, 100% {
                opacity: 1;
            }
            74% {
                opacity: 0.12;
            }
        }

        .echo-shock {
          position: absolute;
          left: 20%;
          top: 25%;
          width: 60%;
          aspect-ratio: 1;
          border-radius: 50%;
          border: 6px solid var(--track);
          z-index: 1;
        }

        .echo-portrait-frame {
          position: absolute;
          inset: 0;
          z-index: 2;
        }

        .echo-portrait-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: bottom center;
          transform: scale(1.08);
          transform-origin: bottom center;
          filter: drop-shadow(8px 8px 0 var(--color-black));
        }

        /* Info column */
        .echo-stage-info {
          display: flex;
          flex-direction: column;
          gap: 28px;
          min-width: 0;
        }

        .echo-title-block {
          display: block;
        }

        .echo-title {
            margin: 0;
            font-family: var(--font-thezore);
            font-weight: 700;
            line-height: 1;
            letter-spacing: -0.02em;
            text-transform: uppercase;
            color: var(--foreground);
            white-space: nowrap;
        }

        .echo-glitch {
            position: relative;
            display: inline-block;
        }

        .echo-glitch-base {
            display: block;
        }

        .echo-glitch-layer {
            position: absolute;
            inset: 0;
            display: block;
            white-space: nowrap;
            pointer-events: none;
            color: var(--foreground);
        }

        .echo-glitch-red {
            left: 2px;
            text-shadow: -2px 0 var(--accent);
        }

        .echo-glitch-blue {
            left: -2px;
            text-shadow: 2px 0 var(--color-deep-blue);
        }

        .echo-title-rule {
          display: block;
          width: 70%;
          height: 8px;
          margin-top: 14px;
          background: var(--accent);
          transform-origin: left;
          transform: skewX(-30deg);
        }

        .echo-by {
          display: inline-block;
          margin-top: 12px;
          padding: 2px 16px;
          background: var(--foreground);
          color: var(--color-black);
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
        }

        /* Prizes */
        .echo-prizes {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .echo-prize-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
          cursor: pointer;
          text-align: left;
        }

        .echo-prize-btn:focus-visible {
          outline: 3px dashed var(--foreground);
          outline-offset: 6px;
        }

        .echo-medal {
          flex: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 3px solid var(--color-black);
          box-shadow: 0 0 0 2px var(--foreground);
        }

        .echo-place {
          flex: none;
          width: 3.2ch;
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 1.4rem;
          text-transform: uppercase;
          -webkit-text-stroke: 0.1px var(--color-black);
        }

        .echo-prize-bar {
          position: relative;
          flex: 1;
          height: 44px;
          background: var(--color-black);
          overflow: hidden;
          transform: skewX(-12deg);
          transition: background 0.2s;
        }

        .echo-prize-btn:hover .echo-prize-bar {
          background: #141414;
        }

        .echo-prize-tint {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .is-open .echo-prize-tint {
          opacity: 0.22;
        }

        .echo-prize-fill {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 14px;
          transition: width 0.25s ease-out;
        }

        .echo-prize-btn:hover .echo-prize-fill,
        .is-open .echo-prize-fill {
          width: 26px;
        }

        .echo-prize-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 22px 0 38px;
          transform: skewX(12deg);
          font-weight: 700;
          font-size: 1.05rem;
        }

        .echo-prize-icon {
          font-family: var(--font-craze);
          font-size: 1.6rem;
          line-height: 1;
        }

        .echo-faint-wrap {
          position: relative;
          display: inline-block;
        }

        .echo-faint {
          position: absolute;
          left: 0;
          top: 0;
          opacity: 0;
          pointer-events: none;
        }

        .echo-faint-a {
          color: var(--accent);
        }

        .echo-faint-b {
          color: var(--color-deep-blue);
        }

        .echo-prize-panel {
          overflow: hidden;
        }

        .echo-prize-view {
          position: relative;
          margin: 14px 0 6px 36px;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: var(--color-black);
          clip-path: polygon(16px 0, 100% 0, calc(100% - 16px) 100%, 0 100%);
        }

        .echo-prize-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .echo-prize-ghost {
          mix-blend-mode: screen;
          opacity: 0;
          pointer-events: none;
        }

        .echo-prize-ghost-a {
          filter: saturate(2.2) hue-rotate(-30deg);
        }

        .echo-prize-ghost-b {
          filter: saturate(2.2) hue-rotate(150deg);
        }

        .echo-prize-caption {
          position: absolute;
          left: 0;
          bottom: 0;
          padding: 4px 26px 4px 28px;
          background: var(--accent);
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 0.95rem;
          text-transform: uppercase;
          clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
        }

        /* Speech box */
        .echo-speech {
          position: relative;
          background: var(--color-black);
          border-left: 8px solid var(--accent);
          padding: 24px 40px;
          min-height: 150px;
          clip-path: polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
        }

        .echo-reveal {
          position: relative;
          display: block;
          overflow: hidden;
          margin: 0 0 10px;
          font-size: clamp(1.1rem, 1.5vw, 1.4rem);
          line-height: 1.5;
        }

        .echo-reveal-bar {
          position: absolute;
          inset: 0;
          background: var(--accent);
          pointer-events: none;
        }

        /* Roster */
        .echo-roster {
          --row-shift: 8px;
          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
          padding: 20px 34px;
          max-width: 980px;
          margin: 0 auto;
        }

        .echo-roster::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: rgba(0, 0, 0, 0.6);
          transform: skewX(-6deg);
        }

        .echo-slot {
          position: relative;
          display: block;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          aspect-ratio: 4 / 3;
          min-width: 0;
        }

        .echo-slot-top {
          left: var(--row-shift);
        }

        .echo-slot-bottom {
          left: calc(var(--row-shift) * -1);
        }

        .echo-slot-clip {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: var(--color-black);
        }

        .echo-slot-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .echo-slot-label {
          position: absolute;
          left: 0;
          bottom: 0;
          padding: 3px 14px 3px 8px;
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: clamp(0.7rem, 1.2vw, 1rem);
          text-transform: uppercase;
          color: var(--foreground);
          -webkit-text-stroke: 0.1px var(--color-black);
          transition: background 0.2s;
        }

        .echo-slot-selected {
          position: absolute;
          inset: 0;
          border: 5px solid var(--accent);
          pointer-events: none;
        }

        .echo-slot-selected-pulse {
          position: absolute;
          inset: -10px;
          border: 3px solid var(--accent);
        }

        .echo-cursor {
          position: absolute;
          left: 0;
          top: 0;
          border: 5px solid var(--foreground);
          pointer-events: none;
          z-index: 2;
        }

        .echo-cursor-inner {
          position: absolute;
          inset: -10px;
          border: 2px solid rgba(255, 255, 255, 0.45);
        }

        .echo-slot:focus-visible {
          outline: 3px dashed var(--foreground);
          outline-offset: 6px;
        }

        /* Mobile */
        @media only screen and (max-width: 990px) {
          .echo-tracks {
            padding: 70px 12px;
          }

          .echo-tracks-heading {
            font-size: 3rem;
            margin-bottom: 28px;
          }

          .echo-stage {
            grid-template-columns: 1fr;
            gap: 28px;
            margin-bottom: 36px;
          }

          .echo-stage-portrait {
            height: clamp(300px, 50vh, 420px);
          }

          .echo-title {
            font-size: clamp(2rem, 9vw, 3rem);
          }

          .echo-prize-view {
            margin-left: 20px;
          }

          .echo-speech {
            min-height: 0;
            padding: 20px 28px;
          }

          .echo-roster {
            --row-shift: 3px;
            gap: 8px;
            padding: 14px 16px;
          }

          .echo-slot-label {
            font-size: 0.6rem;
            padding: 2px 8px 2px 5px;
          }

          .echo-cursor {
            border-width: 3px;
          }

          .echo-cursor-inner {
            inset: -6px;
          }

          .echo-slot-selected {
            border-width: 3px;
          }

          .echo-slot-selected-pulse {
            inset: -6px;
            border-width: 2px;
          }
        }
      `}</style>
    </>
  );
}