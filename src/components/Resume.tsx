import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Calendar, MapPin, Award } from "lucide-react";

export default function Resume() {
  const education = [
    {
      degree: "B.Tech - Information Technology",
      institution: "Aditya Engineering College",
      period: "2022 - Present",
      grade: "CGPA: 8.64"
    },
    {
      degree: "Intermediate - MPC",
      institution: "Sri Prakash Junior College",
      period: "2020 - 2022",
      grade: "Percentage: 82.8%"
    },
    {
      degree: "SSC",
      institution: "Sri Sathya Sai Vidya Vihar",
      period: "2019 - 2020",
      grade: "Percentage: 98.6%"
    }
  ];

  const experience = [
    {
      role: "UI/UX Designer Intern",
      company: "CodSoft",
      period: "July 2024",
      description: "Designed user interfaces and created prototypes for various client projects"
    },
    {
      role: "UI/UX Designer Intern",
      company: "Cognifyz Technologies",
      period: "May - June 2024",
      description: "Worked on wireframing and prototyping for mobile and web applications"
    },
    {
      role: "Java Intern",
      company: "Internpe",
      period: "June - July 2024",
      description: "Developed Java applications and strengthened programming fundamentals"
    },
    {
      role: "C Intern",
      company: "Technohacks",
      period: "July 2024",
      description: "Enhanced C programming skills through practical project development"
    }
  ];

  const certifications = [
    "Java Programming Fundamentals - EdX (July 2024)",
    "Java IT Specialist Certification - Pearson by Certiport (July 2024)",
    "Mastering Figma: UI/UX",
    "Communication Skills - SRKR Engineering College (March 2024)",
    "NCC Training & B Certificate - 3(A) Girls Bn NCC (2020-2022)"
  ];

  const handleDownloadResume = () => {
    // Create a link element and trigger download
    // In a real application, you would have the actual resume PDF file
    const link = document.createElement('a');
    link.href = '/resume-divya-lysetti.pdf'; // This would be the actual PDF file
    link.download = 'Divya_Lysetti_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Resume & <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              My educational background, professional experience, and certifications
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
            
            {/* Download Button */}
            <Button 
              size="lg" 
              className="btn-gradient px-8 py-4 text-lg"
              onClick={handleDownloadResume}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume PDF
            </Button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center mr-3">
                    <FileText className="h-4 w-4 text-primary-foreground" />
                  </div>
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-primary/20 last:border-l-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gradient-primary rounded-full" />
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <div className="flex flex-wrap gap-2 items-center">
                        <Badge variant="outline" className="text-xs">
                          <Calendar className="mr-1 h-3 w-3" />
                          {edu.period}
                        </Badge>
                        <Badge variant="secondary" className="text-xs bg-success/10 text-success">
                          <Award className="mr-1 h-3 w-3" />
                          {edu.grade}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <div className="w-8 h-8 bg-gradient-secondary rounded-full flex items-center justify-center mr-3">
                    <MapPin className="h-4 w-4 text-primary-foreground" />
                  </div>
                  Experience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-secondary/20 last:border-l-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gradient-secondary rounded-full" />
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">{exp.role}</h4>
                      <p className="text-muted-foreground font-medium">{exp.company}</p>
                      <Badge variant="outline" className="text-xs">
                        <Calendar className="mr-1 h-3 w-3" />
                        {exp.period}
                      </Badge>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <Card className="mt-8 bg-gradient-to-r from-accent/5 via-primary/5 to-secondary/5 border-border/50 shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                <span className="gradient-text">Certifications & Training</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 p-4 rounded-lg bg-background/50 border border-border/50 hover:bg-background/80 transition-colors"
                  >
                    <div className="w-2 h-2 bg-gradient-primary rounded-full flex-shrink-0 mt-2" />
                    <span className="text-foreground text-sm leading-relaxed">{cert}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="text-center mt-12 p-6 bg-gradient-card rounded-lg border border-border/50">
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <div className="flex flex-wrap justify-center gap-6 text-muted-foreground">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Thondangi, Andhra Pradesh, India
              </div>
              <div className="flex items-center">
                <span className="text-sm">📧 divyalysetti2005@gmail.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-sm">📱 +91 6303524858</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}