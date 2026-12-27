"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** How each kind of element arrives. Mark one up with data-reveal="<kind>"; "cards" goes on the group. */
const REVEALS = {
  header: { from: { y: 28 }, duration: 0.75, start: "top 88%" },
  // Peeks in under the hero, so it shows as soon as any of it is on screen
  peek: { from: { y: 28 }, duration: 0.75, start: "top bottom" },
  cards: { from: { x: -52 }, duration: 0.85, stagger: 0.12, start: "top 82%", children: true },
  portrait: { from: { scale: 0.94 }, duration: 0.92, start: "top 86%" },
};

const COUNTABLE = /^([\d.,]+)(\D*)$/;

/** Counts "26.9%", "2M+" or "500,000+" up from zero, then puts the original text back. */
function countUp(el, delay) {
  const text = el.dataset.count;
  const [, number, suffix] = text.match(COUNTABLE);
  const target = Number(number.replaceAll(",", ""));
  // Small numbers get a decimal on the way up, or "2M+" would only have two steps
  const decimals = number.split(".")[1]?.length ?? (target < 10 ? 1 : 0);
  const format = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: number.includes(","),
  });
  const count = { value: 0 };
  return gsap.to(count, {
    value: target,
    duration: 1.4,
    delay,
    ease: "power2.out",
    onUpdate: () => { el.textContent = format.format(count.value) + suffix; },
    onComplete: () => { el.textContent = text; },
  });
}

/** Animates each result number when it comes into view itself, not when its row of cards does. */
function revealResults() {
  const results = [...document.querySelectorAll("[data-count], [data-wipe]")].filter(
    (el) => "wipe" in el.dataset || COUNTABLE.test(el.textContent),
  );
  const tweens = [];

  results.forEach((el) => {
    if ("wipe" in el.dataset) {
      gsap.set(el, { clipPath: "inset(0 65% 0 0)" });
      return;
    }
    const text = el.textContent;
    el.dataset.count = text;
    // Hold the final width so the gradient doesn't stretch as digits are added
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    el.textContent = text.replace(COUNTABLE, "0$2");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target: el }, i) => {
        observer.unobserve(el);
        const delay = 0.15 + i * 0.12;
        tweens.push(
          "wipe" in el.dataset
            ? gsap.to(el, { clipPath: "inset(0 0% 0 0)", duration: 0.9, delay, ease: "power2.inOut", clearProps: "clipPath" })
            : countUp(el, delay),
        );
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  results.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    tweens.forEach((tween) => tween.kill());
    results.forEach((el) => {
      if (el.dataset.count) el.textContent = el.dataset.count;
      gsap.set(el, { clearProps: "clipPath,minWidth" });
    });
  };
}

/**
 * Scroll-in animations for the homepage. Render once, after the sections.
 * Uses opacity, not visibility, so cards that haven't appeared yet still take keyboard focus.
 */
export default function ScrollReveal() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        const { from, start, children, ...timing } = REVEALS[el.dataset.reveal];
        gsap.from(children ? el.children : el, {
          ...from,
          ...timing,
          opacity: 0,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
      return revealResults();
    });
    return () => media.revert();
  }, []);

  return null;
}
