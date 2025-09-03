import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Users, Clock, MapPin, PieChart } from "lucide-react";

export const AnalyticsSection = () => {
  return (
    <section id="analytics" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Analytics for Authorities</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Data-driven insights to optimize routes, reduce costs, and improve passenger experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Peak Hours Analysis */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                Peak Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Morning Rush</span>
                  <span className="font-semibold">7-9 AM</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Evening Rush</span>
                  <span className="font-semibold">5-7 PM</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: "78%" }}></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Route Utilization */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-secondary" />
                Route Efficiency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Route 42A</span>
                  <span className="text-secondary font-semibold">92%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Route 15B</span>
                  <span className="text-accent font-semibold">78%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Route 8C</span>
                  <span className="text-destructive font-semibold">45%</span>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-3">
                  Optimize Routes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Passenger Satisfaction */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-accent" />
                Satisfaction Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">8.4</div>
                <div className="text-sm text-muted-foreground mb-4">out of 10</div>
                <div className="flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-secondary mr-1" />
                  <span className="text-sm text-secondary">+0.3 this month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics Dashboard */}
        <Card className="bg-gradient-card shadow-transport">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                Comprehensive Dashboard
              </div>
              <Button size="sm" className="bg-gradient-primary">
                View Full Analytics
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                <div className="text-sm text-muted-foreground">Daily Passengers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">94.2%</div>
                <div className="text-sm text-muted-foreground">On-Time Performance</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">12</div>
                <div className="text-sm text-muted-foreground">Routes Optimized</div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="font-semibold mb-4">Key Benefits for Authorities:</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start">
                  <PieChart className="h-4 w-4 text-primary mr-2 mt-0.5" />
                  <span>Identify underutilized routes for cost optimization</span>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="h-4 w-4 text-secondary mr-2 mt-0.5" />
                  <span>Predict peak demand and adjust fleet accordingly</span>
                </div>
                <div className="flex items-start">
                  <Users className="h-4 w-4 text-accent mr-2 mt-0.5" />
                  <span>Monitor passenger satisfaction and service quality</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-4 w-4 text-primary mr-2 mt-0.5" />
                  <span>Generate reports for urban planning decisions</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};