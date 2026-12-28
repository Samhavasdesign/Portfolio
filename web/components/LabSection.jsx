import LabCard from "@/components/LabCard";
import Arrow from "@/components/ui/Arrow";
import { visibleLabProjects } from "@/lib/lab";

export default function LabSection() {
  return (
    <section id="Lab" className="home-section lab-section" aria-labelledby="lab-heading">
      <div className="home-section-header" data-reveal="header">
        <div>
          <h2 id="lab-heading" className="t-section">AI lab</h2>
          <p className="t-subhead">
            Independent products and experiments I’ve designed and built, from early ideas to
            working software.
          </p>
          <a
            href="https://github.com/samhavasdesign"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link home-section-link"
          >
            See my GitHub
            <Arrow />
          </a>
        </div>
        <span className="stat-label">
          <span>
            <strong>{visibleLabProjects.length}</strong> builds · 2026
          </span>
        </span>
      </div>

      <div className="project-grid" data-reveal="cards">
        {visibleLabProjects.map((project) => <LabCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
