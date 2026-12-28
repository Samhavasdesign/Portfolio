import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import styles from "./ugcGraphics.module.css";

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const SPEECH = "M12 4.5a7.5 7.5 0 1 1-3.6 14.1L4.5 19.5l.9-3.9A7.5 7.5 0 0 1 12 4.5Z";

const SIDES = [
  { name: "Homeowners", gain: "Confidence", place: styles.top, icon: <Icon><circle cx="12" cy="8" r="3.75" /><path d="M4.75 19.5c0-3.6 3.2-5.75 7.25-5.75s7.25 2.15 7.25 5.75" /></Icon> },
  { name: "Professionals", gain: "Visibility", place: styles.left, icon: <Icon><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" /></Icon> },
  { name: "Angi", gain: "Discovery", place: styles.right, icon: <Image src="/clientlogos/angi.svg" alt="" width={36} height={24} /> },
];

/** What each side of the marketplace gains from the same content. */
export function SharedValue() {
  return (
    <figure className={styles.graphic}>
      <h3 className="t-card">A shared value proposition</h3>
      <div className={styles.triangle}>
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.dashed} d="M50 24 16 76H84Z" />
          <path d="M50 24V55L16 76M50 55 84 76" />
        </svg>
        <p className={styles.core}>Authentic content</p>
        <ul>
          {SIDES.map(({ name, gain, place, icon }) => (
            <li key={name} className={place}>
              <span className={styles.node}>{icon}</span>
              <span className={styles.nodeText}>
                <span className={styles.name}>{name}</span>
                <span className="t-small">{gain}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>The marketplace opportunity</figcaption>
    </figure>
  );
}

const STEPS = [
  ["A homeowner asks", "A question about their home or project.", <Icon key="i"><path d={SPEECH} /></Icon>],
  ["A professional is notified", "Relevant expertise is matched to the question.", <Icon key="i"><path d="M5 17.5h14c-1.2-1.4-1.6-3-1.6-6.3a5.4 5.4 0 0 0-10.8 0c0 3.3-.4 4.9-1.6 6.3ZM10 20.25a2.3 2.3 0 0 0 4 0" /></Icon>],
  ["An expert responds", "Firsthand knowledge becomes useful content.", <Icon key="i"><path d="M3.5 4.5h10.75v7.75H7L3.5 15ZM17 9h3.5v11L17 17.25H10v-2" /></Icon>],
  ["Future homeowners discover it", "The answer continues to provide value.", <Icon key="i"><circle cx="11" cy="11" r="6.25" /><path d="m15.6 15.6 4.4 4.4" /></Icon>],
];

/** How one question keeps being useful: across on wide screens, down on a phone. */
export function ContentLoop() {
  return (
    <figure className={styles.graphic}>
      <h3 className="t-card">One question. Ongoing value.</h3>
      <ol className={styles.steps}>
        {STEPS.map(([title, text, icon], i) => (
          <li key={title}>
            <span className={styles.tile}>{icon}</span>
            {i < STEPS.length - 1 && <span className={styles.next}><Arrow /></span>}
            <span className={styles.stepText}>
              <span className={styles.name}>{title}</span>
              <span className="t-small">{text}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption>The Ask a Pro content loop</figcaption>
    </figure>
  );
}
