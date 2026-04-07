import StripeEventBanner from "@/components/stripe/EventBanner";
import StripeNavbar from "@/components/stripe/Navbar";
import StripeHeroSection from "@/components/stripe/HeroSection";
import StripeStatsSection from "@/components/stripe/StatsSection";
import StripeProductsSection from "@/components/stripe/ProductsSection";
import StripeSocialProofSection from "@/components/stripe/SocialProofSection";
import StripeDeveloperSection from "@/components/stripe/DeveloperSection";
import StripeCTASection from "@/components/stripe/CTASection";
import StripeFooter from "@/components/stripe/Footer";

export const metadata = {
  title: "Stripe | Financial Infrastructure to Grow Your Revenue",
  description:
    "Accept payments, offer financial services and implement custom revenue models – from your first transaction to your billionth.",
};

export default function StripePage() {
  return (
    <div className="bg-white min-h-screen">
      <StripeEventBanner />
      <StripeNavbar />
      <main>
        <StripeHeroSection />
        <StripeStatsSection />
        <StripeProductsSection />
        <StripeSocialProofSection />
        <StripeDeveloperSection />
        <StripeCTASection />
      </main>
      <StripeFooter />
    </div>
  );
}
