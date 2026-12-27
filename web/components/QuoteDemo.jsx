"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./QuoteDemo.module.css";

const DIR = "/images/quote-demo/";

/** Order matters: later frames paint over earlier ones. Timing lives in the CSS module. */
const FRAMES = [
  { file: "2-menu", cls: styles.f2 },
  { file: "3-checked", cls: styles.f3 },
  { file: "4-filtered", cls: styles.f4 },
  { file: "5-panel", cls: `${styles.f5} ${styles.panelPage}` },
  { shade: true, cls: `${styles.f5} ${styles.panelShade}` },
  { file: "5-panel", cls: `${styles.slide} ${styles.panelSheet}` },
  { file: "6-quote", cls: styles.f6 },
  { file: "7-collapsed", cls: styles.f7 },
  { file: "8-room", cls: styles.f8 },
  { file: "9-confirm", cls: styles.f9 },
  { file: "10-deleted", cls: styles.f10 },
  { file: "11-search", cls: styles.f11 },
  { file: "13-settled", cls: styles.f13 },
];

const FRAME_SRCS = [...new Set(FRAMES.filter((f) => f.file).map((f) => `${DIR}${f.file}.jpg`))];

/**
 * Shows the first screen right away. The other frames load after the page has
 * finished, and the loop starts once all of them are ready. Visitors who prefer
 * reduced motion or save data keep the still image and download nothing more.
 */
export default function QuoteDemo() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.connection?.saveData) return;

    let cancelled = false;
    const load = async () => {
      try {
        await Promise.all(
          FRAME_SRCS.map((src) => {
            const img = new window.Image();
            img.src = src;
            return img.decode();
          }),
        );
        if (!cancelled) setReady(true);
      } catch {
        // A frame failed to load: keep the still image.
      }
    };

    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", load);
    };
  }, []);

  return (
    <div>
      <div className={styles.shot}>
        <Image
          src={`${DIR}1-list.jpg`}
          alt="Waterworks quotes and orders: filtering the list, opening a quote in the side panel, then swapping one product for another in a room"
          width={1280}
          height={800}
          className={styles.still}
          loading="eager"
          fetchPriority="high"
        />
        {ready && (
          <div className={styles.layer} aria-hidden="true">
            {FRAMES.map((frame, i) =>
              frame.shade ? (
                <div key={i} className={`${styles.frame} ${frame.cls}`} />
              ) : (
                <Image
                  key={i}
                  src={`${DIR}${frame.file}.jpg`}
                  alt=""
                  width={1280}
                  height={800}
                  className={`${styles.frame} ${frame.cls}`}
                  loading="eager"
                  decoding="sync"
                />
              ),
            )}
            <svg className={`${styles.cursor} ${styles.cur}`} viewBox="0 0 24 24">
              <path
                d="M3 2l7.5 18 2.6-7.3L20.5 10z"
                fill="#111"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
