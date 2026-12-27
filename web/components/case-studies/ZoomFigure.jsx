"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "./caseStudy.module.css";

/**
 * An image with a button that opens it large. `ratio` crops or letterboxes it so pairs line up;
 * without one it keeps its own shape.
 */
export default function ZoomFigure({ src, alt, width, height, ratio, fit = "cover", position, label, caption }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialogRef.current.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const onClose = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
  };

  return (
    <figure className={styles.figure}>
      {label && <p className="t-label">{label}</p>}
      <div className={styles.frame}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          onClick={show}
          style={{ aspectRatio: ratio ?? `${width} / ${height}`, objectFit: fit, objectPosition: position }}
        />
        <button type="button" className={`btn btn--icon ${styles.zoom}`} aria-label={`Enlarge: ${alt}`} onClick={show}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />
          </svg>
        </button>
      </div>
      {caption && <figcaption>{caption}</figcaption>}

      <dialog ref={dialogRef} className={styles.viewer} aria-label={alt} onClose={onClose}>
        <button type="button" className={`btn btn--icon ${styles.viewerClose}`} aria-label="Close" onClick={() => dialogRef.current.close()}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m3 3 10 10M13 3 3 13" />
          </svg>
        </button>
        {/* Clicking beside the image closes it. Escape and the button do the same. */}
        <div className={styles.viewerScroll} onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}>
          {open && <Image src={src} alt={alt} width={width} height={height} />}
        </div>
      </dialog>
    </figure>
  );
}
