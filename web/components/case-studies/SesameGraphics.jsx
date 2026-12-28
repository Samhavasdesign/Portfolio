import { Picture } from "./CaseStudyParts";
import { Icon, Side, Steps } from "./Diagram";
import diagram from "./diagram.module.css";
import ZoomFigure from "./ZoomFigure";
import styles from "./sesameGraphics.module.css";

const PRINCIPLES = [
  ["Recognition over reading", "Use familiar places and characters."],
  ["Clarity over decoration", "Make interactive elements obvious."],
  ["Guidance over complexity", "Reduce unnecessary decisions."],
];

export function DesignPrinciples() {
  return (
    <dl className={styles.principles}>
      {PRINCIPLES.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd className="t-small">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

// The large pictures are the same shape and size, so the two versions compare directly.
const VERSIONS = [
  {
    label: "Initial concept",
    title: "Immersive illustrated environments",
    main: { src: "/images/work/sesame-img-12-01.jpg", alt: "Initial concept: a detailed classroom with three tappable characters standing among furniture, crayons and blocks", width: 930, height: 526 },
    more: [
      { src: "/images/work/sesame-img-12-02.jpg", alt: "Initial concept: a living room scene with three characters", width: 922, height: 524 },
      { src: "/images/work/sesame-img-12-03.jpg", alt: "Initial concept: a garden scene with two characters", width: 928, height: 526 },
    ],
    points: ["Competing visual elements", "Unclear interactive areas", "Difficult to distinguish content from scenery"],
  },
  {
    label: "Final design",
    title: "Recognizable content cards",
    main: { src: "/images/work/sesame-img-13-01.jpg", alt: "Final design: large white cards, each with one character and a title, on a simple purple background", width: 980, height: 560 },
    more: [
      { src: "/images/work/sesame-img-13-02.jpg", alt: "Final design: the same cards on an orange background", width: 984, height: 556 },
      { src: "/images/work/sesame-submenu-finalized.png", alt: "Final design: the same cards on a green background", width: 1024, height: 561 },
    ],
    points: ["Clear interactive elements", "Simplified backgrounds", "Predictable navigation"],
  },
];

export function NavigationComparison() {
  return (
    <div className="glow-group">
      <div className={styles.comparison}>
        {VERSIONS.map(({ label, title, main, more, points }) => (
          <div key={label} className={styles.version}>
            <div className={styles.versionTitle}>
              <p className="t-label">{label}</p>
              <h4 className="t-card">{title}</h4>
            </div>
            <ZoomFigure {...main} ratio="16 / 9" />
            <div className={styles.more}>
              {more.map((picture) => <Picture key={picture.src} {...picture} ratio="16 / 9" />)}
            </div>
            <ul className={styles.points}>
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const PIN = <Icon><path d="M12 20.5c4-4.25 6.25-7.5 6.25-10.5a6.25 6.25 0 0 0-12.5 0c0 3 2.25 6.25 6.25 10.5Z" /><circle cx="12" cy="10" r="2.25" /></Icon>;
const ORIGINAL = [
  { name: "Neighborhood location", icon: PIN, wide: true },
  { name: "Individual activities", icon: <Icon><path d="M8 5.5v13l10.5-6.5Z" /></Icon> },
];
const REVISED = [
  { name: "Neighborhood location", icon: PIN },
  { name: "Themed learning unit", added: true, icon: <Icon><path d="m12 4 8 4.25-8 4.25-8-4.25ZM4 12.25l8 4.25 8-4.25M4 16.25l8 4.25 8-4.25" /></Icon> },
  { name: "Connected learning activities", icon: <Icon><circle cx="4.75" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19.25" cy="12" r="2" /><path d="M6.75 12H10M14 12h3.25" /></Icon> },
];

/** The revised structure adds a level between a location and its activities. */
export function ArchitecturePivot() {
  return (
    <figure className={diagram.rows}>
      <Side label="Original structure"><Steps steps={ORIGINAL} columns={3} /></Side>
      <Side label="Revised structure"><Steps steps={REVISED} columns={3} /></Side>
      <figcaption className="t-small">Content architecture, simplified for this case study.</figcaption>
    </figure>
  );
}

export function Outcome({ children }) {
  return (
    <div className={styles.outcome}>
      <div className={styles.downloads}>
        <p className="t-result data-gradient-text">500,000+</p>
        <p>Android downloads</p>
      </div>
      {children}
    </div>
  );
}
