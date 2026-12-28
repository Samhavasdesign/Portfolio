import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import { visibleLabProjects } from "@/lib/lab";

export default function LabSection() {
  return (
    <section id="Lab" className="home-section lab-section" aria-labelledby="lab-heading">
      <div className="home-section-header" data-reveal="header">
        <div>
          <h2 id="lab-heading" className="t-section">AI lab</h2>
          <p className="t-subhead">
            Working prototypes I designed and coded end to end — from idea to live product.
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
        {visibleLabProjects.map((project) => (
          <a
            key={project.slug}
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <div className="project-card-image">
              <Image
                src={project.thumbnail}
                alt=""
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
              />
            </div>
            <div className="project-card-body">
              <h3 className="t-card">{project.company}</h3>
              <p className="t-label project-card-label">
                {project.role} · {project.year}
              </p>
              <p className="t-small project-card-summary">{project.summary}</p>
              <span className="text-link">
                View prototype
                <Arrow />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
