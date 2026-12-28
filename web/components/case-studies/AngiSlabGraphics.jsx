import Image from "next/image";
import ZoomFigure from "./ZoomFigure";
import hero from "./angiSlabGraphics.module.css";
import styles from "./homerGraphics.module.css"; // the before-and-after diagram, as on the HOMER page

const BEFORE = ["New page variation", "Design support", "Engineering ticket", "Published"];

/** How a page change reached the site before and after the component system moved into the CMS. */
export function WorkflowShift() {
  return (
    <figure className={styles.shift}>
      <figcaption className="sr-only">Before, a new page variation needed design and engineering support. After, marketers configure it in the CMS and publish.</figcaption>
      <div className={styles.side}>
        <div className={styles.sideTitle}>
          <p className="t-label">Before</p>
          <h3 className="t-card">Design and engineering requests</h3>
        </div>
        <ol className={styles.flow}>
          {BEFORE.map((step) => <li key={step}><span className={styles.node}>{step}</span></li>)}
        </ol>
      </div>
      <div className={styles.side}>
        <div className={styles.sideTitle}>
          <p className="t-label">After</p>
          <h3 className="t-card">Self-service publishing</h3>
        </div>
        <ol className={styles.flow}>
          <li><span className={styles.node}>New page variation</span></li>
          <li><span className={`${styles.node} ${styles.menu}`}>Configured in the CMS by marketers</span></li>
          <li><span className={styles.node}>Published</span></li>
        </ol>
      </div>
    </figure>
  );
}

/**
 * A stand-in for the live component, drawn from Angi's own hero designs: the split and centered
 * layouts in the hero audit, and the roofing page's copy, photo and trust figures.
 */
function Hero({ label, headline = "Get matched with top roofing contractors", cta = "Start matching", centered, trust = true }) {
  return (
    <div role="img" aria-label={label} className={hero.hero}>
      <div aria-hidden="true" className={centered ? `${hero.banner} ${hero.centered}` : hero.banner}>
        <div className={hero.copy}>
          <p className={hero.headline}>{headline}</p>
          <p className={hero.form}><span>Zip code</span><b>{cta}</b></p>
        </div>
        {!centered && <Image src="/images/work/angi-split-hero-photo.webp" alt="" width={900} height={700} />}
      </div>
      {trust && (
        <p aria-hidden="true" className={hero.trust}>
          <span><b>4.7</b> Average homeowner rating</span>
          <span><b>150m+</b> Homeowners helped</span>
        </p>
      )}
    </div>
  );
}

const CHANGES = [
  {
    name: "Content",
    text: "Rewrite the headline and button label.",
    props: { headline: "Let’s connect you with local roofing pros", cta: "Get your matches", label: "The hero with a new headline and button label" },
  },
  {
    name: "Layout variant",
    text: "Switch from split to centered.",
    props: { centered: true, label: "The hero with a centered headline and form, and no photo" },
  },
  {
    name: "Visibility",
    text: "Hide the trust signals.",
    props: { trust: false, label: "The hero without its row of trust signals" },
  },
];

/** The Contentful settings beside the hero they produce, and what changing them does. */
export function ConfiguredHero() {
  return (
    <div className={hero.configured}>
      <div className={hero.settings}>
        <ZoomFigure
          src="/images/work/Contentful-light.webp"
          alt="Hero banner settings in Contentful: headline, brand, layout variant, and switches for what shows"
          width={3000}
          height={2076}
          ratio="825 / 1470"
          position="73.8% 50%"
          label="In Contentful"
          caption="Giving marketers control over page variations within predefined design constraints."
        />
      </div>
      <figure className={hero.rendered}>
        <p className="t-label">On the page</p>
        <Hero label="The hero these settings produce: headline, zip code field and Start matching button beside a photo of a house, with trust signals below" />
        <ul className={hero.changes}>
          {CHANGES.map(({ name, text, props }) => (
            <li key={name}>
              <Hero {...props} />
              <div>
                <p className="t-label">{name}</p>
                <p className="t-small">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <figcaption className="t-small">Illustrative renderings based on Angi’s hero designs, not production screenshots.</figcaption>
      </figure>
    </div>
  );
}
