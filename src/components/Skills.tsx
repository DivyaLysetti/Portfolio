import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Palette, Database, Wrench } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Programming Languages",
      skills: ["Java", "C", "JavaScript", "TypeScript"]
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "UI/UX Design",
      skills: ["Figma", "Wireframing", "Prototyping", "User Research"]
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Databases & Algorithms",
      skills: ["MySQL", "Data Structures", "Algorithms", "Problem Solving"]
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Tools & Platforms",
      skills: ["Git", "VS Code", "Eclipse", "Flutter"]
    }
  ];

  const achievements = [
    "5-star badges in C, Java on HackerRank",
    "500+ problems solved on CodeChef",
    "100+ problems solved on GeeksforGeeks",
    "2+ verified certificates from edX",
    "Java IT Specialist Certification"
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive skill set spanning design, development, and problem-solving
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mt-6" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {skillCategories.map((category, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-border/50 shadow-card">
                <CardHeader className="text-center pb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-full text-primary-foreground mb-4 mx-auto">
                    {category.icon}
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary" 
                        className="skill-badge px-3 py-1 bg-muted/50 hover:bg-gradient-primary hover:text-primary-foreground"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements */}
          <Card className="bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 border-border/50 shadow-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                Achievements & <span className="gradient-text">Recognition</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-3 p-4 rounded-lg bg-background/50 border border-border/50 hover:bg-background/80 transition-colors"
                  >
                    <div className="w-2 h-2 bg-gradient-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}