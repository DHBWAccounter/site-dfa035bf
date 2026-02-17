import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { MissionSection } from "@/components/mission-section";
import { FeatureCards } from "@/components/feature-cards";
import { LogoSection } from "@/components/logo-section";
import { PreFooter } from "@/components/pre-footer";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <MissionSection />
      <FeatureCards />
      <LogoSection />
      <PreFooter />
      <Footer />
    </main>
  );
}
