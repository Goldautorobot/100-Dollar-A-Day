
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import Reviews from '../components/Reviews';
import Faq from '../components/Faq';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

const HomePage = () => {
  return (
    <div className="bg-brand-dark overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Stats />
        <HowItWorks />
        <Pricing />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default HomePage;
