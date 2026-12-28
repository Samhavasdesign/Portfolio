import Arrow from "@/components/ui/Arrow";
import styles from "./diagram.module.css";

export function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** `added` fills the tile, to mark the one thing that is new. */
export function Tile({ added, children }) {
  return <span className={added ? `${styles.tile} ${styles.added}` : styles.tile}>{children}</span>;
}

/**
 * Tiles joined by arrows. Runs across in `columns` from tablets up, or always down without `columns`.
 * Each step: { name, text, icon, added, wide, more }. `wide` takes two columns; `more` goes under the name.
 */
export function Steps({ steps, columns }) {
  return (
    <ol className={`${styles.steps} ${columns ? styles.across : styles.down}`} style={columns && { "--columns": columns }}>
      {steps.map(({ name, text, icon, added, wide, more }, i) => (
        <li key={name} className={wide ? styles.wide : undefined}>
          <Tile added={added}>{icon}</Tile>
          {i < steps.length - 1 && <span className={styles.next}><Arrow /></span>}
          <span className={text ? styles.stepText : `${styles.stepText} ${styles.nameOnly}`}>
            <span className={styles.name}>{name}</span>
            {text && <span className="t-small">{text}</span>}
          </span>
          {more}
        </li>
      ))}
    </ol>
  );
}

/** The title and content of one version in a before-and-after diagram. */
export function Side({ label, title, text, children }) {
  return (
    <div className={styles.side}>
      <div className={styles.sideTitle}>
        <p className="t-label">{label}</p>
        {title && <h3 className="t-card">{title}</h3>}
        {text && <p className="t-small">{text}</p>}
      </div>
      {children}
    </div>
  );
}
