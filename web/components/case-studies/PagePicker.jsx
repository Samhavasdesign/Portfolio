"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./caseStudy.module.css";

/** Buttons that switch which full-page design shows in the scrolling frame. */
export default function PagePicker({ pages }) {
  const [current, setCurrent] = useState(pages[0]);
  const alt = `${current.name} page, desktop and mobile`;

  return (
    <div className={styles.figure}>
      <div className={styles.buttons} role="group" aria-label="Choose a page">
        {pages.map((page) => (
          <button key={page.name} type="button" className={`btn ${styles.pick}`} aria-pressed={page === current} onClick={() => setCurrent(page)}>
            {page.name}
          </button>
        ))}
      </div>
      {/* The key starts each page at its top */}
      <div key={current.src} className={styles.tall} tabIndex={0} role="region" aria-label={alt}>
        <Image src={current.src} alt={alt} width={current.width} height={current.height} />
      </div>
      <p className={styles.hint}>Pick a page, then scroll inside the frame to see all of it.</p>
    </div>
  );
}
