import { ArrowRight, Briefcase, Users, Sparkles, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/profile-hero.png";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="gradient-hero absolute inset-0 pointer-events-none" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-float" style={{ animationDelay: "1s" }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeInUp">
            <Badge className="gradient-primary px-4 py-2 shadow-glow">
              <Sparkles className="mr-2" size={16} />
              Available for freelance work
            </Badge>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Hello, I'm
                </h1>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse bg-[length:200%_auto]">
                  PaulRaj.A
                </h1>
              </div>
              
              <div className="flex items-center gap-2 text-xl md:text-2xl text-muted-foreground">
                <div className="h-1 w-12 bg-gradient-to-r from-primary to-transparent rounded-full" />
                <span className="font-medium">Web Developer & Designer</span>
              </div>
              
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                A passionate web developer and designer crafting beautiful digital experiences. 
                I specialize in creating modern, responsive websites that bring ideas to life.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gradient-primary shadow-glow group">
                View Portfolio 
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary/50 hover:bg-primary/10 hover:border-primary"
              >
                Hire Me
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-4">
              <div className="space-y-1">
                <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">5+</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="space-y-1">
                <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="space-y-1">
                <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">0+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced Profile Image */}
          <div className="relative flex justify-center items-center lg:justify-end">
            <div className="relative">
              {/* Glow Effect */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-tr from-primary/30 via-accent/20 to-primary/30 opacity-30 blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              
              {/* Main Image Container */}
              <div className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 p-2">
                <div className="w-full h-full rounded-full overflow-hidden shadow-card border-4 border-primary/20">
                  <img
                    src={heroImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Badge 1 - Projects */}
              <div className="absolute -top-4 -right-4 bg-card/80 backdrop-blur-lg p-4 rounded-2xl shadow-glow border border-primary/20 animate-float">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-xl">
                    <Briefcase className="text-primary-foreground" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">5+</p>
                    <p className="text-xs text-muted-foreground font-medium">Completed</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 - Clients */}
              <div 
                className="absolute -bottom-4 -left-4 bg-card/80 backdrop-blur-lg p-4 rounded-2xl shadow-glow border border-primary/20 animate-float" 
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-accent to-primary p-3 rounded-xl">
                    <Users className="text-primary-foreground" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">+</p>
                    <p className="text-xs text-muted-foreground font-medium">Happy Clients</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 3 - Awards */}
              <div 
                className="absolute top-1/2 -right-8 bg-card/80 backdrop-blur-lg p-3 rounded-2xl shadow-glow border border-primary/20 animate-float" 
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-lg">
                    <Award className="text-primary-foreground" size={20} />
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">Top Rated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
