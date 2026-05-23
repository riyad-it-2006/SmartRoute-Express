import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Clients from './components/Clients';
import ParcelTracker from './components/ParcelTracker';
import Services from './components/Services';
import Workflow from './components/Workflow';
import WhyChooseUs from './components/WhyChooseUs';
import CoverageMap from './components/CoverageMap';
import Pricing from './components/Pricing';
import AppPromotion from './components/AppPromotion';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingSupport from './components/FloatingSupport';

export default function App() {
  // Navigation triggers
  const scrollToSection = (id: string, offset: number = 85) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - offset;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 antialiased font-sans selection:bg-[#FF5733]/15 selection:text-[#FF5733]">
      {/* Sticky Premium Navbar */}
      <Navbar />

      {/* Hero Block with high-impact visuals */}
      <Hero 
        onTrackClick={() => scrollToSection('tracking')} 
        onBookClick={() => scrollToSection('contact')} 
      />

      {/* Monochrome Corporation partnerships logo rail */}
      <Clients />

      {/* Search interactive parcel routing console */}
      <ParcelTracker />

      {/* Multi-Sector Services Grid with details modal drawers */}
      <Services />

      {/* Connection Infographics representing workflow blueprint */}
      <Workflow />

      {/* Competitive value drivers */}
      <WhyChooseUs />

      {/* Interactive node navigation route coverage map */}
      <CoverageMap />

      {/* Competitive SLA billing subscription plans */}
      <Pricing />

      {/* Comprehensive Testimonials Slider Carousel */}
      <Testimonials />

      {/* Mobile companion app promoter with interactive phone frame grid */}
      <AppPromotion />

      {/* Collapsible details accordion */}
      <FAQSection />

      {/* Contact information and inquiry reservation console */}
      <ContactSection />

      {/* Detailed web links footer */}
      <Footer />

      {/* Floating supportive chat channels (WhatsApp & Messenger launcher) */}
      <FloatingSupport />
    </div>
  );
}
