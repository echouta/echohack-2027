"use client";

import { useEffect, useRef, useState } from "react";

import type { StaticImageData } from "next/image";

import coco1 from "@/assets/images/loading/coco-1.webp";
import coco2 from "@/assets/images/loading/coco-2.webp";

// frames in play order
const FRAMES: StaticImageData[] = [coco1, coco2];

const FRAME_MS = 240;
const DOT_MS = 400;

export default function Loading() {
  const [frame, setFrame] = useState(0);
  const [dots, setDots] = useState(1);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let ready = false;
    let cancelled = false;

    const sync = () => {
      window.clearInterval(timer);
      if (!ready || motion.matches) {
        setFrame(0);
        return;
      }
      timer = window.setInterval(
        () => setFrame((f) => (f + 1) % FRAMES.length),
        FRAME_MS
      );
    };

    Promise.all(imgRefs.current.map((img) => img?.decode()))
      .then(() => {
        if (cancelled) return;
        ready = true;
        sync();
      })
      .catch(() => {
        // a frame failed to decode, so stay on the first one
      });

    motion.addEventListener("change", sync);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setDots((d) => (d + 1) % 4), DOT_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="echo-loader" role="status">
      <span className="echo-loader-sr">Loading</span>

      <div className="echo-loader-inner" aria-hidden="true">
        <div className="echo-loader-art">
          {FRAMES.map((img, i) => (
            <img
              key={img.src}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={img.src}
              width={img.width}
              height={img.height}
              alt=""
              draggable={false}
              style={{ opacity: i === frame ? 1 : 0 }}
            />
          ))}
        </div>

        <p className="echo-loader-text">
          Loading
          {/* hidden dots */}
          {[1, 2, 3].map((n) => (
            <span key={n} style={{ visibility: n <= dots ? "visible" : "hidden" }}>
              .
            </span>
          ))}
        </p>
      </div>

      <style jsx global>{`
        .echo-loader {
          container-type: inline-size;
          display: grid;
          place-items: center;
          width: 100%;
          height: 100%;
          min-height: 100dvh;
          color: var(--foreground);
        }

        .echo-loader-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(2rem, 4cqw, 4rem);
          width: min(80cqw, 560px, 90dvh);
        }

        .echo-loader-art {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 2;
        }

        .echo-loader-art img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .echo-loader-text {
          margin: 0;
          font-family: var(--font-thezore), sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 12cqw, 5.5rem);
          line-height: 1;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .echo-loader-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}