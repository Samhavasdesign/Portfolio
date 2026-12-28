import Arrow from "@/components/ui/Arrow";
import QuoteDemo from "@/components/QuoteDemo";
import { showPlaceholders } from "@/lib/placeholders";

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
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="t-label home-hero-label">Product designer / design engineer</p>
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
        </div>
        <div className="home-hero-demo">
          <QuoteDemo />
          {/* Placeholder: becomes a link when the quote redesign case study exists. */}
          {showPlaceholders && (
            <span className="text-link home-hero-link">
              View case study
              <Arrow />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
