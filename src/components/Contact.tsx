import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import emailjs from "@emailjs/browser";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Initialize EmailJS
  emailjs.init("Ic_2bSqJHk-yMPaOL");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      contactSchema.parse(formData);
      setErrors({});
      setIsLoading(true);
      
      // Send email via EmailJS
      await emailjs.send(
        "service_vdm13zp",
        "template_hk06nlr",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        }
      );
      
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      } else {
        toast({
          title: "Failed to send message",
          description: "Please try again later or contact me directly via email.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const contactInfo = [
    { icon: Mail, text: "adelphinantony@gmail.com", href: "mailto:adelphinantony@gmail.com" },
    { icon: Phone, text: "+91 9597855181", href: "tel:+919597855181" },
    { icon: MapPin, text: "Dindigul,India", href: "#" },
  ];

  const socials = [
    { icon: Github, href: "https://github.com/spaulraj234", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/paul-raj-a9b5232b7", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles className="text-primary" size={16} />
            <span className="text-sm font-medium text-primary">Let's connect</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card border border-primary/10 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">Let's talk about everything!</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Don't hesitate to reach out with the contact information below, or send a 
                message using the form.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.href}
                      className="group flex items-center gap-4 text-muted-foreground hover:text-primary transition-smooth p-3 rounded-lg hover:bg-primary/5"
                    >
                      <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-3 rounded-lg group-hover:scale-110 transition-transform">
                        <Icon className="text-primary" size={20} />
                      </div>
                      <span className="font-medium">{info.text}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card border border-primary/10 backdrop-blur-sm">
              <h4 className="font-semibold mb-6 text-lg">Follow me on</h4>
              <div className="flex gap-4">
                {socials.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="group bg-gradient-to-br from-secondary to-secondary/50 p-4 rounded-xl hover:from-primary hover:to-accent transition-smooth shadow-card border border-primary/10"
                    >
                      <Icon size={20} className="group-hover:text-primary-foreground transition-smooth group-hover:scale-110" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-card to-card/50 p-8 rounded-2xl shadow-card border border-primary/10 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-background/50 border-primary/20 focus:border-primary ${errors.name ? "border-destructive" : ""}`}
                />
                {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-background/50 border-primary/20 focus:border-primary ${errors.email ? "border-destructive" : ""}`}
                />
                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-background/50 border-primary/20 focus:border-primary ${errors.message ? "border-destructive" : ""}`}
                />
                {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
              </div>

              <Button type="submit" className="gradient-primary w-full shadow-glow group" size="lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message 
                    <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
