import { ArticlesSection } from "./components/ArticlesSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { PremiumVideosSection } from "./components/PremiumVideosSection";
import { ServicesSection } from "./components/ServiceSection";
import { SocialFollowers } from "./components/SocialFollowers";
import { UpcomingLivesSection } from "./components/UpcomingLivesSection";
import { VideoReelsSection } from "./components/VideoReelsSection";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";   



const App = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <main>
        <HeroSection />
        <SocialFollowers />
        <VideoReelsSection />
        <AboutSection />
        <UpcomingLivesSection />
        <PremiumVideosSection />
        <ServicesSection />
        <ContactSection />
        <ArticlesSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
