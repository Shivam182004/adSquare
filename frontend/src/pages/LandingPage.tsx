import React, { useState, useEffect } from 'react';

import { HeroSection } from '../components/LandingPage/HeroSection';
import { ProductSection } from '../components/LandingPage/ProductSection';
import { SolutionsSection } from '../components/LandingPage/SolutionsSection';
import { CaseStudiesSection } from '../components/LandingPage/CaseStudiesSection';
import { TestimonialsSection } from '../components/LandingPage/TestimonialsSection';
import { AboutSection } from '../components/LandingPage/AboutSection';
import { ContactSection } from '../components/LandingPage/ContactSection';

import { Header } from '../components/LandingPage/Header';
import { Footer } from '../components/LandingPage/Footer';


export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'product', 'solutions', 'case-studies', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      
      <HeroSection />
      <ProductSection />
      <SolutionsSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default LandingPage;