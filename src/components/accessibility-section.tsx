import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Headphones, Users } from "lucide-react";

export const AccessibilitySection = () => {
  return (
    <section id="accessibility" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Accessible for Everyone</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Multiple ways to access bus information, ensuring no one is left behind
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* SMS Service */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-6 w-6 mr-3 text-primary" />
                SMS Service
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Get bus information via simple text messages. No smartphone required.
                </p>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">How it works:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <span className="font-medium mr-2">1.</span>
                      <span>Text "BUS [stop number]" to 12345</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium mr-2">2.</span>
                      <span>Receive arrival times and crowd info</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-medium mr-2">3.</span>
                      <span>Set up alerts for your regular routes</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-gradient-primary">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Try SMS Service
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* IVR System */}
          <Card className="bg-gradient-card shadow-transport">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Headphones className="h-6 w-6 mr-3 text-secondary" />
                Voice Support (IVR)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Call our automated system for voice-guided bus information in multiple languages.
                </p>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Call Features:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start">
                      <Phone className="h-4 w-4 mr-2 mt-0.5 text-primary" />
                      <span>24/7 automated voice support</span>
                    </div>
                    <div className="flex items-start">
                      <Phone className="h-4 w-4 mr-2 mt-0.5 text-primary" />
                      <span>Available in 5 local languages</span>
                    </div>
                    <div className="flex items-start">
                      <Phone className="h-4 w-4 mr-2 mt-0.5 text-primary" />
                      <span>Speech recognition for easy navigation</span>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Call (555) BUS-INFO
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accessibility Features */}
        <Card className="bg-gradient-card shadow-transport">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-6 w-6 mr-3 text-accent" />
              Inclusive Design Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Low Data Usage</h4>
                <p className="text-sm text-muted-foreground">
                  Optimized for 2G networks and minimal data consumption
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-8 w-8 text-secondary" />
                </div>
                <h4 className="font-semibold mb-2">Audio Accessibility</h4>
                <p className="text-sm text-muted-foreground">
                  Screen reader compatible with voice announcements
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <h4 className="font-semibold mb-2">Multi-Language</h4>
                <p className="text-sm text-muted-foreground">
                  Support for local languages and simple interfaces
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border text-center">
              <h4 className="font-semibold mb-4">Digital Inclusion Statistics</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-bold text-primary">78%</div>
                  <div className="text-sm text-muted-foreground">Use SMS service</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">92%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">15,000+</div>
                  <div className="text-sm text-muted-foreground">Daily voice calls</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};