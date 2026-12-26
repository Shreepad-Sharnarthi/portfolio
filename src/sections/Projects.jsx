import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

function ProjectGroup({ title, description, items, startIndex = 0 }) {
  return (
    <div className="project-group">
      <div className="project-group__heading">
        <div><h3>{title}</h3><p>{description}</p></div>
        <span>{String(items.length).padStart(2, "0")} projects</span>
      </div>
      <div className="projects-grid">
        {items.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.06}>
            <ProjectCard project={project} index={startIndex + index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.category === "Live project");
  const professional = projects.filter((project) => project.category === "Professional");
  const personal = projects.filter(
    (project) => project.category !== "Professional" && project.category !== "Live project"
  );

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Selected projects"
          title="A closer look at the work."
          description="Live deployed projects first, then professional contributions and personal builds. Expand a project for context and contribution details."
          id="projects-title"
        />
        <ProjectGroup
          title="Featured live projects"
          description="Deployed demos with public code — free tier may take a moment to wake"
          items={featured}
        />
        <ProjectGroup
          title="Professional work"
          description="Production application contributions"
          items={professional}
          startIndex={featured.length}
        />
        <ProjectGroup
          title="Personal & academic"
          description="Independent builds and applied learning"
          items={personal}
          startIndex={featured.length + professional.length}
        />
      </div>
    </section>
  );
}
