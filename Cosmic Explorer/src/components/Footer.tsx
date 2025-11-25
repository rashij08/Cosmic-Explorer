import { Github, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cosmic-dark/90 border-t border-border py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-foreground/70 text-sm">
              Exploring the cosmos, one planet at a time
            </p>
            <p className="text-foreground/50 text-xs mt-1">
              Educational project • No external APIs
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-foreground/70 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            <span>for space enthusiasts</span>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-xs text-foreground/50">
            © {new Date().getFullYear()} Cosmic Explorer. Created with React.js & CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
