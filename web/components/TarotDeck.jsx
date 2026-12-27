"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { tarotCards } from "@/lib/tarot";
import styles from "./TarotDeck.module.css";

const LONG_FACT = 100;
/** How far a shuffled card slides out, and the room its tilted corner needs before the screen edge or the text. */
const SLIDE = { min: 32, max: 89, edge: 34 };

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const cx = (...names) => names.filter(Boolean).join(" ");

/** Every card index in random order, never starting with the card just shown. Dealt from the end. */
function shuffledDeck(last) {
  const deck = tarotCards.map((_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const top = deck.length - 1;
  if (deck[top] === last) [deck[0], deck[top]] = [deck[top], deck[0]];
  return deck;
}

/** Both sides of one card. Decorative to screen readers: the button's label and live region speak for it. */
function Card({ card, revealed, instant }) {
  const { fact, symbol, pattern, stock, ink, rule, face } = card;
  return (
    <span
      className={cx(styles.rotor, revealed && styles.revealed, instant && styles.instant)}
      data-pattern={pattern}
      style={{ "--stock": stock, "--ink": ink, "--rule": rule, "--face": face }}
      aria-hidden="true"
    >
      <span className={cx(styles.face, styles.back)}>
        <span className={styles.frame} />
        <span className={styles.corner}>✧</span>
        <span className={cx(styles.corner, styles.right)}>✧</span>
        <span className={cx(styles.corner, styles.bottom)}>✧</span>
        <span className={cx(styles.corner, styles.bottom, styles.right)}>✧</span>
        <span className={styles.ornament}>
          <span className={styles.rays} />
          <span className={styles.shape} />
          <span className={cx(styles.shape, styles.inset)} />
          <span className={cx(styles.shape, styles.cross)} />
          <span className={cx(styles.shape, styles.cross2)} />
          <span className={styles.tiny}>·</span>
          <span className={cx(styles.tiny, styles.bottom)}>·</span>
          <span className={styles.motif}>{symbol}</span>
        </span>
        <span className={styles.cta}>Draw a card</span>
      </span>
      <span className={cx(styles.face, styles.front)}>
        <span className={styles.frame} />
        <span className={styles.frontStar}>{symbol}</span>
        <span className={cx(styles.fact, fact.length > LONG_FACT && styles.long)}>{fact}</span>
        <span className={styles.cta}>Draw another</span>
      </span>
    </span>
  );
}

/**
 * A deck of fun facts. Each draw flips a card; the next one tucks it under the deck first.
 * `clearOf` is the id of an element beside the deck that a sliding card shouldn’t cover.
 */
export default function TarotDeck({ clearOf }) {
  // The server always renders the first card; the real shuffle happens in the browser
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [instant, setInstant] = useState(false);
  const [outgoing, setOutgoing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const buttonRef = useRef(null);
  const middleRef = useRef(null);
  const outgoingRef = useRef(null);
  const deckRef = useRef([]);
  const lastRef = useRef(null);
  const busyRef = useRef(false);

  const nextCard = () => {
    if (!deckRef.current.length) deckRef.current = shuffledDeck(lastRef.current);
    lastRef.current = deckRef.current.pop();
    return lastRef.current;
  };

  useEffect(() => {
    if (lastRef.current === null) setCurrent(nextCard());
  }, []);

  /** Slides the card that was showing off to the side, then under the deck, leaving a fresh one on top. */
  const tuckUnder = async () => {
    const button = buttonRef.current;
    flushSync(() => {
      setOutgoing({ card: current, revealed: true });
      setInstant(true);
      setRevealed(false);
      setCurrent(nextCard());
    });
    button.getBoundingClientRect(); // apply the unflipped state before transitions come back
    flushSync(() => setInstant(false));

    const card = outgoingRef.current;
    const { right } = button.getBoundingClientRect();
    const beside = document.getElementById(clearOf)?.getBoundingClientRect().left ?? 0;
    const room = (beside > right ? beside : document.documentElement.clientWidth) - right;
    const distance = Math.max(SLIDE.min, Math.min(SLIDE.max, room - SLIDE.edge));
    const aside = `translate(${distance}px, -6px) rotate(8deg)`;

    const slide = card.animate([{ transform: "translate(0, 0)" }, { transform: aside }], {
      duration: 350,
      easing: "cubic-bezier(.25,.65,.2,1)",
      fill: "forwards",
    });
    await wait(25);
    setOutgoing((prev) => prev && { ...prev, revealed: false });
    await slide.finished;
    await wait(45);

    card.style.zIndex = "0";
    const tuck = card.animate([{ transform: aside }, { transform: "translate(9px, 9px) rotate(5.5deg)" }], {
      duration: 300,
      easing: "cubic-bezier(.3,.1,.1,1)",
      fill: "forwards",
    });
    middleRef.current?.animate(
      [
        { transform: "translate(-7px, 5px) rotate(-4deg)" },
        { transform: "translate(-9px, 3px) rotate(-5deg)", offset: 0.55 },
        { transform: "translate(-7px, 5px) rotate(-4deg)" },
      ],
      { duration: 300, easing: "ease-in-out" },
    );
    await tuck.finished;
    setOutgoing(null);

    await button.animate(
      [{ transform: "translateY(2px) rotate(-.7deg)" }, { transform: "translateY(0) rotate(0)" }],
      { duration: 140, easing: "ease-out" },
    ).finished;
    await wait(65);
  };

  const draw = async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      if (revealed && reduced) setCurrent(nextCard());
      else if (revealed) await tuckUnder();
      setRevealed(true);
      if (!reduced) await wait(460);
      setAnnouncement(tarotCards[lastRef.current].fact);
    } finally {
      setOutgoing(null);
      busyRef.current = false;
      setBusy(false);
    }
  };

  return (
    <div className={styles.stage}>
      <div className={styles.under} aria-hidden="true" />
      <div ref={middleRef} className={cx(styles.under, styles.middle)} aria-hidden="true" />
      <button
        ref={buttonRef}
        type="button"
        className={cx(styles.button, busy && styles.busy)}
        aria-label={announcement ? "Draw another card" : "Draw a card"}
        onClick={draw}
      >
        <Card card={tarotCards[current]} revealed={revealed} instant={instant} />
      </button>
      {outgoing && (
        <div ref={outgoingRef} className={styles.outgoing}>
          <Card card={tarotCards[outgoing.card]} revealed={outgoing.revealed} />
        </div>
      )}
      <span className="sr-only" aria-live="polite">{announcement}</span>
    </div>
  );
}
