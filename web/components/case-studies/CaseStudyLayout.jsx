import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ResultValue from "@/components/ResultValue";
import ScrollReveal from "@/components/ScrollReveal";
import Arrow from "@/components/ui/Arrow";
import { visibleCaseStudies } from "@/lib/work";
import SectionNav from "./SectionNav";
import styles from "./caseStudy.module.css";

function NextCaseStudy({ study }) {
  const next = visibleCaseStudies[(visibleCaseStudies.indexOf(study) + 1) % visibleCaseStudies.length];
  return (
    <section className={styles.next} aria-labelledby="next-case-study">
      <div className={styles.nextHeader}>
        <h2 id="next-case-study" className="t-section">Next case study</h2>
        <Link href="/#work" className={`text-link ${styles.tapLink}`}>
          All case studies<Arrow />
        </Link>
      </div>
      <Link href={`/work/${next.slug}`} className={`project-card ${styles.nextCard}`}>
        <div className={`project-card-image ${styles.nextImage}`}>
          <Image
            src={next.thumbnail}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            style={next.thumbnailTop ? { objectPosition: "top" } : undefined}
          />
        </div>
        <div className={`project-card-body ${styles.nextBody}`}>
          {next.logo && (
            <Image
              src={next.logo.src}
              alt={next.logo.alt}
              width={next.logo.width}
              height={24}
              className="project-card-logo"
              style={{ width: next.logo.width }}
            />
          )}
          <h3 className="t-feature">{next.cardTitle ?? next.company}</h3>
          <p className="t-small project-card-summary">{next.summary}</p>
          <div className={`project-card-result ${styles.nextResult}`}>
            <p className="t-result data-gradient-text"><ResultValue value={next.metric} /></p>
            <p className="t-small">{next.metricLabel}</p>
            <Arrow />
          </div>
        </div>
      </Link>
    </section>
  );
}

/** Page shell for a case study: hero, results, section menu, the story itself, next project. */
/** Stops ranges like "2–6" from breaking across two lines. */
const keepRanges = (text) => text.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");

export default function CaseStudyLayout({ study, children }) {
  return (
    <div className={study.compact ? `${styles.page} ${styles.compact}` : styles.page}>
      <Nav />

      <header className={styles.hero}>
        <div className="home-hero-glow" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.heroInner}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/#work" className={`text-link ${styles.tapLink}`}>Case studies</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className={styles.crumbHere}>{study.cardTitle ?? study.company}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}>{keepRanges(study.headline)}</h1>
              <p className={`t-subhead ${styles.summary}`}>{study.intro ?? study.summary}</p>
              <dl className={`${styles.facts} ${study.metaItems.length > 4 ? styles.factsWide : ""}`}>
                {study.metaItems.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="t-label">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <div className={styles.heroImage}>
                <Image
                  src={study.heroImage}
                  alt={study.heroAlt ?? ""}
                  fill
                  sizes="(max-width: 999px) 100vw, 50vw"
                  priority
                  style={{ objectPosition: study.heroPosition }}
                />
              </div>
              {study.heroInProgress && (
                <p className={`t-small ${styles.heroNote}`}>Case study in progress — full visuals coming soon</p>
              )}
            </div>
          </div>
        </div>
      </header>

      <section aria-label={study.resultsLabel ?? "Results"} className={styles.results}>
        {study.resultsLabel && <h2 className="t-label">{study.resultsLabel}</h2>}
        <div className={styles.resultCards}>
          {study.results.map(({ value, label }) => (
            <div key={label} className={styles.result}>
              <p className="t-result data-gradient-text"><ResultValue value={value} still={study.compact} /></p>
              <p className="t-small">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.columns}>
        <SectionNav sections={study.sections} readTime={study.readTime} />
        <main className={styles.story}>{children}</main>
      </div>

      <NextCaseStudy study={study} />
      <Footer />
      <ScrollReveal />
    </div>
  );
}
