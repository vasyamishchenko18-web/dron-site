import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import ComputerVision from "@/components/ComputerVision";
import AutonomousNavigation from "@/components/AutonomousNavigation";
import Applications from "@/components/Applications";
import Videos from "@/components/Videos";
import Resources from "@/components/Resources";
import Credits from "@/components/Credits";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <Overview />
      <ComputerVision />
      <AutonomousNavigation />
      <Applications />
      <Videos />
      <Resources />
      <Credits />
      <Footer />
    </div>
  );
};

export default Index;
