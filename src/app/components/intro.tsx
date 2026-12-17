"use client";
 
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import Countdown from "./countdown";
import { useServerCountdown, UNLOCK_WINDOW_MS } from "../hooks/useServerCountdown";
import themedLogo from "../../assets/images/echo-hack_27_logo.png";
import plainLogo from "../../assets/images/echohack.svg";

const S = 160;
const H = S / 2;
const TURN = -45;
const FONT = "var(--font-craze)";
const outline = { WebkitTextStroke: "0.1px #000" } as const;

const FORCE_THEME: boolean | null = null;

function Face({ turn, axis = "Y", bg, fade, children }: {
  turn: number;
  axis?: "X" | "Y";
  bg: string;
  fade: MotionValue<number>;
  children?: React.ReactNode;
}) {
  const rot = axis === "Y" ? { rotateY: turn } : { rotateX: turn };
  return (
    <motion.div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", ...rot }}>
      <motion.div
        style={{
          position: "absolute", inset: 0, z: H, opacity: fade, background: bg, border: "1px solid #000",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT, fontWeight: 700, fontSize: 96, color: "#fff", userSelect: "none",
          ...outline,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
 
function Flap({ wall, color, lift, open, fade }: {
  wall: number;
  color: string;
  lift: number;
  open: MotionValue<number>;
  fade: MotionValue<number>;
}) {
  const side = {
    position: "absolute", inset: 0, border: "1px solid #000", backfaceVisibility: "hidden",
  } as const;
  return (
    <motion.div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", rotateY: wall }}>
      <motion.div
        style={{
          position: "absolute", top: "50%", left: "50%", width: 0, height: 0,
          transformStyle: "preserve-3d", y: -H + lift, z: H, rotateX: open,
        }}
      >
        <motion.div
          style={{
            position: "absolute", top: 0, left: -H, width: S, height: H,
            originX: 0.5, originY: 0, rotateX: -90, transformStyle: "preserve-3d",
          }}
        >
          <motion.div style={{ ...side, background: "#cfcfcf", opacity: fade }} />
          <motion.div style={{ ...side, background: color, rotateY: 180, opacity: fade }} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
 
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const BOUNCE: [number, number, number, number] = [0.34, 1.4, 0.64, 1];
 
export default function Intro({ docked, onDock }: {
  docked: boolean;
  onDock: (logoSrc: string) => void;
}) {
  const reduce = useReducedMotion();
  const countdown = useServerCountdown();
  const themed =
    FORCE_THEME ?? (countdown !== null && countdown.remainingMs <= UNLOCK_WINDOW_MS);
 
  const themedRef = useRef(themed);
  useEffect(() => {
    themedRef.current = themed;
    document.documentElement.dataset.theme = themed ? "on" : "off";
  }, [themed]);
 
  const started = useRef(false);
  const [logo, setLogo] = useState<typeof themedLogo | null>(null);
 
  const spinX = useMotionValue(-1000);
  const spinY = useMotionValue(TURN);
  const [gone, setGone] = useState(false);
 
  const shakeY = useMotionValue(0);
  const shakeRX = useMotionValue(0);
  const shakeRY = useMotionValue(0);
  const shakeRZ = useMotionValue(0);
  const riseY = useMotionValue(0);
  const growY = useMotionValue(0);
  const growScale = useMotionValue(0.4);
  const logoFade = useMotionValue(0);
  const logoY = useTransform(() => 48 + riseY.get() + growY.get());
  const exitY = useMotionValue(0);
  const exitTurn = useMotionValue(0);
  const fade = useMotionValue(1);
  const openA = useMotionValue(0);
  const openB = useMotionValue(0);
 
  useEffect(() => {
    if (reduce) {
      spinX.set(0);
      return;
    }
    animate(spinX, 0, { duration: 1, ease: EASE });
    animate(spinY, TURN + 720, { duration: 1, ease: EASE });
  }, [reduce, spinX, spinY]);
 
  async function play() {
    if (started.current) return;
    started.current = true;
 
    if (!reduce) {
      const shake = {
        duration: 0.8,
        times: [0, 0.12, 0.28, 0.44, 0.6, 0.76, 0.88, 1],
        ease: "easeInOut" as const,
      };
      await Promise.all([
        animate(shakeY, [0, -8, 0, -6, 0, -3, 0, 0], shake),
        animate(shakeRX, [0, 9, -9, -8, 8, 4, -2, 0], shake),
        animate(shakeRY, [0, 5, -5, 4, -4, 2, -1, 0], shake),
        animate(shakeRZ, [0, -9, 9, -8, 7, -4, 2, 0], shake),
      ]);
    }
 
    const art = themedRef.current ? themedLogo : plainLogo;
    setLogo(art);
 
    if (!reduce) {
      const exit = { duration: 1.2, delay: 2, ease: [0.55, 0, 0.8, 0.4] as [number, number, number, number] };
      const grow = { duration: 0.7, delay: 2, ease: "easeOut" as const };
      await Promise.all([
        animate(openA, -140, { duration: 0.7, ease: BOUNCE }),
        animate(openB, -140, { duration: 0.7, delay: 0.55, ease: BOUNCE }),
        animate(riseY, -176, { duration: 0.9, delay: 1.1, ease: EASE }),
        animate(growY, 128, grow),
        animate(growScale, 1, grow),
        animate(logoFade, 1, { duration: 0.3, delay: 1.1 }),
        animate(exitY, 192, exit),
        animate(exitTurn, 540, exit),
        animate(fade, 0, { duration: 1.2, delay: 2, ease: "linear" }),
      ]);
    }
 
    if (reduce) {
      riseY.set(-48);
      growScale.set(1);
      logoFade.set(1);
    }
    setGone(true);
    onDock(art.src);
  }
 
  const ratio = logo ? logo.width / logo.height : 1;
  const bigH = Math.min(275, 320 / ratio);
 
  return (
    <section
      style={{
        position: "relative", width: "100%", minHeight: "100svh",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", padding: "0 16px", boxSizing: "border-box",
        background: "linear-gradient(to top, #1f1f1f, #adc5cf)",
      }}
    >
      <h1
        style={{
          margin: 0, fontFamily: FONT, fontWeight: 700, lineHeight: 1, color: "#fff",
          fontSize: "clamp(2.2rem, 8vw, 3rem)", textAlign: "center",
          textShadow: "6px 6px 0 var(--accent)", ...outline,
        }}
      >
        ECHOHack 2027
      </h1>
      <span style={{ fontFamily: "var(--font-thezore)", fontSize: "0.75rem", marginTop: 6 }}>
        Save the date
      </span>
      <span
        style={{
          fontFamily: FONT, fontWeight: 700, fontSize: "1.5rem", color: "#fff",
          textShadow: "4px 4px 0 var(--accent)", ...outline,
        }}
      >
        April 10, 2027
      </span>
 
      <div
        role="button"
        tabIndex={0}
        aria-label="Open the box"
        onClick={play}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            play();
          }
        }}
        style={{
          position: "relative", width: S, height: S, flexShrink: 0,
          marginTop: 80, marginBottom: 32, cursor: logo ? "default" : "pointer",
        }}
      >
        {!gone && (
          <motion.div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", rotateX: -36 }}>
            <motion.div
              style={{
                position: "relative", width: "100%", height: "100%",
                transformStyle: "preserve-3d", x: spinX, rotateY: spinY,
              }}
            >
              <motion.div
                style={{
                  position: "absolute", inset: 0, transformStyle: "preserve-3d",
                  originX: 0.5, originY: 1, originZ: 0,
                  y: shakeY, rotateX: shakeRX, rotateY: shakeRY, rotateZ: shakeRZ,
                }}
              >
                <motion.div
                  style={{
                    position: "absolute", inset: 0, transformStyle: "preserve-3d",
                    y: exitY, rotateY: exitTurn,
                  }}
                >
                  <Face fade={fade} turn={180} bg="#e6e6e6" />
                  <Face fade={fade} turn={-90} bg="#838383" />
                  <Face fade={fade} turn={-90} axis="X" bg="#cfcfcf" />
                  <Face fade={fade} turn={0} bg="var(--accent)">EH</Face>
                  <Face fade={fade} turn={90} bg="#adc5cf">27</Face>
                  <Flap fade={fade} wall={90} color="#adc5cf" lift={-1} open={openA} />
                  <Flap fade={fade} wall={-90} color="#adc5cf" lift={-1} open={openA} />
                  <Flap fade={fade} wall={0} color="var(--accent)" lift={0} open={openB} />
                  <Flap fade={fade} wall={180} color="var(--accent)" lift={0} open={openB} />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
 
        {logo && (
          <motion.div
            layout
            layoutDependency={docked}
            transition={{ layout: { duration: 0.8, ease: EASE } }}
            className={docked ? "echo-docked-logo" : undefined}
            style={
              docked
                ? {
                    position: "fixed",
                    top: 12,
                    left: 0,
                    right: 0,
                    margin: "0 auto",
                    width: "auto",
                    height: 95,
                    zIndex: 1999998,
                    pointerEvents: "none",
                    display: "flex",
                    justifyContent: "center",
                  }
                : {
                    position: "absolute",
                    top: H - bigH / 2,
                    left: H - (bigH * ratio) / 2,
                    width: bigH * ratio,
                    height: bigH,
                    zIndex: 1,
                    pointerEvents: "none",
                  }
            }
          >
            <motion.img
              src={logo.src}
              alt="ECHOHack logo"
              style={{
                display: "block",
                width: docked ? "auto" : "100%",
                height: "100%",
                y: logoY,
                scale: growScale,
                opacity: logoFade,
              }}
            />
          </motion.div>
        )}
      </div>
 
      <div style={{ marginTop: -120 }}>
        {docked ? (
          <div aria-hidden style={{ visibility: "hidden" }}><Countdown /></div>
        ) : (
          <motion.div layoutId="eh-countdown"><Countdown /></motion.div>
        )}
      </div>
      <style jsx global>{`
        .echo-docked-logo {
          height: 95px;
        }

        @media (max-width: 640px) {
          .echo-docked-logo {
            height: 64px;
          }
        }
      `}</style>
    </section>
  );
}