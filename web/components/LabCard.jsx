import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { hasCaseStudy } from "@/lib/lab";

function CardContent({ project, children }) {
  return (
    <>
      <div className="project-card-image">
        <Image src={project.thumbnail} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
      </div>
      <div className="project-card-body">
        <h3 className="t-card">{project.company}</h3>
        <p className="t-label project-card-label">
          {project.role} · {project.year}
        </p>
        <p className="t-small project-card-summary">{project.summary}</p>
        {children}
      </div>
    </>
  );
}

/**
 * With a case study, the whole card opens it and "Try the app" is a second link on top.
 * Without one, the card opens the prototype.
 */
export default function LabCard({ project }) {
  if (!hasCaseStudy(project)) {
    return (
      <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="project-card">
        <CardContent project={project}>
          <span className="text-link">View prototype<Arrow /></span>
        </CardContent>
      </a>
    );
  }
  return (
    <div className="project-card project-card--two-links">
      <CardContent project={project}>
        <div className="project-card-links">
          <Link href={`/lab/${project.slug}`} className="project-card-main">
            <span className="text-link">
              View case study<span className="sr-only">: {project.company}</span><Arrow />
            </span>
          </Link>
          <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="text-link project-card-second">
            Try the app<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </CardContent>
    </div>
  );
}
