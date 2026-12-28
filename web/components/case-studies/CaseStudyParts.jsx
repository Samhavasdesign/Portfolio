// Building blocks for case studies on the new layout (CaseStudyLayout).
import Image from "next/image";
import styles from "./caseStudy.module.css";

/**
 * `heading` is a short headline; `lede` is a full-sentence opener, set smaller. Both end with a period.
 * `aside` sits beside the heading and story on wide screens, below them on narrow ones.
 * The number before `label` ("01 / ") is added by the stylesheet.
 */
export function StorySection({ id, label, heading, lede, aside, children }) {
  const story = (
    <>
      <div className={styles.sectionHead}>
        <p className={`t-label ${styles.sectionLabel}`}>{label}</p>
        <h2 className={lede ? styles.lede : `t-section ${styles.heading}`}>{lede ?? heading}</h2>
      </div>
      {children}
    </>
  );
  return (
    <section id={id} tabIndex={-1} className={aside ? `${styles.section} ${styles.split}` : styles.section}>
      {aside ? <div className={styles.splitStory}>{story}</div> : story}
      {aside}
    </section>
  );
}

export function Body({ children }) {
  return <p className={`t-body ${styles.body}`}>{children}</p>;
}

/** Items sit side by side while each has at least `min` pixels, then stack. */
export function Grid({ min = 320, children }) {
  return <div className={styles.grid} style={{ "--min": `${min}px` }}>{children}</div>;
}

/** Keeps things that belong together closer than the section's own spacing. */
export function Stack({ children }) {
  return <div className={styles.stack}>{children}</div>;
}

/** One paragraph of small text, or several from a list. */
function SmallText({ text }) {
  return [text].flat().map((paragraph) => <p key={paragraph} className="t-small">{paragraph}</p>);
}

/** Labelled text: one paragraph, or a list of them. With `card`, on a raised background. */
export function Note({ label, card, children }) {
  return (
    <div className={`${styles.note} ${card ? styles.card : ""}`}>
      <h3 className="t-label">{label}</h3>
      <SmallText text={children} />
    </div>
  );
}

/** goals: [title, text] */
export function Goals({ goals }) {
  return (
    <Grid min={250}>
      {goals.map(([title, text], i) => (
        <div key={title} className={styles.card}>
          <p className="t-label">Goal {i + 1}</p>
          <h3 className="t-card">{title}</h3>
          <p className="t-small">{text}</p>
        </div>
      ))}
    </Grid>
  );
}

/** `details` is anything shown under the quote, inside the same box. */
export function Insight({ label = "Key insight", note, details, children }) {
  return (
    <div className="glow-group">
      <div className={styles.insight}>
        <p className="t-label">{label}</p>
        <p className={styles.quote}>{children}</p>
        {note && <p className={`t-small ${styles.quoteNote}`}>{note}</p>}
        {details}
      </div>
    </div>
  );
}

/** rows: [name, value, isWorse] */
export function Metrics({ rows }) {
  return (
    <dl className={styles.metrics}>
      {rows.map(([name, value, worse]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd data-worse={worse || undefined}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A full-page design too tall to show whole. */
export function TallImage({ src, alt, width, height }) {
  return (
    <div className={styles.figure}>
      <div className={styles.tall} tabIndex={0} role="region" aria-label={alt}>
        <Image src={src} alt={alt} width={width} height={height} />
      </div>
      <p className={styles.hint}>Scroll inside the frame to see the full page.</p>
    </div>
  );
}

/** An image too small, or too simple, to need enlarging. ZoomFigure is for the rest. */
export function Picture({ src, alt, width, height, ratio, fit = "cover", caption }) {
  return (
    <figure className={styles.figure}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={styles.picture}
        style={{ aspectRatio: ratio ?? `${width} / ${height}`, objectFit: fit }}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Holds the place of a picture that isn't ready yet. */
export function PictureSlot({ name, ratio = "16 / 9" }) {
  return (
    <div className={styles.slot} style={{ aspectRatio: ratio }}>
      <p className="t-small">{name}</p>
      <p className="t-small">Picture coming soon</p>
    </div>
  );
}

/** Buttons to other websites, opened in a new tab. links: [text, address] */
export function LinkButtons({ links }) {
  return (
    <div className={styles.buttons}>
      {links.map(([text, href]) => (
        <a key={href} href={href} className="btn" target="_blank" rel="noopener noreferrer">
          {text}
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 12 12 4M5.5 4H12v6.5" />
          </svg>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

/** Each takes one paragraph or a list. `protect` is optional. */
export function Reflection({ differently, protect }) {
  return (
    <div className="glow-group">
      <Grid>
        <div className={`${styles.card} ${styles.note}`}>
          <h3 className="t-card">What I’d do differently</h3>
          <SmallText text={differently} />
        </div>
        {protect && (
          <div className={`${styles.card} ${styles.note}`}>
            <h3 className="t-card">What I’d protect</h3>
            <SmallText text={protect} />
          </div>
        )}
      </Grid>
    </div>
  );
}
