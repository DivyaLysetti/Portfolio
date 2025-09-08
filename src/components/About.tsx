import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Code2, Palette, Target } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Education",
      description: "B.Tech IT from Aditya Engineering College with 8.64 CGPA"
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Programming",
      description: "Strong foundation in Java, C, DSA with 500+ problems solved"
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Design",
      description: "UI/UX expertise in Figma, wireframing, and prototyping"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Goal",
      description: "Contributing to dynamic teams with innovative solutions"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Passionate About Creating Digital Experiences
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm currently pursuing my B.Tech in Information Technology at Aditya Engineering College, 
                where I've maintained an excellent academic record with a CGPA of 8.64. My journey began 
                with a fascination for how technology can solve real-world problems.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Through various internships at CodSoft, Cognifyz Technologies, Internpe, and Technohacks, 
                I've gained hands-on experience in both UI/UX design and software development. I believe 
                in the power of combining aesthetic design with functional programming to create 
                meaningful user experiences.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I'm not coding or designing, you can find me solving algorithmic challenges on 
                competitive programming platforms, where I've solved over 500+ problems across 
                CodeChef and GeeksforGeeks.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <Card key={index} className="card-hover bg-gradient-card border-border/50 shadow-card">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-full text-primary-foreground mb-4">
                      {item.icon}
                    </div>
                    <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}