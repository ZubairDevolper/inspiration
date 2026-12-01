import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DreamIt from "@/components/DreamIt";
import Templates from "@/components/Templates";
import Industries from "@/components/Industries";
import MobileSection from "@/components/MobileSection";
import Stage from "@/components/Stage";
import Multilingual from "@/components/Multilingual";
import HowTo from "@/components/HowTo";
import SayHello from "@/components/SayHello";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <DreamIt />
        <FAQ />
        <Templates />
        <Industries />
        <MobileSection />
        <Stage />
        <Multilingual />
        <HowTo />
        <SayHello />
        <CTA />
      </main>
      <Footer />
    </>
  );
}  
