import Hero from "@/components/Hero";
import HomeHashScroll from "@/components/HomeHashScroll";
import Nav from "@/components/Nav";
import Chatbot from "@/components/Chatbot";
import AboutSection from "@/components/AboutSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import Footer from "@/components/Footer";
import LabSection from "@/components/LabSection";
import ProcessSection from "@/components/ProcessSection";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div style={{ paddingTop: "78px", background: "var(--c-bg)" }}>
      <HomeHashScroll />
      <Nav />
      <Hero />
      <ClientLogoMarquee />
      <LabSection />
      <CaseStudiesSection />
      <ProcessSection />
      <AboutSection />
      <Footer />
      <ScrollReveal />
      <Chatbot />
    </div>
  );
}
