import { GraduationCap, Code, Palette, Sparkles } from "lucide-react";

const About = () => {
  const education = [
    {
      degree: "Bachelor of Engineering",
      institution: "Anna University Applicated",
      year: "2021 - 2025",
    },
    {
      degree: "Web Development Bootcamp",
      institution: "Error Makes clever Academy",
      year: "2025",
    },
  ];

  const skills = [
    "React & Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "HTML",
    "UI/UX Design",
    "Responsive Design",
    "MangoDB",
    "JavaScript",
    "CSS",
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <Sparkles className="text-primary" size={16} />
              <span className="text-sm font-medium text-primary">Get to know me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="space-y-8">
            {/* Bio */}
            <div className="group bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card hover:shadow-glow transition-smooth border border-primary/10 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Code className="text-primary-foreground" size={24} />
                </div>
                <h3 className="text-2xl font-bold">My Story</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate fresher web developer with a strong foundation in front-end technologies such as HTML, CSS, and JavaScript. I'm currently expanding my skill set by learning frameworks like React and back-end technologies like Node.js, aiming to become a full-stack developer.

My journey began with a genuine curiosity for web development, and since then, I’ve been continuously learning through online courses, YouTube tutorials, and hands-on personal projects. While I may not have professional experience yet, the projects I’ve built reflect my skills, dedication, and willingness to learn and grow in this field.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Education */}
              <div className="group bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card hover:shadow-glow transition-smooth border border-primary/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <GraduationCap className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Education</h3>
                </div>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full">
                      <h4 className="font-semibold mb-1">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{edu.institution}</p>
                      <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="group bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card hover:shadow-glow transition-smooth border border-primary/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <Palette className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Skills</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-br from-secondary to-secondary/50 rounded-lg text-sm font-medium hover:from-primary hover:to-accent hover:text-primary-foreground transition-smooth cursor-default border border-primary/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
