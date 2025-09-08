import { Button } from "@/components/ui/button";
import { Download, ArrowDown, Github, Linkedin, Mail } from "lucide-react";
const profileImage = "/lovable-uploads/a06a2982-38e0-4b97-a621-2cb8a151cb29.png";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-primary rounded-full blur-3xl opacity-20 hero-float" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-secondary rounded-full blur-3xl opacity-15 hero-float" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-8 inline-block">
            <div className="relative">
              <img
                src={profileImage}
                alt="Divya Lysetti"
                className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-primary/20 shadow-glow"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 hover:opacity-20 transition-opacity duration-300" />
            </div>
          </div>

          {/* Name and Role */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">Divya Lysetti</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 font-medium">
            UI/UX Designer & Software Developer
          </p>

          {/* Bio */}
          <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Aspiring UI/UX Designer with a strong foundation in Java, C programming, and Data Structures & Algorithms. 
            Passionate about creating intuitive and engaging user interfaces. Seeking opportunities to contribute to a dynamic team.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="btn-gradient px-8 py-6 text-lg"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="btn-outline-gradient px-8 py-6 text-lg"
              onClick={() => scrollToSection('resume')}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>

          {/* Quick Social Links */}
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/divyalysetti" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-110"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://linkedin.com/in/divyalysetti" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:divyalysetti2005@gmail.com"
              className="p-3 rounded-full bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-110"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}