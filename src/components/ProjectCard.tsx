import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  links: { label: string; href: string }[];
}

const ProjectCard = ({ title, description, links }: ProjectCardProps) => (
  <Card className="bg-gradient-card border-border shadow-card hover:shadow-glow transition-all duration-300 group animate-scale-in">
    <CardContent className="p-6">
      <h4 className="text-xl font-serif font-normal mb-3 text-foreground group-hover:text-primary transition-colors duration-200">
        {title}
      </h4>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-col gap-2">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-200 font-medium"
          >
            {link.label}
            <ExternalLink className="h-4 w-4" />
          </a>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default ProjectCard;
