import { Button } from "@/components/ui/button";
import { Plane } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl gradient-sky flex items-center justify-center shadow-sm group-hover:shadow-glow transition-shadow duration-300">
            <Plane className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Fare<span className="text-primary">Ping</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#comparison" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Why FarePing
          </a>
        </nav>

        {/* CTA */}
        <Button variant="hero" size="sm">
          Start Tracking
        </Button>
      </div>
    </header>
  );
};

export default Header;
