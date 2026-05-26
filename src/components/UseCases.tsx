import React from 'react';
import { Mic, Disc, Play, Radio, Music, Headphones, ChevronRight, Video, Sparkles } from 'lucide-react';

interface UseCasesProps {
  isDarkMode: boolean;
  onSelectAction: () => void;
}

export default function UseCases({ isDarkMode, onSelectAction }: UseCasesProps) {
  const categories = [
    {
      icon: <Music className="w-8 h-8 text-cyan-400" />,
      title: 'Music Producers & Sample Flippers',
      useCase: 'Extract samples and isolate loops from vintage reference tracks.',
      benefit: 'Instantly grab clean horns, pristine basslines, or vocal phrases from old recordings without secondary noise bleeding. Re-align elements inside major DAWs with sample-accurate phase alignments.',
      preset: '4-stem Splitting Engine'
    },
    {
      icon: <Disc className="w-8 h-8 text-indigo-400" />,
      title: 'DJs & Mashup Artists',
      useCase: 'Generate absolute acapellas & backing tracks on the fly.',
      benefit: 'Extract lead vocals of hit tracks to place on custom instrumentals, or play instrumental-only versions for seamless live transitions. Speed up mixtape assembly using lossless FLAC stems.',
      preset: 'Vocal vs. Backing Separation'
    },
    {
      icon: <Video className="w-8 h-8 text-fuchsia-400" />,
      title: 'Content Creators & YouTubers',
      useCase: 'Separate music soundtracks from dialogue soundbeds.',
      benefit: 'Remove copyrighted ambient music playing behind video recordings. Re-align spoken dialogue voice-over elements with zero static presence, ensuring video monetization stays active.',
      preset: 'Video Audio Extract & Clean'
    },
    {
      icon: <Radio className="w-8 h-8 text-rose-450" />,
      title: 'Podcasters & Dialogue Editors',
      useCase: 'Clean room reverberation, hums, and crowd noise.',
      benefit: 'Normalize spoken audio recorded in acoustic halls or environmental locations. Wipe away air conditioning hums, secondary background speech, or echoing room anomalies to boost voice intelligibility.',
      preset: 'Vocal Enhance & De-Noise'
    }
  ];

  return (
    <section className={`py-18 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C] text-white' : 'bg-white text-slate-850'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-mono font-bold tracking-wide uppercase">
            <Headphones className="w-3.5 h-3.5" /> High-Utility Applications
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Designed For Audio Professionals & Creators
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Discover how creators leverage AleeX Studio’s deep neural frequencies to streamline musical workflows.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {categories.map((cat, idx) => (
            <div 
              key={idx}
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-350 hover:shadow-xl hover:scale-[1.01] group ${
                isDarkMode 
                  ? 'bg-[#111114] border-white/5 hover:border-white/10 hover:bg-[#111114]/90' 
                  : 'bg-[#F8FAFC] border-slate-250/70 hover:border-indigo-400 hover:bg-white'
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-slate-800/80' : 'bg-white shadow-sm'}`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className={`font-bold text-base sm:text-md leading-snug group-hover:text-cyan-400 transition-colors ${
                    isDarkMode ? 'text-slate-100' : 'text-slate-950'
                  }`}>
                    {cat.title}
                  </h3>
                  <span className="text-[10px] font-mono tracking-wider font-bold text-slate-500 bg-slate-900/30 px-2 py-0.5 rounded uppercase mt-1 inline-block">
                    Recommended Model Preset: {cat.preset}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-250' : 'text-slate-800'}`}>
                  {cat.useCase}
                </p>
                <p className="text-slate-400 text-xs sm:text-xs leading-relaxed">
                  {cat.benefit}
                </p>
                <div className="pt-4 border-t border-slate-800/10 flex items-center">
                  <button
                    onClick={onSelectAction}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Open dynamic workflow tools <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Micro visual tip or advice */}
        <div className={`mt-14 p-6 sm:p-8 rounded-3xl border max-w-3xl mx-auto text-center gap-4 ${
          isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-[#EFF6FF]/40 border-slate-200'
        }`}>
          <div className="flex justify-center mb-2">
            <Sparkles className="w-6 h-6 text-yellow-500 animate-spin-slow" />
          </div>
          <h4 className="font-bold text-sm">Did you know?</h4>
          <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed mt-1">
            Separating old mono recordings is possible too! The AleeX separation engine automatically handles center-canceling variables and panning vectors to extract mono signals cleanly. Try dropping a vintage file to listen.
          </p>
        </div>

      </div>
    </section>
  );
}
