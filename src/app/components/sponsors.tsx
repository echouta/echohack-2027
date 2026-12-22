"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { assetSrc } from "./assets";

import spo1 from "@/assets/images/placeholders/coco.png";
import spo2 from "@/assets/images/placeholders/coco.png";
import spo3 from "@/assets/images/placeholders/coco.png";
import spo4 from "@/assets/images/placeholders/coco.png";
import spo5 from "@/assets/images/placeholders/coco.png";
import spo6 from "@/assets/images/placeholders/coco.png";
import spo7 from "@/assets/images/placeholders/coco.png";
import spo8 from "@/assets/images/placeholders/coco.png";
import spo9 from "@/assets/images/placeholders/coco.png";
import spo10 from "@/assets/images/placeholders/coco.png";
import spo11 from "@/assets/images/placeholders/coco.png";
import spo12 from "@/assets/images/placeholders/coco.png";
import spo13 from "@/assets/images/placeholders/coco.png";
import spo14 from "@/assets/images/placeholders/coco.png";
import spo15 from "@/assets/images/placeholders/coco.png";

enum Tier {
  Title,
  Platinum,
  Gold,
  Silver,
  Bronze
}

const TIERS = [
  Tier.Title,
  Tier.Platinum,
  Tier.Gold,
  Tier.Silver,
  Tier.Bronze,
];

interface Sponsor {
  id: string;
  name: string;
  tier: Tier;
  logo: StaticImageData;
}

const SPONSORS: Sponsor[] = [
  {
    id: "spo1",
    name: "AMERICA CA CAWWWW",
    tier: Tier.Title,
    logo: spo1,
  },
  {
    id: "spo2",
    name: "placeholder",
    tier: Tier.Platinum,
    logo: spo2,
  },
  {
    id: "spo3",
    name: "placeholder",
    tier: Tier.Platinum,
    logo: spo3,
  },
  {
    id: "spo4",
    name: "placeholder",
    tier: Tier.Gold,
    logo: spo4,
  },
  {
    id: "spo5",
    name: "placeholder",
    tier: Tier.Gold,
    logo: spo5,
  },
  {
    id: "spo6",
    name: "placeholder",
    tier: Tier.Gold,
    logo: spo6,
  },
  {
    id: "spo7",
    name: "placeholder",
    tier: Tier.Gold,
    logo: spo7,
  },
  {
    id: "spo8",
    name: "placeholder",
    tier: Tier.Silver,
    logo: spo8,
  },
  {
    id: "spo9",
    name: "placeholder",
    tier: Tier.Silver,
    logo: spo9,
  },
  {
    id: "spo10",
    name: "placeholder",
    tier: Tier.Silver,
    logo: spo10,
  },
  {
    id: "spo11",
    name: "placeholder",
    tier: Tier.Silver,
    logo: spo11,
  },
  {
    id: "spo12",
    name: "placeholder",
    tier: Tier.Silver,
    logo: spo12,
  },
  {
    id: "spo13",
    name: "placeholder",
    tier: Tier.Bronze,
    logo: spo13,
  },
  {
    id: "spo14",
    name: "placeholder",
    tier: Tier.Bronze,
    logo: spo14,
  },
  {
    id: "spo15",
    name: "placeholder",
    tier: Tier.Bronze,
    logo: spo15,
  },
];

const tierClass = (tier: Tier) => `sponsors-${Tier[tier].toLowerCase()}`;
const tierName = (tier: Tier) => Tier[tier];
const color = (tier: Tier) =>
  ({ "--tier": `var(--tier-${Tier[tier].toLowerCase()})` }) as React.CSSProperties;

export default function Sponsors() {
  const reduce = useReducedMotion();

  return (
    <>
      <div className="echo-sponsors">
        {/* roughens the frame edges so they look like chalk */}
        <svg width="0" height="0" aria-hidden="true">
          <filter id="echo-chalk">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
          </filter>
        </svg>

        <header>
          <h2 className="echo-sponsors-title">Sponsors</h2>
        </header>

        {TIERS.map((t) => (
          <section key={t} className={tierClass(t)} style={color(t)} aria-label={`${tierName(t)} sponsors`}>
            {SPONSORS.filter((s) => s.tier === t).map(({ id, name, logo }, i) => (
              <motion.div
                key={id}
                className="echo-sp-item"
                initial={reduce ? false : { opacity: 0, scale: 1.35, rotate: i % 2 ? 6 : -6 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 420, damping: 22, delay: i * 0.07 }}
                whileHover={{ y: -8 }}
              >
                <div className="echo-sp-box">
                  <span className="echo-sp-chalk" />
                  <img className={`${tierClass(t)}-logo`} src={logo.src} alt={name} />
                  <span className="echo-sp-marker"></span>
                </div>
              </motion.div>
            ))}
          </section>
        ))}
      </div>

      <style jsx global>{`
        .echo-sponsors {
          width: 100vw; overflow: hidden; padding: 120px 20px; box-sizing: border-box;
          background: var(--background); color: var(--foreground);
        }

        .echo-sponsors header {
          margin-bottom: 20px;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .echo-sponsors-title {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 3.5rem;
          color: var(--foreground);
          -webkit-text-stroke: 0.5px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
          letter-spacing: -0.05em;
          margin: 5px 0;
          text-align: center;
        }

        .echo-sponsors section {
          display: flex; flex-wrap: wrap; justify-content: center; gap: 40px 32px;
          max-width: 1100px; margin: 0 auto 56px;
        }
        .sponsors-title { --size: 560px; }
        .sponsors-platinum { --size: 390px; }
        .sponsors-gold { --size: 240px; }
        .sponsors-silver { --size: 185px; }
        .sponsors-bronze { --size: 150px; }

        .echo-sp-item { width: var(--size); text-align: center; }
        .echo-sp-box { position: relative;}
        .echo-sp-chalk {
          position: absolute; inset: 0; border: 5px solid var(--color-white-alt);
          filter: url(#echo-chalk); pointer-events: none;
        }
        .echo-sp-box img {
          width: 100%; height: 100%; box-sizing: border-box; padding: 9%; object-fit: contain;
        }
        .echo-sp-marker {
          position: absolute; left: -12px; bottom: 20px; width: 25%; padding: 10px 0;
          background: var(--tier); transform: skewX(24deg); transition: width 0.25s ease-out;
        }
        .echo-sp-item:hover .echo-sp-marker { width: 35%; }
        .echo-sp-marker span {
          display: block; transform: skewX(-24deg);
          font-family: var(--font-craze); font-weight: 700; text-transform: uppercase;
          font-size: clamp(0.6rem, 1.3vw, 0.95rem);
        }
        .sponsors-title .echo-sp-marker span { font-size: 1.4rem; }

        @media only screen and (max-width: 700px) {
          .echo-sponsors { padding: 70px 16px; }
          .echo-sponsors-title { font-size: 3rem; }
          .echo-sponsors section { gap: 24px 16px; margin-bottom: 36px; }
          .sponsors-title { --size: 100%; }
          .sponsors-platinum { --size: 82%; }
          .sponsors-gold { --size: calc(50% - 8px); }
          .sponsors-silver { --size: calc(33.33% - 11px); }
          .sponsors-bronze { --size: calc(28% - 11px); }
          .echo-sp-marker { left: -6px; width: 68%; }
          .sponsors-silver .sponsors-bronze{ font-size: 0.65rem; }
        }
      `}</style>
    </>
  );
}