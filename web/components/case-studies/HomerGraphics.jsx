import Image from "next/image";
import { Icon, Side, Steps, Tile } from "./Diagram";
import diagram from "./diagram.module.css";
import styles from "./homerGraphics.module.css";

/** One of HOMER's products: the company logo with the product's name under it. */
function Product({ name, className = "" }) {
  return (
    <p className={`${styles.product} ${className}`}>
      <Image src="/clientlogos/homer_cropped.svg" alt="HOMER" width={72} height={18} loading="eager" />
      <span className="t-card">{name}</span>
    </p>
  );
}

const SUBJECTS = ["Reading", "Math", "Social-emotional learning", "Creativity", "Thinking skills"];

/** Two apps joining into one, which then opens up into five subjects. */
export function Consolidation() {
  return (
    <figure className={styles.consolidation}>
      <figcaption className="sr-only">HOMER Reading and HOMER Stories became one app, HOMER Learn & Grow, with five subject areas.</figcaption>
      <div className={styles.apps}>
        <Product name="Reading" />
        <Product name="Stories" />
      </div>
      <div className={styles.join} aria-hidden="true" />
      <Product name="Learn & Grow" className={styles.platform} />
      <ul className={styles.subjects}>
        {SUBJECTS.map((subject) => <li key={subject}>{subject}</li>)}
      </ul>
    </figure>
  );
}

// Both sides follow the project's own documents: the research board's "Centralized Learning Pathway"
// and the Learn & Grow information architecture. Don't add levels or categories that aren't in them.
const PATHWAY = [
  { name: "Start", icon: <Icon><path d="M6 20.5v-16h11.5l-2.25 4 2.25 4H6" /></Icon> },
  { name: "Skill 1", icon: <span aria-hidden="true">1</span> },
  { name: "Skill 2", icon: <span aria-hidden="true">2</span> },
  { name: "Skill 3", icon: <span aria-hidden="true">3</span> },
  { name: "Complete", icon: <Icon><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon> },
];
const CATEGORIES = ["Math", "Songs", "Practice", "Stories", "Games", "Creativity"];
const MENUS = [
  { name: "Home screen", icon: <Icon><path d="M4 11.25 12 4.5l8 6.75M6 9.75v9.75h12V9.75M10 19.5v-5h4v5" /></Icon> },
  { name: "Main menu", icon: <Icon><path d="M4.5 7h15M4.5 12h15M4.5 17h15" /></Icon> },
  {
    name: "Content menu",
    added: true,
    icon: <Icon><path d="M4.5 4.5h6v6h-6ZM13.5 4.5h6v6h-6ZM4.5 13.5h6v6h-6ZM13.5 13.5h6v6h-6Z" /></Icon>,
    more: (
      <div className={styles.menu}>
        <ul>
          {CATEGORIES.map((category) => <li key={category}>{category}</li>)}
        </ul>
        <p className={styles.branch}>
          <Tile><Icon><path d="M12 7c-1.75-1.5-4.25-2-8-2v13c3.75 0 6.25.5 8 2 1.75-1.5 4.25-2 8-2V5c-3.75 0-6.25.5-8 2ZM12 7v13" /></Icon></Tile>
          <span className={diagram.name}>Reading pathway</span>
        </p>
      </div>
    ),
  },
  { name: "Lesson", icon: <Icon><path d="M8 5.5v13l10.5-6.5Z" /></Icon> },
];

/** The old app's single path beside the new app's shallow menus. */
export function ArchitectureShift() {
  return (
    <figure className={diagram.sides}>
      <figcaption className="sr-only">How the structure changed, from one reading pathway to a menu of categories.</figcaption>
      <Side label="Before" title="Linear learning pathway" text="One subject, completed in order.">
        <Steps steps={PATHWAY} />
      </Side>
      <Side label="After" title="Flexible content discovery" text="Many subjects, open to explore.">
        <Steps steps={MENUS} />
      </Side>
    </figure>
  );
}
