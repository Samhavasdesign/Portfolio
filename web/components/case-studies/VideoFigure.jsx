"use client";

import { useEffect, useRef } from "react";
import styles from "./caseStudy.module.css";

/** A silent, looping screen recording. It plays by itself unless the visitor asked for less motion. */
export default function VideoFigure({ src, label }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    videoRef.current.play().catch(() => {}); // Some browsers block it; the controls still work
  }, []);

  return <video ref={videoRef} src={src} aria-label={label} className={styles.video} controls muted loop playsInline preload="metadata" />;
}
