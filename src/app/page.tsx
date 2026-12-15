import { AudienceSection } from "@/components/AudienceSection";
import { BonusSection } from "@/components/BonusSection";
import { CurriculumSection } from "@/components/CurriculumSection";
import { EditorialNoteSection } from "@/components/EditorialNoteSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { HeroSection } from "@/components/HeroSection";
import { MechanismSection } from "@/components/MechanismSection";
import { OfferSection } from "@/components/OfferSection";
import { PainSection } from "@/components/PainSection";
import { RoiCalculator } from "@/components/RoiCalculator";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TopBar } from "@/components/TopBar";

export default function HomePage() {
  return (
    <main>
      <TopBar />
      <HeroSection />
      <PainSection />
      <MechanismSection />
      <CurriculumSection />
      <BonusSection />
      <AudienceSection />
      <RoiCalculator />
      <TestimonialsSection />
      <EditorialNoteSection />
      <OfferSection />
      <GuaranteeSection />
      <FaqSection />
      <Footer />
      <StickyMobileCta />
    </main>
  );
}
