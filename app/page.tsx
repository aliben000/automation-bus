import ProgressBar from "./components/ProgressBar";
import HeroSection from "./components/HeroSection";
import PainSection from "./components/PainSection";
import SolutionSection from "./components/SolutionSection";
import ChaptersSection from "./components/ChaptersSection";
import BonusSection from "./components/BonusSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <ProgressBar />
      <main>
        <HeroSection />
        <PainSection />
        <SolutionSection />
        <ChaptersSection />
        <BonusSection />
        <PricingSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
