import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
const studentMonitoringImage = "/lovable-uploads/4a23a1e8-d365-4562-a8cb-743f1dc49b69.png";
import passwordManagerImage from "@/assets/project-password-manager.jpg";
const figmaDesignsImage = "/lovable-uploads/bdaa6531-3d8f-4aad-9774-96b2b90b3998.png";

export default function Projects() {
  const projects = [
    {
      title: "Student Activity Monitoring System",
      description: "A comprehensive mobile application built with Flutter for tracking and managing student activities in college. Features include real-time monitoring, progress tracking, and interactive dashboards with smooth UI and engaging user experience.",
      image: studentMonitoringImage,
      technologies: ["Flutter", "Figma", "Mobile UI", "Real-time"],
      figmaLink: "#", // Replace with actual Figma link
      githubLink: "#", // Replace with actual GitHub link if available
      type: "Mobile App Design"
    },
    {
      title: "MyPasswordApp - Java Swing",
      description: "A secure desktop password manager application with customizable password generation, strength indicators, theme toggle functionality, and clipboard integration. Built with Java Swing and features persistent file storage using Trie data structure.",
      image: passwordManagerImage,
      technologies: ["Java", "Swing", "Data Structures", "Security"],
      figmaLink: "#", // Replace with actual Figma link
      githubLink: "#", // Replace with actual GitHub link
      type: "Desktop Application"
    },
    {
      title: "UI/UX Design Portfolio",
      description: "A collection of wireframes and prototypes including Restaurant Menu app, Landing Page designs, and Sign-Up Flow interfaces. Demonstrates proficiency in user-centered design principles and modern UI patterns.",
      image: figmaDesignsImage,
      technologies: ["Figma", "Wireframing", "Prototyping", "UX Research"],
      figmaLink: "#", // Replace with actual Figma link
      githubLink: null,
      type: "Design Portfolio"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my design and development work, from mobile apps to desktop applications
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mt-6" />
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-border/50 shadow-card overflow-hidden">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-background/90 text-foreground">
                      {project.type}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline" 
                        className="text-xs border-primary/20 hover:bg-primary/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button 
                      size="sm" 
                      className="btn-gradient flex-1"
                      onClick={() => window.open(project.figmaLink, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View in Figma
                    </Button>
                    {project.githubLink && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(project.githubLink, '_blank')}
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Projects Link */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Interested in seeing more of my work?
            </p>
            <Button 
              variant="outline" 
              size="lg"
              className="btn-outline-gradient"
              onClick={() => window.open('https://github.com/divyalysetti', '_blank')}
            >
              <Github className="mr-2 h-5 w-5" />
              View All Projects on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}