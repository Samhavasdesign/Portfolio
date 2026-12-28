import Image from "next/image";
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
const PATHWAY = ["Start", "Skill 1", "Skill 2", "Skill 3", "Complete"];
const CATEGORIES = ["Math", "Songs", "Practice", "Stories", "Games", "Creativity"];

/** The old app's single path beside the new app's shallow menus. */
export function ArchitectureShift() {
  return (
    <figure className={styles.shift}>
      <figcaption className="sr-only">How the structure changed, from one reading pathway to a menu of categories.</figcaption>
      <div className={styles.side}>
        <div className={styles.sideTitle}>
          <p className="t-label">Before</p>
          <h3 className="t-card">Linear learning pathway</h3>
          <p className="t-small">One subject, completed in order.</p>
        </div>
        <ol className={styles.flow}>
          {PATHWAY.map((step) => <li key={step}><span className={styles.node}>{step}</span></li>)}
        </ol>
      </div>
      <div className={styles.side}>
        <div className={styles.sideTitle}>
          <p className="t-label">After</p>
          <h3 className="t-card">Flexible content discovery</h3>
          <p className="t-small">Many subjects, open to explore.</p>
        </div>
        <ol className={`${styles.flow} ${styles.forked}`}>
          <li><span className={styles.node}>Home screen</span></li>
          <li><span className={styles.node}>Main menu</span></li>
          <li>
            <div className={styles.fork}>
              <div className={`${styles.node} ${styles.menu}`}>
                Content menu
                <ul>
                  {CATEGORIES.map((category) => <li key={category}>{category}</li>)}
                </ul>
              </div>
              <span className={`${styles.node} ${styles.branch}`}>Reading pathway</span>
            </div>
          </li>
          <li><span className={styles.node}>Lesson</span></li>
        </ol>
      </div>
    </figure>
  );
}
