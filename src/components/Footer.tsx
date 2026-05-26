import React, { useState } from 'react';
import { Mail, Github, Heart, MessageSquare, Shield, HelpCircle, Check, Sparkles, Send } from 'lucide-react';
import { FAQItem, ActivePage } from '../types';

interface FooterProps {
  isDarkMode: boolean;
  onNavigate: (page: ActivePage) => void;
  openLegalModal: (type: 'privacy' | 'terms' | 'contact') => void;
}

export default function Footer({ isDarkMode, onNavigate, openLegalModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const faqs: FAQItem[] = [
    {
      question: "How accurate is the vocal removal & multi-stem separation?",
      answer: "AleeX Studio is powered by our proprietary Hybrid Transformer V4 neural networks (HTDemix-v4). It performs state-of-the-art spectral analysis and phase-cancellation to separate vocals, drums, bass, and synth pads with studio-grade isolation, producing minimal artifacts compared to standard legacy phase subtraction models.",
      category: "technology"
    },
    {
      question: "Which formats and file sizes are supported?",
      answer: "We support video formats (MP4, MKV, AVI, MOV) and high-quality lossless and compressed audio formats (WAV, FLAC, AIFF, MP3, AAC, OGG). Free tier users can upload up to 50MB per file, while Pro and Studio users enjoy unlimited uploads up to 2GB per file.",
      category: "general"
    },
    {
      question: "Is there a limit on how many tracks I can split?",
      answer: "AleeX Studio includes zero-cost standard tools with generous monthly processing quotas, while Pro Versions and advanced GPU engine models grant unlimited cloud processing queues, concurrent multi-file batch uploads, and priority GPU instances.",
      category: "general"
    }
  ];

  const quickLinks = [
    { label: 'AI separation Workspace', page: 'dashboard' as const },
    { label: 'AI Voice Changer (New)', page: 'voice-changer' as const },
    { label: 'Platform Core Tools', page: 'tools' as const },
    { label: 'How It Works (HTDemix)', page: 'workflow' as const },
    { label: 'Use Cases', page: 'use-cases' as const },
  ];

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0D0D10]/80 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      {/* Dynamic Mini FAQ Accordion at Footer TOP */}
      <div className={`border-b ${isDarkMode ? 'border-white/5 bg-[#111114]/20' : 'border-slate-200 bg-slate-100/30'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h3 className={`text-xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Frequently Asked Questions
            </h3>
            <p className="text-slate-400 text-xs mt-1">Get instant answers about the AleeX Studio AI Audio engine</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`p-5 rounded-xl border transition-all hover:scale-[1.01] ${
                  isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-2.5 mb-2.5">
                  <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <h4 className={`font-semibold text-sm leading-tight ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                    {faq.question}
                  </h4>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-10">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center shadow-md">
                <span className="text-white font-black text-sm">A</span>
              </div>
              <span className={`font-extrabold text-lg tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                AleeX Studio
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              An advanced, completely independent cloud platform utilizing hybrid neural network AI models for lossless vocal remover and multidimensional stem separation. Built for audio professionals, producers, DJs, and content editors.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
                HTDemix-V4 Powered
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
                Ultra-Lossless 32-bit WAV
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className={`font-bold text-xs uppercase tracking-wider ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Platform Navigation
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-xs text-slate-400 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Newsletter & Feedback */}
          <div className="md:col-span-4 space-y-4">
            <h4 className={`font-bold text-xs uppercase tracking-wider ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Newsletter & Sound Updates
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to get notified about algorithm updates and new model filters instantly.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex z-10 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className={`w-full px-3 py-2 text-xs rounded-l-xl focus:outline-hidden border ${
                    isDarkMode 
                      ? 'bg-[#141418] border-white/10 text-white placeholder-slate-550 focus:border-cyan-500' 
                      : 'bg-white border-slate-205 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                  }`}
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="px-4 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white rounded-r-xl font-bold hover:opacity-90 active:scale-95 transition-all flex items-center justify-center shrink-0 disabled:opacity-70 disabled:scale-100 cursor-pointer"
                >
                  {subscribed ? <Check className="w-4 h-4 text-green-300" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-green-400 text-[10px] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-450 animate-bounce" /> Sent successfully! Check your inbox soon.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar containing legal terms & copyright */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4 ${
          isDarkMode ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <div>
            &copy; {new Date().getFullYear()} AleeX Studio. All rights reserved. Registered AI Studio Partner.
          </div>
          <div className="flex flex-wrap gap-5">
            <button 
              onClick={() => openLegalModal('privacy')}
              className="hover:text-cyan-400 focus:outline-hidden cursor-pointer"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => openLegalModal('terms')}
              className="hover:text-cyan-400 focus:outline-hidden cursor-pointer"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => openLegalModal('contact')}
              className="hover:text-cyan-400 focus:outline-hidden cursor-pointer"
            >
              Contact Support
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>for Audiophiles</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
