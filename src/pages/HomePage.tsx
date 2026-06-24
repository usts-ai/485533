import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturesSection from '../components/FeaturesSection';
import MoodWheel from '../components/MoodWheel';
import AppShowcase from '../components/AppShowcase';
import CommunitySection from '../components/CommunitySection';
import StatsSection from '../components/StatsSection';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <MoodWheel />
        <AppShowcase />
        <CommunitySection />
        <StatsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
