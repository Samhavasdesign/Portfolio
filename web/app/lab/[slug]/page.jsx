import { notFound, redirect } from "next/navigation";
import LabProjectLayout from "@/components/case-studies/LabProjectLayout";
import Purrsist from "@/components/case-studies/Purrsist";
import { hasCaseStudy, visibleLabProjects } from "@/lib/lab";

// The story for each project that has `sections` in lib/lab.ts.
const STORIES = { purrsist: Purrsist };

const findProject = async (params) => {
  const { slug } = await params;
  return visibleLabProjects.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }) {
  const project = await findProject(params);
  if (!project || !hasCaseStudy(project)) return {};
  return { title: `${project.company} — Samantha Havas`, description: project.intro };
}

export default async function LabProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();
  if (!hasCaseStudy(project)) redirect(project.externalUrl);

  const Story = STORIES[project.slug];
  return (
    <LabProjectLayout project={project}>
      <Story />
    </LabProjectLayout>
  );
}
