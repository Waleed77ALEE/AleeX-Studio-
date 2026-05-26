import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ToolsSection from './components/ToolsSection';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import DashboardWorkspace from './components/DashboardWorkspace';
import VoiceChanger from './components/VoiceChanger';
import LegalModal from './components/LegalModal';
import { ActivePage } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);
  const [initialWorkspaceToolType, setInitialWorkspaceToolType] = useState<string>('multi_stem_4');

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleSelectToolFromOverview = (toolMode: string) => {
    setInitialWorkspaceToolType(toolMode);
    setActivePage('dashboard');
  };

  // Switch to legal modal triggers
  const openLegalModal = (type: 'privacy' | 'terms' | 'contact') => {
    setLegalModalType(type);
  };

  const closeLegalModal = () => {
    setLegalModalType(null);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C] text-white' : 'bg-[#F8FAFC] text-slate-800'
    }`}>
      {/* Navigation Header bar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
      />

      {/* Main layout contents rendered conditionally based on active route state */}
      <div className="grow">
        {activePage === 'home' && (
          <div className="animate-fade-in">
            {/* 1. Hero Platform Introduction */}
            <HeroSection 
              isDarkMode={isDarkMode} 
              onOpenStudio={() => setActivePage('dashboard')}
              onNavigate={setActivePage}
            />

            {/* 2. Platform Core Tools Selection */}
            <ToolsSection 
              isDarkMode={isDarkMode} 
              onSelectTool={handleSelectToolFromOverview} 
            />

            {/* 3. Use Cases (DJ, Producers, Podcasters) */}
            <UseCases 
              isDarkMode={isDarkMode} 
              onSelectAction={() => setActivePage('dashboard')}
            />

            {/* 4. Workflow Timeline Illustration */}
            <HowItWorks isDarkMode={isDarkMode} />

            {/* 5. Professional reviews & testimonials */}
            <Testimonials isDarkMode={isDarkMode} />
          </div>
        )}

        {activePage === 'dashboard' && (
          <DashboardWorkspace 
            isDarkMode={isDarkMode} 
            initialSeparationType={initialWorkspaceToolType}
          />
        )}

        {activePage === 'tools' && (
          <div className="animate-fade-in">
            <ToolsSection 
              isDarkMode={isDarkMode} 
              onSelectTool={handleSelectToolFromOverview} 
            />
            <HowItWorks isDarkMode={isDarkMode} />
          </div>
        )}

        {activePage === 'workflow' && (
          <div className="animate-fade-in animate-duration-500">
            <HowItWorks isDarkMode={isDarkMode} />
            <UseCases 
              isDarkMode={isDarkMode} 
              onSelectAction={() => setActivePage('dashboard')}
            />
          </div>
        )}

        {activePage === 'use-cases' && (
          <div className="animate-fade-in animate-duration-500">
            <UseCases 
              isDarkMode={isDarkMode} 
              onSelectAction={() => setActivePage('dashboard')}
            />
            <Testimonials isDarkMode={isDarkMode} />
          </div>
        )}

        {activePage === 'voice-changer' && (
          <div className="animate-fade-in animate-duration-500">
            <VoiceChanger isDarkMode={isDarkMode} />
          </div>
        )}

        {/* Pricing page removed */}
      </div>

      {/* Footer & FAQ Accords */}
      <Footer 
        isDarkMode={isDarkMode} 
        onNavigate={setActivePage}
        openLegalModal={openLegalModal}
      />

      {/* Legal terms overlays slider */}
      <LegalModal 
        type={legalModalType} 
        onClose={closeLegalModal} 
        isDarkMode={isDarkMode} 
      />
    </div>
  );
}
