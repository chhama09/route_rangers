import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Users, Navigation } from "lucide-react";

export const LiveTrackingSection = () => {
  const buses = [
    {
      id: "BUS-001",
      route: "Route 42A",
      location: "Main Street & 5th Ave",
      eta: "3 min",
      crowdLevel: "low",
      capacity: "12/45"
    },
    {
      id: "BUS-002", 
      route: "Route 15B",
      location: "Central Station",
      eta: "7 min",
      crowdLevel: "medium",
      capacity: "28/45"
    },
    {
      id: "BUS-003",
      route: "Route 8C",
      location: "City Mall",
      eta: "12 min", 
      crowdLevel: "high",
      capacity: "42/45"
    }
  ];

  const getCrowdColor = (level: string) => {
    switch(level) {
      case "low": return "bg-secondary text-secondary-foreground";
      case "medium": return "bg-accent text-accent-foreground";
      case "high": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section id="tracking" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Live Bus Tracking</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time locations and crowd estimates for all buses in your area
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Placeholder */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                Interactive Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">Interactive map with real-time bus positions</p>
                </div>
                {/* Simulated Bus Markers */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute top-2/3 right-1/4 w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 left-2/3 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              </div>
            </CardContent>
          </Card>

          {/* Bus List */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold mb-4">Nearby Buses</h3>
            {buses.map((bus) => (
              <Card key={bus.id} className="bg-gradient-card shadow-transport">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-lg">{bus.route}</h4>
                      <p className="text-muted-foreground flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {bus.location}
                      </p>
                    </div>
                    <Badge className={getCrowdColor(bus.crowdLevel)}>
                      {bus.crowdLevel} crowd
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm">
                        <Clock className="h-4 w-4 mr-1 text-primary" />
                        <span className="font-medium">{bus.eta}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-1 text-secondary" />
                        <span>{bus.capacity}</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};