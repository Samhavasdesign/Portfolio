"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import lab from "./labProject.module.css";

const SIZES = "(max-width: 999px) 100vw, 50vw";

/**
 * The hero recording, silent and looping. The opening frame shows right away and the video loads
 * after the page has. Visitors who prefer reduced motion get the finished list as a still instead.
 */
export default function LabHeroVideo({ src, start, done, alt }) {
  const videoRef = useRef(null);
  const [load, setLoad] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.connection?.saveData) return;
    const begin = () => setLoad(true);
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    return () => window.removeEventListener("load", begin);
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <Image src={start} alt={alt} fill sizes={SIZES} priority className={lab.heroStart} />
      <Image src={done} alt={alt} fill sizes={SIZES} className={lab.heroDone} />
      {load && (
        <>
          <video
            ref={videoRef}
            src={src}
            className={lab.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          />
          <button type="button" className={lab.heroPause} onClick={toggle} aria-label={paused ? "Play the recording" : "Pause the recording"}>
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d={paused ? "M4.5 2.5v11l9-5.5z" : "M4 3h3v10H4zM9 3h3v10H9z"} />
            </svg>
          </button>
        </>
      )}
    </>
  );
}
