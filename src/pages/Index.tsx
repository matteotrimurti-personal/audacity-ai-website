import { ThemeToggle } from "@/components/ThemeToggle";
import { Hero3D } from "@/components/Hero3D";
import { MissionSection } from "@/components/MissionSection";
import { AziendeSection } from "@/components/AziendeSection";
import { ScuoleSection } from "@/components/ScuoleSection";
import { PubblicaAmministrazioneSection } from "@/components/PubblicaAmministrazioneSection";
import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Index = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      {/* Hero Section */}
      <div className="relative">
        <Hero3D />
        {/* Update CTA button to scroll to contact */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
          <Button 
            variant="yellow" 
            size="lg" 
            className="text-lg px-12 py-6 rounded-full hover:shadow-lg hover:shadow-yellow-primary/25 transition-all duration-300"
            onClick={scrollToContact}
          >
            conosciamoci
          </Button>
        </div>
      </div>
      
      {/* Mission Section */}
      <MissionSection />
      
      {/* Mini Sections */}
      <AziendeSection />
      <ScuoleSection />
      <PubblicaAmministrazioneSection />
      <CommunitySection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
