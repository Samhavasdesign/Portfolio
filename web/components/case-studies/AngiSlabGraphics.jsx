import Image from "next/image";
import ZoomFigure from "./ZoomFigure";
import hero from "./angiSlabGraphics.module.css";
import { Icon, Side, Steps } from "./Diagram";
import diagram from "./diagram.module.css";

const VARIATION = { name: "New page variation", icon: <Icon><path d="M4.5 4.5h15v15h-15ZM4.5 9.5h15M10 9.5v10" /></Icon> };
const PUBLISHED = { name: "Published", icon: <Icon><circle cx="12" cy="12" r="7.75" /><path d="M4.25 12h15.5M12 4.25c4.25 4.75 4.25 10.75 0 15.5M12 4.25c-4.25 4.75-4.25 10.75 0 15.5" /></Icon> };
const BEFORE = [
  VARIATION,
  { name: "Design support", icon: <Icon><path d="m4.5 19.5 1-4.25L16 4.75 19.25 8 8.75 18.5ZM13.75 7 17 10.25" /></Icon> },
  { name: "Engineering ticket", icon: <Icon><path d="m8 7.5-4.5 4.5L8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.5 5l-3 14" /></Icon> },
  PUBLISHED,
];
const AFTER = [
  VARIATION,
  { name: "Configured in the CMS by marketers", added: true, icon: <Icon><path d="M4 8h8.5M17.5 8H20M4 16h2.5M11.5 16H20" /><circle cx="15" cy="8" r="2.5" /><circle cx="9" cy="16" r="2.5" /></Icon> },
  PUBLISHED,
];

/** How a page change reached the site before and after the component system moved into the CMS. */
export function WorkflowShift() {
  return (
    <figure className={diagram.rows}>
      <figcaption className="sr-only">Before, a new page variation needed design and engineering support. After, marketers configure it in the CMS and publish.</figcaption>
      <Side label="Before" title="Design and engineering requests"><Steps steps={BEFORE} columns={4} /></Side>
      <Side label="After" title="Self-service publishing"><Steps steps={AFTER} columns={4} /></Side>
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
