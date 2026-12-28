import Arrow from "@/components/ui/Arrow";
import caseStudy from "@/components/case-studies/caseStudy.module.css";
import styles from "./style-guide.module.css";

export const metadata = {
  title: "Style Guide — Internal",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "Page", token: "--c-bg", hex: "#0a0a0a", use: "Background" },
  { name: "Card", token: "--c-bg-raised", hex: "#0d0d0d", use: "Cards and modules" },
  { name: "Line", token: "--c-border", hex: "#1a1a1a", use: "Borders and dividers" },
  { name: "Heading", token: "--c-text", hex: "#e8e4dc", use: "Headings" },
  { name: "Subhead", token: "--c-subhead", hex: "#c9c8c0", use: "One line under a heading" },
  { name: "Quiet UI", token: "--c-text-ui", hex: "#b4b4ac", use: "Top nav links and stat labels" },
  { name: "Body", token: "--c-text-2", hex: "#a3a39b", use: "Everything else" },
  { name: "Lime", token: "--c-lime", hex: "#d5e797", use: "Links and buttons only" },
  { name: "Purple", token: "--c-purple", hex: "#c7a0df", use: "Labels, icons and diamonds" },
];

const TYPE = [
  { cls: "t-display", sample: "Making complex things feel simple.", name: "Hero title", spec: "Georgia, 38 to 54" },
  { cls: "t-section", sample: "Case studies", name: "Section heading", spec: "Georgia 36" },
  { cls: "t-feature", sample: "Learn with Sesame Street", name: "Feature heading", spec: "Georgia 30" },
  { cls: "t-card", sample: "Learn with Sesame Street", name: "Card title", spec: "Georgia 24" },
  { cls: "t-result", sample: "26.9%", name: "Result", spec: "Geist Medium 32" },
  { cls: "t-subhead", sample: "Working prototypes I designed and coded end to end.", name: "Subhead", spec: "Geist 17, lighter gray" },
  { cls: "t-body", sample: "Talk to users, get ideas into something people can try, and iterate.", name: "Body", spec: "Geist 17" },
  { cls: "t-small", sample: "Designed and launched a social-emotional learning app for kids.", name: "Card text", spec: "Geist 15" },
  { cls: "t-label", sample: "Claude Code · Cursor · 2026", name: "Label", spec: "Geist Mono 13, all caps" },
];

const RULES = [
  "Lime means you can click it. Links in the top nav stay gray.",
  "Purple means information, never a link.",
  "The data gradient is for result numbers, chart bars and stat label diamonds, nothing else.",
  "Text sits on plain black. Glows go behind cards; the hero is the exception.",
  "Open a section with one heading and one short line.",
  "Two columns are equal width and share the same edges.",
  "Results go at the bottom of a card, always in the same spot.",
  "Cards and buttons have square corners. Buttons are 44px tall.",
  "The homepage title, case study titles and case study section headlines end with a period.",
  "Names and labels don’t: “Case studies”, “Let’s talk”, card titles and anything smaller. The one exception is a title made of two short sentences.",
  "Case study sections are numbered “01 / Overview”. The page adds the number, so never type it.",
];

const OLDER = [
  ["Let's talk form", "Geist Mono fields, rounded corners, solid lime send button"],
  ["Chat window", "Geist Mono messages, rounded corners"],
];

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className={styles.section}>
      <h2 className="t-section">{title}</h2>
      <p className={`t-subhead ${styles.intro}`}>{intro}</p>
      {children}
    </section>
  );
}

function Example({ name, note, children }) {
  return (
    <div className={styles.example}>
      <div className={styles.stage}>{children}</div>
      <h3 className="t-card">{name}</h3>
      <p className="t-small">{note}</p>
    </div>
  );
}

export default function StyleGuide() {
  return (
    <main className={styles.page}>
      <p className="t-label">Draft · Internal</p>
      <h1 className={`t-display ${styles.title}`}>Style guide</h1>
      <p className="t-subhead">
        The colors, type and rules behind the homepage and case studies. Every example uses the
        site’s real styles.
      </p>

      <Section title="Rules" intro="What keeps new sections looking like the rest.">
        <ul className={styles.rules}>
          {RULES.map((rule) => (
            <li key={rule} className="t-body">{rule}</li>
          ))}
        </ul>
      </Section>

      <Section title="Color" intro="Only lime and purple carry meaning.">
        <ul className={styles.swatches}>
          {COLORS.map(({ name, token, hex, use }) => (
            <li key={token}>
              <div className={styles.swatch} style={{ background: `var(${token})` }} />
              <h3 className="t-card">{name}</h3>
              <p className="t-small">{use}</p>
              <p className="t-small">{hex} · {token}</p>
            </li>
          ))}
          <li>
            <div className={styles.swatch} style={{ background: "var(--data-gradient)" }} />
            <h3 className="t-card">Data gradient</h3>
            <p className="t-small">Result numbers, chart bars and stat label diamonds</p>
            <p className="t-small">--data-gradient</p>
          </li>
        </ul>
      </Section>

      <Section title="Type" intro="Georgia for headings, Geist for reading, Geist Mono for labels.">
        <ul className={styles.type}>
          {TYPE.map(({ cls, sample, name, spec }) => (
            <li key={cls}>
              <p className={`${cls}${cls === "t-result" ? " data-gradient-text" : ""}`}>{sample}</p>
              <p className="t-small">{name}<br />{spec}<br />.{cls}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="components" title="Components" intro="The pieces that repeat across the page.">
        <div className={styles.examples}>
          <Example name="Button" note="One style for every button: 44px tall, 0.75px stroke, square corners. (.btn)">
            <button type="button" className="btn">Get in touch<Arrow /></button>
          </Example>
          <Example name="Text link" note="Lime with an arrow. Says where it goes. (.text-link)">
            <a href="#components" className="text-link">View prototype<Arrow /></a>
          </Example>
          <Example name="Stat label" note="A fact, never a link. Plain text with a gradient diamond and a white number: no background, no hover. (.stat-label)">
            <span className="stat-label"><span><strong>7+</strong> years in product design</span></span>
          </Example>
          <Example name="Info card" note="Serif title with a purple icon. No lime, because it isn’t clickable. The glow goes behind the group. (.info-card in .glow-group)">
            <div className={`glow-group ${styles.fill}`}>
              <div className="info-card">
                <div>
                  <p className="info-card-title">Design systems</p>
                  <p className="t-body">Tokens, components, and documentation that scale.</p>
                </div>
              </div>
            </div>
          </Example>
          <Example name="Case study section" note="A numbered purple label, then a headline that ends with a period. (StorySection)">
            <div className={styles.fill}>
              <p className={`t-label ${styles.numbered}`}>01 / Overview</p>
              <p className={`t-section ${caseStudy.heading}`}>The original brief.</p>
            </div>
          </Example>
          <Example name="Project card" note="The whole card is the link. The result sits at the bottom. (.project-card)">
            <a href="#components" className={`project-card ${styles.fill}`}>
              <div className="project-card-body">
                <h4 className="t-card">HOMER App Redesign</h4>
                <p className="t-small project-card-summary">Redesigned an early childhood learning experience for kids ages 2–8.</p>
                <div className="project-card-result">
                  <p className="t-result data-gradient-text">25%</p>
                  <p className="t-small">child engagement lift</p>
                  <Arrow />
                </div>
              </div>
            </a>
          </Example>
        </div>
      </Section>

      <Section title="Not updated yet" intro="These still use older styles until their new look is decided.">
        <dl className={styles.older}>
          {OLDER.map(([name, note]) => (
            <div key={name}>
              <dt className="t-card">{name}</dt>
              <dd className="t-small">{note}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </main>
  );
}
