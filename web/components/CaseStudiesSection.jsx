import Image from "next/image";
import Link from "next/link";
import ResultValue from "@/components/ResultValue";
import Arrow from "@/components/ui/Arrow";
import { showPlaceholders } from "@/lib/placeholders";
import { visibleCaseStudies } from "@/lib/work";

function ClientLogo({ src, alt, width }) {
  return (
    <Image src={src} alt={alt} width={width} height={24} className="project-card-logo" style={{ width }} />
  );
}

function Result({ value, label }) {
  return (
    <div className="project-card-result">
      <p className="t-result data-gradient-text">
        <ResultValue value={value} />
      </p>
      <p className="t-small">{label}</p>
      <Arrow />
    </div>
  );
}

/** Stands in for the Bulk Pricing case study until it has a page, a screenshot and a result. */
function BulkPricingPlaceholder() {
  return (
    <div className="project-card project-card--featured">
      <div className="project-card-image project-card-image--empty t-small">Bulk pricing screenshot</div>
      <div className="project-card-body">
        <ClientLogo src="/clientlogos/waterworks_white.svg" alt="Waterworks" width={142} />
        <h3 className="t-feature">Bulk Pricing for Waterworks</h3>
        <p className="t-small project-card-summary">
          Designed and coded a bulk pricing feature for an enterprise sales platform.
        </p>
        <Result value="[Result]" label="what improved" />
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  const count = visibleCaseStudies.length + (showPlaceholders ? 1 : 0);
  const clients = `${showPlaceholders ? "Waterworks, " : ""}Angi, HOMER and Sesame Street`;

  return (
    <section id="work" className="home-section work-section" aria-labelledby="work-heading">
      <div className="work-glow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="home-section-header" data-reveal="peek">
        <div>
          <h2 id="work-heading" className="t-section">Case studies</h2>
          <p className="t-subhead">Product design I’ve shipped for {clients}.</p>
        </div>
        <span className="stat-label">
          <span>
            <strong>{count}</strong> projects · 2020–2026
          </span>
        </span>
      </div>

      {showPlaceholders && (
        <div data-reveal="cards">
          <BulkPricingPlaceholder />
        </div>
      )}

      <div className="project-grid" data-reveal="cards">
        {visibleCaseStudies.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="project-card">
            <div className="project-card-image">
              <Image
                src={project.thumbnail}
                alt=""
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 999px) 50vw, 33vw"
                style={project.thumbnailTop ? { objectPosition: "top" } : undefined}
              />
            </div>
            <div className="project-card-body">
              <ClientLogo {...project.logo} />
              <h3 className="t-card">{project.cardTitle ?? project.company}</h3>
              <p className="t-small project-card-summary">{project.summary}</p>
              <Result value={project.metric} label={project.metricLabel} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
