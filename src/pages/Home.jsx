import HeroSection from "@/components/HeroSection";
import PortfolioHeaderSection from "@/components/PortfolioHeaderSection";
import AboutSection from "@/components/AboutSection";
import VisionSection from "@/components/VisionSection";
import DigitalMarketingSection from "@/components/DigitalMarketingSection";
import PortfolioSection from "@/components/PortfolioSection";
import PortfolioBreak from "@/components/PortfolioBreak";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="bg-[#0d1a0f] text-white overflow-x-hidden">
      <PortfolioHeaderSection />
      <HeroSection />
      <AboutSection />
      <VisionSection />
      <DigitalMarketingSection />
      <PortfolioBreak />
      <PortfolioSection />
      <ContactSection />
    </div>
  );
}