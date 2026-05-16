import Header from "@/components/header";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import StatsSecond from "@/components/stats-second";
import AboutSecond from "@/components/about-second";
import CtaSection from "@/components/cta-section";
import ProductsDemo from "@/components/products2";
import Faqtesti from "@/components/faqtesti2";
import TrustedClients from "@/components/trusted-clients";
import BrandMarquee from "@/components/brand-marquee";
import ClientIntegration from "@/components/client-integration";
import MotionFooterSection from "@/components/motion-footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <StatsSecond />
      <ProductsDemo />
      <AboutSecond />
      <TrustedClients />
      {/* <CtaSection /> */}
      <ClientIntegration />
      <Faqtesti />
      <MotionFooterSection />
      <Footer />
    </main>
  );
}
