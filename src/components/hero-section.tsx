import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Users, Phone, TrendingUp } from "lucide-react";
import busHeroImage from "@/assets/bus-hero.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-navy-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-primary"></div>
      <div className="absolute inset-0 bg-gradient-navy-white opacity-60"></div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white">
              Smart Bus Tracking
              <span className="block text-white">For Everyone</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl">
              Real-time tracking, crowd estimation, and accessibility features that serve both citizens and authorities
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-secondary text-primary font-semibold shadow-glow">
                <MapPin className="h-5 w-5 mr-2" />
                Track Buses Now
              </Button>
              <Button size="lg" className="bg-secondary/90 text-primary border-secondary text-primary font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                SMS Service
              </Button>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-1 gap-4 max-w-md">
              <Card className="p-4 bg-secondary/20 backdrop-blur-sm border-secondary/30 text-white">
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-secondary" />
                  <div>
                    <h3 className="font-semibold">Crowd Estimation</h3>
                    <p className="text-sm text-white/90">Avoid overcrowding</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-secondary/20 backdrop-blur-sm border-secondary/30 text-white">
                <div className="flex items-center space-x-3">
                  <Phone className="h-6 w-6 text-secondary" />
                  <div>
                    <h3 className="font-semibold">SMS & IVR Access</h3>
                    <p className="text-sm text-white/90">No smartphone needed</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-secondary/20 backdrop-blur-sm border-secondary/30 text-white">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                  <div>
                    <h3 className="font-semibold">AI Route Optimization</h3>
                    <p className="text-sm text-white/90">Data-driven insights</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Right Side - Bus Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={busHeroImage} 
                alt="Modern public bus transportation system" 
                className="w-full h-auto rounded-2xl shadow-2xl shadow-primary/30"
              />
              {/* Overlay with stats */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-xs text-muted-foreground">Live Tracking</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">99%</div>
                    <div className="text-xs text-muted-foreground">Accuracy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">50K+</div>
                    <div className="text-xs text-muted-foreground">Daily Users</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};