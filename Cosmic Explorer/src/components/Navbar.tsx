import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cosmic-dark/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Rocket className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
          <span className="text-xl font-bold cosmic-title">COSMIC EXPLORER</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link 
            to="/" 
            className="text-foreground/80 hover:text-primary transition-colors glow-text"
          >
            Home
          </Link>
          <a 
            href="#about" 
            className="text-foreground/80 hover:text-secondary transition-colors"
          >
            About
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
