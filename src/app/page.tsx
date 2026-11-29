import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { CraftSequenceSection } from "@/components/sections/CraftSequenceSection";
import { TrustBarSection } from "@/components/sections/TrustBarSection";
import { FlavorShowcaseSection } from "@/components/sections/FlavorShowcaseSection";
import { RoyalGiftBoxSection } from "@/components/sections/RoyalGiftBoxSection";
import { BreakProofPackagingSection } from "@/components/sections/BreakProofPackagingSection";
import { ArtisanStorySection } from "@/components/sections/ArtisanStorySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqCareSection } from "@/components/sections/FaqCareSection";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { CartDrawer } from "@/components/conversion/CartDrawer";
import { OrderPreviewModal } from "@/components/conversion/OrderPreviewModal";
import { BulkConciergeModal } from "@/components/conversion/BulkConciergeModal";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <CraftSequenceSection />
        <TrustBarSection />
        <FlavorShowcaseSection />
        <RoyalGiftBoxSection />
        <BreakProofPackagingSection />
        <ArtisanStorySection />
        <ReviewsSection />
        <FaqCareSection />
        <FinalCtaBanner />
      </main>
      <Footer />
      <MobileStickyBar />
      <CartDrawer />
      <OrderPreviewModal />
      <BulkConciergeModal />
    </>
  );
}
