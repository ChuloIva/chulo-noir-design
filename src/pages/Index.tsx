import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Mail, Github, Linkedin, Twitter, GraduationCap, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import TableOfContents from "@/components/TableOfContents";
import SiteNav from "@/components/SiteNav";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { publishedResearch } from "@/data/projects";
import profilePhoto from "@/assets/images/profile.png";

const Index = () => {
  const skills = [
    "Python", "Machine Learning", "Data Science", "Large Language Models (LLMs)",
    "Langchain", "LLM evaluation", "Prompt Engineering", "AI Safety", "AI Alignment",
    "AI Research", "AI Engineering", "AI Product Management", "AI Strategy",
    "Data Engineering", "Data Visualization", "OSINT"
  ];

  const certifications = [
    {
      title: "Complete Ethical Hacking Bootcamp - Udemy",
      date: "August 2022",
      url: "https://drive.google.com/drive/folders/1Nsh9-qv_z-18Ii3eVe2o5GjKSpKA7gev?usp=drive_link"
    },
    {
      title: "Python for Data Science: Intermediate - Dataquest",
      date: "September 2021",
      url: "https://drive.google.com/drive/folders/1NSwFhYtbZIi9OPFBtLYn5VkhBfAMRHv3?usp=drive_link"
    },
    {
      title: "OSINT - Open Source Intelligence - Cybersecurity Investigation",
      date: "August 2022",
      url: "https://drive.google.com/drive/folders/1qs5jlgiKMQ09HEmBwQTyPR0rpvnmrLUV?usp=drive_link"
    },
    {
      title: "C2 English Proficiency - EFSET",
      date: "August 2022",
      url: "https://drive.google.com/drive/folders/1iol2h8UWo8JMg-e0YfhFQRDjM6rHSJBU?usp=drive_link"
    },
    {
      title: "Introduction to Digital Journalism - Reuters",
      date: "June 2022",
      url: "https://drive.google.com/drive/folders/1ihDoI83dROcQBqI_Jzz_1WIK2WgCVQd8?usp=drive_link"
    },
    {
      title: "SQL - MySQL for Data Analytics and Business Intelligence - Udemy",
      date: "Ongoing",
      url: null
    }
  ];

  const socialLinks = [
    { icon: Mail, href: "mailto:chuloiva.work@gmail.com", label: "chuloiva.work@gmail.com" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ivan-chulo-23573b171/", label: "linkedin.com/in/ivan-chulo" },
    { icon: Github, href: "https://github.com/ChuloIva", label: "github.com/ChuloIva" },
    { icon: Twitter, href: "https://twitter.com/koalacrown", label: "@koalacrown" },
    { icon: GraduationCap, href: "https://scholar.google.com/citations?user=PIiQ5rQAAAAJ&hl=en", label: "Google Scholar" },
    { icon: BookOpen, href: "https://parislo.substack.com/", label: "Substack" }
  ];

  return (
    <div className="min-h-screen bg-background font-roboto">
      <SiteNav />
      <TableOfContents />
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Hero Section with Photo */}
        <header className="mb-16 animate-fade-in bg-grid-paper border border-border rounded-lg p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="rounded-full overflow-hidden shadow-glow">
                <img
                  src={profilePhoto}
                  alt="Ivan Chulo"
                  className="h-32 w-32 md:h-48 md:w-48 object-cover"
                />
              </div>
            </div>

            {/* Name, Title, and Contact */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal mb-3 text-foreground">
                Ivan Chulo
              </h1>
              <h2 className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-light mb-2">
                Cognitive Scientist & AI Researcher
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-6">
                Interpretability · AI Safety · Mental Health
              </p>

              {/* Contact Icons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-primary hover:text-accent transition-all duration-200 hover:scale-110"
                  >
                    <link.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* About Section */}
        <section id="about-me" className="mb-16 animate-fade-in">
          <Card className="bg-gradient-card border-border shadow-card">
            <CardContent className="p-8">
              <SectionHeading index="01" title="About Me" className="mb-6" />
              <div className="space-y-4 text-foreground leading-relaxed">
                <p>
                  Hey, I'm Ivan. I'm a cognitive scientist and AI researcher based in Zagreb, Croatia, with an MA in Applied Cognitive Science. I currently work at Zscaler as a Staff Machine Learning Engineer in AI Red Team R&D. My work centers on figuring out how AI systems "think", especially when it comes to psychology, mental health, and making these models actually useful for people.
                </p>
                <p>
                  Most of my research sits at the intersection of machine learning and cognitive science, using mechanistic interpretability to explore model internals. I've investigated how models respond to psychological interventions based on self-determination theory, exploring whether they follow the same patterns as humans. In another project, I decomposed Theory of Mind abilities and analyzed what processing happens underneath using linear probes trained on model activations. This work was <a href="https://aaai.org/conference/aaai/aaai-26/workshop-program-list/#ws07" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors underline">accepted at AAAI conference workshop</a>.
                </p>
                <p>
                  On the applied side, I build things: therapeutic LLM-powered systems that analyze therapy sessions, adapted SAEs for discovering cognitive markers of depression, and multi-agent systems for psychological assessment. I also enjoy weirder side projects, like a Bluesky bot that simulates polarized political debates, or automated Twitter bots that tap into trending topics.
                </p>
                <p>
                  Day-to-day, I work across the full stack, including fine-tuning models, prompt engineering, evaluation pipelines, LangChain/CrewAI agent architectures, and classic ML and data engineering. I'm deeply interested in AI safety and alignment, so red teaming, evaluation methodologies, and understanding what's happening under the hood are all things I like to occupy my mental space with.
                </p>
                <p>
                  I'm a research student affiliate at the <a href="https://pals-research-lab.github.io/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors underline">PALS lab</a> at Johns Hopkins University.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Published Research Section */}
        <section id="published-research" className="mb-16 animate-fade-in">
          <SectionHeading index="02" title="Published Research" />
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
          <div className="mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-200 font-medium"
            >
              See all projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-16 animate-fade-in">
          <Card className="bg-gradient-card border-border shadow-card">
            <CardContent className="p-8">
              <SectionHeading index="03" title="Skills" className="mb-6" />
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1 font-mono text-xs font-normal bg-secondary/70 hover:bg-secondary transition-colors duration-200">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="mb-16 animate-fade-in">
          <Card className="bg-gradient-card border-border shadow-card">
            <CardContent className="p-8">
              <SectionHeading index="04" title="Certifications" className="mb-6" />
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors duration-200">
                    <div>
                      <h4 className="font-medium text-foreground">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">{cert.date}</p>
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent transition-colors duration-200"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Education & Experience */}
        <div id="education-experience" className="grid gap-6 md:grid-cols-2 mb-16 animate-fade-in">
          <Card className="bg-gradient-card border-border shadow-card">
            <CardContent className="p-8">
              <SectionHeading index="05" title="Education" className="mb-6" />
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">University of Zagreb (FER, FFZG), Croatia</h4>
                <p className="text-muted-foreground">MA in Applied Cognitive Science</p>
                <p className="text-sm text-muted-foreground italic">2023 - 2025</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border shadow-card">
            <CardContent className="p-8">
              <SectionHeading index="06" title="Experience" className="mb-6" />
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground">Zscaler</h4>
                  <p className="text-muted-foreground text-sm mb-2">Staff Machine Learning Engineer</p>
                  <p className="text-sm text-muted-foreground italic mb-3">2026</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>AI Red Team R&D — research and development of adversarial testing and red teaming methodologies for AI systems.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Aurelia Global Wellness</h4>
                  <p className="text-muted-foreground text-sm mb-2">AI Engineer & Innovation Lead</p>
                  <p className="text-sm text-muted-foreground italic mb-3">2024 - 2025</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Architected and engineered feedback systems powered by Large Language Models.</li>
                    <li>Context engineering and system design for multi-LLM agent synchronization.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Ines Tehnika</h4>
                  <p className="text-muted-foreground text-sm mb-2">Data Scientist / BI / Marketing Lead</p>
                  <p className="text-sm text-muted-foreground italic mb-3">2022 - 2023</p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Leveraged data analysis and ML to predict trends and inform decision-making.</li>
                    <li>Drove e-commerce growth through SEO optimization and data-driven marketing strategies.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-border">
          <p className="text-muted-foreground">&copy; 2025 Ivan Chulo</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
