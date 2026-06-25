import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import FeaturesSection from "../components/FeaturesSection";
import AppShowcase from "../components/AppShowcase";
import HowItWorks from "../components/HowItWorks";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div id="accueil" className="min-h-screen bg-[#060a14] text-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <AppShowcase />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
