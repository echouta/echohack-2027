
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { StaticImageData } from "next/image";
import {
  animate,
  useAnimate,
  useInView,
  useReducedMotion,
} from "motion/react";

import sp1 from "@/assets/images/placeholders/coco.png";
import sp2 from "@/assets/images/placeholders/coco.png";
import sp3 from "@/assets/images/placeholders/coco.png";
import sp4 from "@/assets/images/placeholders/coco.png";

interface Speaker {
  id: string;
  keynote: boolean;
  name: string;
  image: StaticImageData;
  roles: string[];
  desc?: string;
}

const SPEAKERS: Speaker[] = [
  {
    id: "sp1",
    keynote: true,
    name: "Name Namerson",
    image: sp1,
    roles: [
      "Founder of Nvidia",
      "Founder of AMD",
      "Founder of Intel",
    ],
    desc: "(TBD) Description of the keynote speaker.",
  },
  {
    id: "sp2",
    keynote: false,
    name: "REDACTED",
    image: sp2,
    roles: ["REDACTED"],
  },
  {
    id: "sp3",
    keynote: false,
    name: "Some Guy Off The Street",
    image: sp3,
    roles: ["Founder & CEO of da world (self-appointed)"],
  },
  {
    id: "sp4",
    keynote: false,
    name: "THE Gray",
    image: sp4,
    roles: ["THE Gray"],
  },
];

const BLAST =
  "1,20 29,29 34,-4 47,26 68,6 68,31 104,22 79,45 98,59 76,64 87,91 62,76 50,100 40,77 14,90 24,66 -4,60 22,47";

const SPARKLES = [
  [8, 16, 13, 1.3],
  [18, 76, 9, 1.9],
  [52, 4, 8, 2.5],
  [64, 82, 14, 1.6],
  [80, 22, 9, 2.2],
];

function createQuake() {
  const pieces = new Set<HTMLElement>();

  const center = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();

    return [
      r.left + r.width / 2,
      r.top + r.height / 2,
    ];
  };

  function hit(source: HTMLElement, power: number) {
    const [sx, sy] = center(source);

    pieces.forEach((el) => {
      if (el === source || source.contains(el)) {
        return;
      }

      const [ex, ey] = center(el);
      const dist = Math.hypot(ex - sx, ey - sy) || 1;
      const parent = el.contains(source);

      const amp = power * (
        parent ? 0.5 : Math.max(0, 1 - dist / 700)
      );

      if (!amp) {
        return;
      }

      const x = parent
        ? 0
        : ((ex - sx) / dist) * amp;

      const y = parent
        ? amp
        : ((ey - sy) / dist) * amp;

      animate(
        el,
        {
          x: [0, x, -x * 0.6, x * 0.25, 0],
          y: [0, y, -y * 0.6, y * 0.25, 0],
        },
        {
          duration: 0.45,
          delay: parent ? 0 : dist / 2500,
        },
      );
    });
  }

  return { pieces, hit };
}

const QuakeContext =
  createContext<ReturnType<typeof createQuake> | null>(null);

function Piece({
  children,
  className = "",
  delay = 0,
  power = 14,
  tilt = -6,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  power?: number;
  tilt?: number;
}) {
  const quake = useContext(QuakeContext)!;
  const reduce = useReducedMotion();

  const wrap = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);

  const [scope, run] = useAnimate<HTMLDivElement>();

  const inView = useInView(wrap, {
    once: true,
    amount: 0.4,
  });

  useEffect(() => {
    const el = wrap.current!;

    quake.pieces.add(el);

    return () => {
      quake.pieces.delete(el);
    };
  }, [quake]);

  async function slam(wait = 0) {
    if (reduce) {
      run(scope.current, { opacity: 1 }, { duration: 0 });
      return;
    }

    if (busy.current) {
      return;
    }

    busy.current = true;

    await run(
      scope.current,
      {
        opacity: [0, 1, 1],
        scale: [1.7, 1.35, 1],
        y: [-50, -30, 0],
        rotate: [tilt, tilt * 0.6, 0],
      },
      {
        duration: 0.34,
        delay: wait,
        times: [0, 0.4, 1],
        ease: "easeIn",
      },
    );

    if (wrap.current && flash.current) {
      quake.hit(wrap.current, power);

      animate(
        flash.current,
        {
          opacity: [1, 0],
          scale: [1, 1.12],
        },
        { duration: 0.4 },
      );

      await run(
        scope.current,
        { scale: [0.94, 1.02, 1] },
        { duration: 0.22 },
      );
    }

    busy.current = false;
  }

  useEffect(() => {
    if (inView) {
      slam(delay);
    }
  }, [inView]);

  return (
    <div
      ref={wrap}
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        slam();
      }}
    >
      <div
        ref={scope}
        className="echo-piece"
        style={{ opacity: 0 }}
      >
        {children}
        <span
          ref={flash}
          aria-hidden="true"
          className="echo-flash"
        />
      </div>
    </div>
  );
}

export default function Speakers() {
  const [quake] = useState(createQuake);

  const keynotes = SPEAKERS.filter((s) => s.keynote);
  const others = SPEAKERS.filter((s) => !s.keynote);

  return (
    <QuakeContext.Provider value={quake}>
      <div className="echo-speakers">
        <Piece power={10}>
          <h2 className="echo-speakers-title">
            Speakers
          </h2>
        </Piece>

        {keynotes.map((s, i) => (
          <article
            key={s.id}
            className={
              i % 2 ? "echo-key is-flipped" : "echo-key"
            }
          >
            <span
              aria-hidden="true"
              className="echo-speaker-stripes"
            />

            <div className="echo-key-inner">
              <div className="echo-art">
                <Piece
                  className="echo-blast"
                  delay={0.3}
                  power={12}
                  tilt={i % 2 ? 12 : -12}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    overflow="visible"
                  >
                    <polygon
                      points={BLAST}
                      fill="var(--color-black)"
                      transform="translate(2.5 3)"
                    />

                    <polygon
                      points={BLAST}
                      fill="var(--foreground)"
                      stroke="var(--color-black)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </Piece>

                <Piece
                  className="echo-cutout"
                  delay={0.55}
                  power={18}
                  tilt={i % 2 ? -8 : 8}
                >
                  <img src={s.image.src} alt={s.name} />
                </Piece>

                {SPARKLES.map(([top, left, size, delay]) => (
                  <svg
                    key={`${top}-${left}`}
                    aria-hidden="true"
                    className="echo-sparkle"
                    viewBox="0 0 24 24"
                    style={{
                      top: `${top}%`,
                      left: `${left}%`,
                      width: `${size}%`,
                      animationDelay: `${delay}s`,
                    }}
                  >
                    <path d="M12 0Q13.5 10.5 24 12Q13.5 13.5 12 24Q10.5 13.5 0 12Q10.5 10.5 12 0Z" />
                  </svg>
                ))}
              </div>

              <Piece
                className="echo-info"
                delay={0.85}
                power={10}
              >
                <span className="echo-tag">
                  Keynote speaker
                </span>

                <h3>{s.name}</h3>

                <p className="echo-roles">
                  {s.roles.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </p>

                {s.desc && <p>{s.desc}</p>}
              </Piece>
            </div>
          </article>
        ))}

        {others.length > 0 && (
          <>
            <Piece power={10}>
              <h3 className="echo-others-title">
                Other speakers
              </h3>
            </Piece>

            <ul className="echo-others">
              {others.map((s, i) => (
                <li key={s.id}>
                  <Piece
                    className="echo-card"
                    delay={(i % 3) * 0.28}
                    tilt={i % 2 ? 9 : -9}
                  >
                    <span className="echo-card-clip">
                      <img src={s.image.src} alt="" />
                    </span>
                  </Piece>

                  <h4>{s.name}</h4>

                  {s.roles.map((r) => (
                    <p key={r}>{r}</p>
                  ))}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <style jsx global>{`
        .echo-speakers {
          width: 100vw;
          overflow: hidden;
          padding: 120px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 56px;
          color: var(--foreground);
          isolation: isolate;
        }

        .echo-piece {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .echo-flash {
          position: absolute;
          inset: 0;
          border: 5px solid var(--foreground);
          opacity: 0;
          pointer-events: none;
        }

        .echo-blast .echo-flash,
        .echo-cutout .echo-flash,
        .echo-info .echo-flash {
          display: none;
        }

        .echo-speakers-title,
        .echo-others-title,
        .echo-info h3,
        .echo-tag,
        .echo-others h4 {
          font-family: var(--font-craze);
          font-weight: 700;
          text-transform: uppercase;
        }

        .echo-speakers-title {
          margin: 0;
          padding: 0 12px;
          font-size: 4rem;
          letter-spacing: -0.05em;
          -webkit-text-stroke: 1px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
        }

        .echo-key {
          position: relative;
          width: 100%;
        }

        .echo-speaker-stripes {
          position: absolute;
          left: -20px;
          right: -20px;
          bottom: 6%;
          height: 30rem;
          background: var(--accent);
          pointer-events: none;
          transform: skewY(-3deg);
        }

        .echo-key.is-flipped .echo-speaker-stripes {
          transform: skewY(3deg);
        }

        .echo-key-inner {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
          max-width: 1040px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .echo-art {
          position: relative;
          aspect-ratio: 1;
        }

        .echo-blast,
        .echo-cutout {
          position: absolute;
          inset: 0;
        }

        .echo-blast svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .echo-cutout img {
          position: absolute;
          inset: 19%;
          width: 62%;
          height: 62%;
          object-fit: contain;
        }

        .echo-info h3 {
          margin: 16px 0;
          font-family: var(--font-thezore);
          font-size: clamp(2.2rem, 5vw, 4rem);
          line-height: 0.95;
          letter-spacing: -0.04em;
          -webkit-text-stroke: 1px var(--color-black);
          text-shadow: 5px 5px 0 var(--color-black);
        }

        .echo-info p {
          margin: 0 0 12px;
          font-family: var(--font-thezore);
          font-weight: 700;
          font-size: clamp(1rem, 1.4vw, 1.2rem);
          line-height: 1.5;
          text-shadow: 2px 2px 0 var(--color-black);
        }

        .echo-roles span {
          display: block;
        }

        .echo-tag {
          display: inline-block;
          padding: 4px 24px 4px 16px;
          background: var(--color-black);
          font-size: 1.1rem;
          clip-path: polygon(
            0 0,
            100% 0,
            calc(100% - 10px) 100%,
            0 100%
          );
        }

        .echo-key.is-flipped .echo-art {
          order: 2;
        }

        .echo-key.is-flipped .echo-blast svg {
          scale: -1 1;
        }

        .echo-others-title {
          margin: 0;
          padding: 4px 32px;
          background: var(--accent);
          font-size: 2rem;
          -webkit-text-stroke: 1px var(--color-black);
          clip-path: polygon(
            14px 0,
            100% 0,
            calc(100% - 14px) 100%,
            0 100%
          );
        }

        .echo-others {
          list-style: none;
          margin: 0;
          padding: 0 20px;
          width: 100%;
          max-width: 900px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 28px 18px;
        }

        .echo-others li {
          width: calc((100% - 36px) / 3);
          max-width: 240px;
          text-align: center;
        }

        .echo-card {
          aspect-ratio: 3 / 4;
          cursor: pointer;
        }

        .echo-card-clip {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: var(--color-black);
          border: 5px solid var(--foreground);
          transform: skewX(-6deg);
          transition: border-color 0.2s;
        }

        .echo-card:hover .echo-card-clip {
          border-color: var(--accent);
        }

        .echo-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transform: skewX(6deg) scale(1.3);
          transition: transform 0.4s ease-out;
        }

        .echo-card:hover img {
          transform: skewX(6deg) scale(1.5);
        }

        .echo-others h4 {
          margin: 12px 0 4px;
          font-size: clamp(0.8rem, 1.6vw, 1.2rem);
        }

        .echo-others p {
          margin: 0;
          font-family: var(--font-thezore);
          font-size: clamp(0.75rem, 1.3vw, 1rem);
        }

        .echo-card-clip::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          translate: -120% 0;
          background: linear-gradient(
            105deg,
            transparent 35%,
            rgb(255 255 255 / 0.4) 45% 55%,
            transparent 65%
          );
        }

        .echo-card:hover .echo-card-clip::after {
          translate: 120% 0;
          transition: translate 0.6s ease-out;
        }

        .echo-sparkle {
          position: absolute;
          z-index: 2;
          aspect-ratio: 1;
          overflow: visible;
          pointer-events: none;
          fill: #ffe135;
          stroke: var(--color-black);
          stroke-width: 1.5;
          paint-order: stroke;
          filter: drop-shadow(0 0 6px #ffe135);
          animation: echo-twinkle 1.8s ease-in-out infinite both;
        }

        @keyframes echo-twinkle {
          0% {
            opacity: 0;
            scale: 0;
            rotate: -45deg;
          }

          30% {
            opacity: 1;
            scale: 1;
            rotate: 0deg;
          }

          60%,
          100% {
            opacity: 0;
            scale: 0;
            rotate: 45deg;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .echo-card-clip::after {
            display: none;
          }

          .echo-sparkle {
            animation: none;
          }
        }

        @media only screen and (max-width: 700px) {
          .echo-speakers {
            padding: 70px 0;
            gap: 32px;
          }

          .echo-speakers-title {
            font-size: 3rem;
          }

          .echo-speaker-stripes {
            height: 88px;
            bottom: 2%;
          }

          .echo-key-inner {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 0 24px;
          }

          .echo-art {
            width: 100%;
            max-width: 360px;
            margin: 0 auto;
          }

          .echo-key.is-flipped .echo-art {
            order: 0;
          }

          .echo-others {
            gap: 24px 8px;
            padding: 0 12px;
          }

          .echo-others li {
            width: calc((100% - 16px) / 3);
          }
        }
      `}</style>
    </QuakeContext.Provider>
  );
}