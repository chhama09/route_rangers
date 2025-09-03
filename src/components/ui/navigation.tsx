import { Button } from "@/components/ui/button";
import { MapPin, Phone, BarChart3, Users } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            TransitTracker
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <a href="#tracking" className="text-foreground hover:text-primary transition-colors">
            Live Tracking
          </a>
          <a href="#analytics" className="text-foreground hover:text-primary transition-colors">
            Analytics
          </a>
          <a href="#accessibility" className="text-foreground hover:text-primary transition-colors">
            Accessibility
          </a>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Phone className="h-4 w-4 mr-2" />
            SMS Service
          </Button>
          <Button size="sm" className="bg-gradient-primary">
            <BarChart3 className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </div>
    </nav>
  );
};