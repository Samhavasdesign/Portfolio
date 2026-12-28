import OrderInComplexity from "@/components/OrderInComplexity";
import Arrow from "@/components/ui/Arrow";

const STATS = [
  { value: "7+", label: "years in product design" },
  { value: "18+", label: "brands & organizations" },
];

export default function Hero() {
  return (
    <section className="home-hero">
      <div className="home-hero-glow" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <OrderInComplexity className="home-hero-sphere" />
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="t-label home-hero-label">Senior product designer / <span className="whitespace-nowrap">design engineer</span></p>
          <h1 className="t-display">Making complex things feel simple.</h1>
          <p className="t-body home-hero-intro">
            I design and build consumer apps, marketplaces, and enterprise software, from early
            research to production.
          </p>
          <ul className="home-hero-stats">
            {STATS.map(({ value, label }) => (
              <li key={label} className="stat-label">
                <span>
                  <strong>{value}</strong> {label}
                </span>
              </li>
            ))}
          </ul>
          {/* Small screens only: on wider ones the case studies already show below the hero. */}
          <a href="#work" className="btn home-hero-cta">
            View my work
            <Arrow className="arrow--down" />
          </a>
        </div>
        {/* Empty space beside or below the text. The sphere reads its size and place from the frame. */}
        <div className="home-hero-visual" aria-hidden="true">
          <span className="sphere-frame" />
        </div>
      </div>
    </section>
  );
}
