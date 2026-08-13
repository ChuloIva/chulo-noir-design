import SiteNav from "@/components/SiteNav";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import TableOfContents from "@/components/TableOfContents";
import { publishedResearch, research, devProjects } from "@/data/projects";

const tocSections = [
  { id: "published-research", label: "Published Research" },
  { id: "research-projects", label: "Research Projects" },
  { id: "dev-projects", label: "Dev Projects" },
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-background font-roboto">
      <SiteNav />
      <TableOfContents sections={tocSections} />
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <header className="mb-12 animate-fade-in bg-grid-paper border border-border rounded-lg p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-serif font-normal mb-3 text-foreground">
            Projects
          </h1>
          <p className="text-muted-foreground text-lg">
            Research, interpretability experiments, and applied AI systems.
          </p>
        </header>

        <section id="published-research" className="mb-16 animate-fade-in">
          <SectionHeading index="01" title="Published Research" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedResearch.map((item, index) => (
              <ProjectCard
                key={index}
                title={item.title}
                description={item.description}
                links={[
                  { label: "View on GitHub", href: item.githubUrl },
                  { label: "Read Paper", href: item.paperUrl },
                ]}
              />
            ))}
          </div>
        </section>

        <section id="research-projects" className="mb-16 animate-fade-in">
          <SectionHeading index="02" title="Research Projects" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {research.map((item, index) => (
              <ProjectCard
                key={index}
                title={item.title}
                description={item.description}
                links={[{ label: "View on GitHub", href: item.url }]}
              />
            ))}
          </div>
        </section>

        <section id="dev-projects" className="mb-16 animate-fade-in">
          <SectionHeading index="03" title="Dev Projects" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {devProjects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                links={[{ label: "View on GitHub", href: project.url }]}
              />
            ))}
          </div>
        </section>

        <footer className="text-center py-8 border-t border-border">
          <p className="text-muted-foreground">&copy; 2026 Ivan Chulo</p>
        </footer>
      </div>
    </div>
  );
};

export default Projects;
