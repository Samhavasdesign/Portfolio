import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LabCard from "@/components/LabCard";
import ScrollReveal from "@/components/ScrollReveal";
import Arrow from "@/components/ui/Arrow";
import { visibleLabProjects } from "@/lib/lab";
import LabHeroVideo from "./LabHeroVideo";
import { LinkButtons } from "./CaseStudyParts";
import SectionNav from "./SectionNav";
import styles from "./caseStudy.module.css";
import lab from "./labProject.module.css";

/** Page shell for an AI lab project: the case study look, with a link to the product and no results row. */
export default function LabProjectLayout({ project, children }) {
  const others = visibleLabProjects.filter((other) => other !== project);
  return (
    <div className={`${styles.page} ${styles.compact}`}>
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
            <Link href="/#Lab" className={`text-link ${styles.tapLink}`}>AI lab</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className={styles.crumbHere}>{project.company}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}>{project.headline}</h1>
              <p className={`t-subhead ${styles.summary}`}>{project.intro}</p>
              <div className={lab.heroLink}>
                <LinkButtons links={[[`Try ${project.company}`, project.externalUrl]]} />
              </div>
              <dl className={`${styles.facts} ${styles.factsWide}`}>
                {project.metaItems.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="t-label">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={styles.heroImage}>
              {project.heroVideo ? (
                <LabHeroVideo {...project.heroVideo} />
              ) : (
                <Image src={project.heroImage} alt={project.heroAlt} fill sizes="(max-width: 999px) 100vw, 50vw" priority />
              )}
            </div>
          </div>
        </div>
      </header>

      <div className={styles.columns}>
        <SectionNav sections={project.sections} readTime={project.readTime} />
        <main className={styles.story}>{children}</main>
      </div>

      <section className={styles.next} aria-labelledby="more-lab">
        <div className={styles.nextHeader}>
          <h2 id="more-lab" className="t-section">More from the AI lab</h2>
          <Link href="/#Lab" className={`text-link ${styles.tapLink}`}>
            All AI lab projects<Arrow />
          </Link>
        </div>
        <div className={lab.more}>
          {others.map((other) => <LabCard key={other.slug} project={other} />)}
        </div>
      </section>
      <Footer />
      <ScrollReveal />
    </div>
  );
}
