import { Monitor, Smartphone, Palette, Code, Rocket, Settings, Sparkles } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "Web Development",
      description: "Building responsive and performant websites using modern technologies and best practices.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Creating mobile-first applications with seamless user experiences across all devices.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Designing beautiful and intuitive interfaces that users love to interact with.",
    },
    {
      icon: Code,
      title: "Frontend Development",
      description: "Crafting pixel-perfect frontends with React, TypeScript, and modern CSS frameworks.",
    },
    {
      icon: Rocket,
      title: "Performance Optimization",
      description: "Optimizing websites for speed, SEO, and overall performance to boost conversions.",
    },
    {
      icon: Settings,
      title: "API Integration",
      description: "Integrating third-party services and building custom APIs for your applications.",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles className="text-primary" size={16} />
            <span className="text-sm font-medium text-primary">What I offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card hover:shadow-glow transition-smooth hover:-translate-y-2 border border-primary/10 backdrop-blur-sm relative overflow-hidden"
              >
                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-smooth" />
                
                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <Icon className="text-primary group-hover:text-accent transition-smooth" size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
