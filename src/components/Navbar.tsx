import React, { useState } from 'react';
import { Sun, Moon, Music, Radio, Menu, X, Sparkles, Sliders, Mic } from 'lucide-react';
import { ActivePage } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ activePage, setActivePage, isDarkMode, toggleTheme }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: ActivePage; icon: React.ReactNode }[] = [
    { label: 'Home', page: 'home', icon: <Music className="w-4 h-4" /> },
    { label: 'AI Separator', page: 'dashboard', icon: <Sliders className="w-4 h-4" /> },
    { label: 'AI Voice Changer', page: 'voice-changer', icon: <Mic className="w-4 h-4 text-amber-500 animate-pulse" /> },
    { label: 'AI Tools Overview', page: 'tools', icon: <Radio className="w-4 h-4" /> },
    { label: 'How It Works', page: 'workflow', icon: <Sparkles className="w-4 h-4" /> },
    { label: 'Use Cases', page: 'use-cases', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 backdrop-blur-md ${
      isDarkMode ? 'bg-[#0D0D10]/80 border-white/5 text-white' : 'bg-white/90 border-slate-200 text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 shadow-lg group-hover:scale-105 transition-all duration-300">
              <span className="text-white font-black text-xl tracking-tighter">A</span>
              <Music className="absolute -bottom-1 -right-1 w-4 h-4 text-cyan-300 animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                AleeX Studio
              </span>
              <span className="hidden sm:block text-[9px] font-mono tracking-widest text-cyan-500 uppercase">
                AI Audio Engine v4
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? isDarkMode 
                        ? 'bg-white/5 text-blue-400 shadow-xs border border-white/10' 
                        : 'bg-slate-100 text-indigo-600 shadow-sm border border-slate-200/50'
                      : 'hover:bg-white/5 hover:text-slate-200 text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Action Controls */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                isDarkMode 
                  ? 'border-white/5 bg-[#111114] hover:bg-white/5 text-yellow-400' 
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
              title={isDarkMode ? 'Switch to Light Master' : 'Switch to Dark Studio'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Launch App Button */}
            <button
              onClick={() => handleNavClick('dashboard')}
              className="relative group overflow-hidden px-4.5 py-2.5 rounded-xl font-bold text-sm text-white tracking-wide bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 hover:opacity-95 shadow-md shadow-indigo-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Sliders className="w-4 h-4" /> Open Studio Workspace
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>

          {/* Mobile menu trigger + theme selection */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isDarkMode ? 'border-white/5 bg-[#111114] text-yellow-400' : 'border-slate-250 bg-slate-50 text-slate-600'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isDarkMode ? 'border-white/5 bg-[#111114] hover:bg-white/10 text-white' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden border-t ${
          isDarkMode ? 'bg-[#0D0D10]/95 border-white/5 text-white animate-fade-in' : 'bg-slate-50 border-slate-200 text-slate-800'
        }`}>
          <div className="px-2 pt-3 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left font-semibold text-sm transition-all cursor-pointer ${
                    isActive 
                      ? isDarkMode 
                        ? 'bg-white/5 text-blue-400 font-bold border-l-4 border-blue-500' 
                        : 'bg-indigo-550/10 text-indigo-650 font-bold border-l-4 border-indigo-600'
                      : isDarkMode 
                        ? 'hover:bg-white/5 text-slate-350' 
                        : 'hover:bg-slate-150 text-slate-600'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
            
            <div className="pt-4 px-4 pb-2">
              <button
                onClick={() => handleNavClick('dashboard')}
                className="w-full py-3.5 rounded-xl text-white font-bold text-center tracking-wider bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500"
              >
                Open Studio Workspace
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
