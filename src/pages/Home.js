import React from 'react';
import ProfileCard from '../components/ProfileCard';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import PortfolioSection from '../components/PortfolioSection';
import ContactSection from "../components/ContactSection";


export default function Home() {
  return (
    <div className="pt-20"> {/* padding top untuk jarak dari navbar */}
      <ProfileCard />
       <div className="mt-20"> {/* 👈 Tambahin jarak atas di sini */}
      </div>
      <AboutSection />
      <SkillsSection />
       <PortfolioSection />
        <ContactSection /> 
    </div>
  );
}
