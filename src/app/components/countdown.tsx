"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const DEFAULT_TARGET = "2027-04-10T07:00:00-06:00";
const TILT = -36;
const TURN = -45;

const FONT = "var(--font-craze)";
const outlineP = {
  WebkitTextStroke: "1px var(--accent)",
} as const;

const outlineS = {
  WebkitTextStroke: "1px var(--color-black)",
} as const;

interface Parts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getParts(target: number): Parts {
  const s = Math.floor(Math.max(0, target - Date.now()) / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/* one digit that rolls up when it changes */
function Digit({ char }: { char: string }) {
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        width: "0.75em",
        height: "1.2em",
        overflow: "hidden",
      }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={char}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Unit({ value, label, size }: { value: number; label: string; size: number }) {
  const text = String(value).padStart(2, "0");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1,
          color: "#fff",
          textShadow: "4px 4px 0 var(--accent)",
          ...outlineP,
        }}
      >
        {text.split("").map((c, i) => (
          <Digit key={i} char={c} />
        ))}
      </div>
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: Math.max(11, size * 0.3),
          textTransform: "uppercase",
          color: "#fff",
          ...outlineS,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* two flat walls standing below the cube corner's edge */
function Wall({
  turn,
  width,
  height,
  show,
  children,
}: {
  turn: number;
  width: number;
  height: number;
  show: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: -width / 2,
        top: -height / 2,
        width,
        height,
        rotateY: turn,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          z: width / 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Countdown({ target = DEFAULT_TARGET }: { target?: string }) {
  const [parts, setParts] = useState<Parts | null>(null);
  const [W, setW] = useState(300);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setParts(getParts(t));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const update = () => setW(mq.matches ? 220 : 300);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const p = parts ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const height = W * 0.42;
  const size = W * 0.22;
  const ready = parts !== null;

  return (
    <div
      role="timer"
      aria-label={`${p.days} days, ${p.hours} hours, ${p.minutes} minutes, ${p.seconds} seconds`}
      style={{ position: "relative", width: W * 1.5, height: W * 0.85, flexShrink: 0 }}
    >
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          rotateX: TILT,
        }}
      >
        <motion.div
          initial={{ rotateY: TURN - 90 }}
          animate={{ rotateY: TURN }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
          style={{ width: 0, height: 0, transformStyle: "preserve-3d" }}
        >
          <Wall turn={0} width={W} height={height} show={ready}>
            <Unit value={p.days} label="Days" size={size} />
            <Unit value={p.hours} label="Hours" size={size} />
          </Wall>
          <Wall turn={90} width={W} height={height} show={ready}>
            <Unit value={p.minutes} label="Minutes" size={size} />
            <Unit value={p.seconds} label="Seconds" size={size} />
          </Wall>
        </motion.div>
      </motion.div>
    </div>
  );
}