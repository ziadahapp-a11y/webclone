import VercelNavbar from "@/components/vercel/Navbar";
import VercelHeroSection from "@/components/vercel/HeroSection";
import VercelTabsSection from "@/components/vercel/TabsSection";
import VercelFeaturesSection from "@/components/vercel/FeaturesSection";
import VercelInfraSection from "@/components/vercel/InfraSection";
import VercelDeploySection from "@/components/vercel/DeploySection";
import VercelAIGatewaySection from "@/components/vercel/AIGatewaySection";
import VercelCTASection from "@/components/vercel/CTASection";
import VercelFooter from "@/components/vercel/Footer";

export const metadata = {
  title: "Vercel – Build and deploy the best web experiences with the AI Cloud",
  description:
    "Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.",
};

export default function VercelPage() {
  return (
    <div className="bg-black min-h-screen">
      <VercelNavbar />
      <main>
        <VercelHeroSection />
        <VercelTabsSection />
        <VercelFeaturesSection />
        <VercelInfraSection />
        <VercelDeploySection />
        <VercelAIGatewaySection />
        <VercelCTASection />
      </main>
      <VercelFooter />
    </div>
  );
}
