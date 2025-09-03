import { Navigation } from "@/components/ui/navigation";
import { HeroSection } from "@/components/hero-section";
import { LiveTrackingSection } from "@/components/live-tracking-section";
import { AnalyticsSection } from "@/components/analytics-section";
import { AccessibilitySection } from "@/components/accessibility-section";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <LiveTrackingSection />
        <AnalyticsSection />
        <AccessibilitySection />
      </main>
    </div>
  );
};

export default Index;
