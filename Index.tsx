import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedCollection from "@/components/FeaturedCollection";
import BrandStatement from "@/components/BrandStatement";
import DistributorSection from "@/components/DistributorSection";
import HowItWorks from "@/components/HowItWorks";
import EditorialBreak from "@/components/EditorialBreak";
import LeadForm from "@/components/LeadForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <main className="overflow-x-hidden">
    <Navbar />
    <HeroSection />
    <FeaturedCollection />
    <BrandStatement />
    <DistributorSection />
    <HowItWorks />
    <EditorialBreak />
    <LeadForm />
    <FooterSection />
    <WhatsAppFloat />
  </main>
);

export default Index;
