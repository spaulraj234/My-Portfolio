import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-primary/10 bg-gradient-to-t from-secondary/20 to-transparent">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">Portfolio</span>. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            Built with <Heart size={14} className="text-primary fill-primary animate-pulse" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
