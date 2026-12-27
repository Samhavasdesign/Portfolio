"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./caseStudy.module.css";

/** A section counts as current once its top is this far down the window: under the fixed nav, with room to spare. */
const CURRENT_LINE = 180;

/** Section menu: a list beside the story on a laptop, a row that scrolls sideways on a phone. */
export default function SectionNav({ sections, readTime }) {
  const [current, setCurrent] = useState(sections[0].id);
  const listRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const passed = sections.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= CURRENT_LINE);
      setCurrent((passed.at(-1) ?? sections[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // On a phone, keep the current section in view as the row fills up
  useEffect(() => {
    const list = listRef.current;
    const link = list.querySelector("[aria-current]");
    if (link && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: link.offsetLeft - list.offsetLeft - 20 });
    }
  }, [current]);

  const goTo = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const section = document.getElementById(id);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    section.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <nav className={styles.menu} aria-label="On this page">
      <p className={`t-small ${styles.readTime}`}>{readTime}</p>
      <ul ref={listRef} className={styles.menuList}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={(event) => goTo(event, id)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
