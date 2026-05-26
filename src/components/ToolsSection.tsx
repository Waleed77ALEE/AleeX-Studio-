import React, { useState } from 'react';
import { Layers, Mic, Sliders, Music, Video, Zap, Check, Cpu, Sparkles, Award } from 'lucide-react';

interface ToolsSectionProps {
  isDarkMode: boolean;
  onSelectTool: (toolMode: string) => void;
}

export default function ToolsSection({ isDarkMode, onSelectTool }: ToolsSectionProps) {
  const [activeTab, setActiveTab] = useState<'standard' | 'pro'>('standard');

  const standardTools = [
    {
      id: 'vocals_instrumental',
      icon: <Mic className="w-6 h-6 text-cyan-400" />,
      title: 'Vocal Remover & Instrumental Extractor',
      description: 'Isolate crystal clear vocals and high fidelity master instrumentals with single-click algorithms.',
      badge: 'Standard Core',
      stats: 'Ultra-clear acapella/karaoke',
      capabilities: ['Precise phase cancellation', '99.9% voice cancellation precision', 'Lossless 32-bit output support']
    },
    {
      id: 'multi_stem_4',
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      title: '4-Stem Music Splitter',
      description: 'Split tracks into isolated Vocals, Drums, Bass, and Melody. Essential for DJ loops and custom stems.',
      badge: 'Recommended',
      stats: 'True 4-channel multi-track',
      capabilities: ['Isolates drums and sub-bass', 'Retains stereo soundstage mapping', 'Waveform visual support']
    },
    {
      id: 'video_separation',
      icon: <Video className="w-6 h-6 text-fuchsia-400" />,
      title: 'AI Video-Audio Extractor',
      description: 'Upload MP4, MKV or AVI movies to remove voices, noise, or music scores from soundbeds automatically.',
      badge: 'Content Creators',
      stats: 'Supports video up to 2GB',
      capabilities: ['Extracts sound without transcode', 'Dialog isolation & voice clearing', 'WAV stream de-embedding']
    }
  ];

  const proTools = [
    {
      id: 'multi_stem_6',
      icon: <Sliders className="w-6 h-6 text-amber-500 animate-pulse" />,
      title: '6-Stem Studio Pro Splitter',
      description: 'Extreme-fidelity deep learning separation. Extract vocals, lead vocals, backings, drums, deep bass, clean electric guitars, and ambient synths.',
      badge: 'PRO ENGINE V4',
      stats: '6 independent channels',
      capabilities: [
        'Separates lead vs backing vocals',
        'Isolates electric/acoustic guitar tracks',
        'State-of-the-art spectral soundbleed recovery'
      ]
    },
    {
      id: 'pro_debleed',
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: 'Spectral De-bleeding Engine',
      description: 'Zero-latency phase alignment and channel bleed correction to clean multi-microphone recording sessions (e.g. drums, live instruments).',
      badge: 'STUDIO PRO MD',
      stats: 'Lossless zero-crossover',
      capabilities: [
        'Removes hi-hat spill from snare mics',
        'Vocal tone enhancement compression',
        'Phase alignment coherence maintainer'
      ]
    },
    {
      id: 'noise_isolation',
      icon: <Zap className="w-6 h-6 text-rose-400" />,
      title: 'AI Audio Restorer & Studio Cleaner',
      description: 'Industrial-grade noise removal. Instantly wipe out power line hums, room air conditioning static, mic floor hiss, and heavy space echoes.',
      badge: 'SYSTEM RESTORER',
      stats: 'Broadband Noise Suppression',
      capabilities: [
        '99.9% hum & fan noise isolation',
        'Deep-learning room echo de-reverberation',
        'Adaptive linear gain noise gate'
      ]
    },
    {
      id: 'pro_spatializer',
      icon: <Sparkles className="w-6 h-6 text-cyan-400" />,
      title: 'Dolby Atmospheric Spatializer',
      description: 'Translate isolated stems into an immersive, realistic 360-degree 3D Dolby Atmos surround setup or simulated binaural headphone mix.',
      badge: 'IMMERSIVE ATMOS',
      stats: 'Spatial Audio Output',
      capabilities: [
        '360-degree positional keyframe panning',
        'Acoustic reflex virtual room echoes',
        '192kHz audio processing precision'
      ]
    }
  ];

  const currentTools = activeTab === 'standard' ? standardTools : proTools;

  return (
    <section className={`py-18 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C] text-white' : 'bg-white text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-mono font-bold tracking-wide uppercase">
            <Cpu className="w-3.5 h-3.5" /> High-Conductor Spectral Separation Tools
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            AleeX Studio AI Models & Core Audio Tools
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Choose your spectral separating framework template to initialize high-performance cloud GPUs.
          </p>
        </div>

        {/* Dynamic Separate Tabs of Tools and Pro Versions */}
        <div className="flex justify-center mb-12">
          <div className={`p-1 w-full max-w-md rounded-2xl border flex items-center shadow-xs ${
            isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-slate-100 border-slate-200'
          }`}>
            <button
              id="standard-tools-tab"
              onClick={() => setActiveTab('standard')}
              className={`flex-1 py-3 text-xs font-bold tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'standard'
                  ? isDarkMode
                    ? 'bg-[#1E1E24] text-cyan-400 shadow-md border border-white/10'
                    : 'bg-white text-indigo-600 shadow-sm border border-slate-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Mic className="w-4 h-4" />
              Standard Tools
            </button>
            <button
              id="pro-tools-tab"
              onClick={() => setActiveTab('pro')}
              className={`flex-1 py-3 text-xs font-bold tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'pro'
                  ? isDarkMode
                    ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-amber-400 shadow-md border border-amber-500/25'
                    : 'bg-white text-[#D97706] shadow-sm border border-amber-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Award className="w-4 h-4 text-amber-500" />
              Pro Versions
            </button>
          </div>
        </div>

        {/* Tools Layout Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-fade-in">
          {currentTools.map((tool) => {
            const isPro = activeTab === 'pro';
            return (
              <div 
                key={tool.id}
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between group hover:shadow-xl hover:scale-[1.01] ${
                  isDarkMode 
                    ? isPro
                      ? 'bg-[#111114] border-amber-500/10 hover:border-amber-500/30 hover:bg-[#15151A]'
                      : 'bg-[#111114] border-white/5 hover:border-white/10 hover:bg-[#111114]/90' 
                    : isPro
                      ? 'bg-amber-50/15 border-amber-200 hover:border-amber-400 hover:bg-white shadow-xs'
                      : 'bg-[#F8FAFC] border-slate-200/90 hover:border-indigo-300 hover:bg-white shadow-xs'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3.5 rounded-2xl ${
                      isDarkMode 
                        ? isPro ? 'bg-amber-500/5 border border-amber-500/10' : 'bg-slate-800/80' 
                        : 'bg-white shadow-sm'
                    }`}>
                      {tool.icon}
                    </div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      isPro
                        ? 'text-amber-400 bg-amber-500/10 border-amber-500/20 shadow-sm shadow-amber-500/5'
                        : 'text-cyan-400 bg-cyan-500/10 border-cyan-500/15'
                    }`}>
                      {tool.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className={`text-lg sm:text-xl font-bold leading-snug transition-colors ${
                      isPro ? 'group-hover:text-amber-400' : 'group-hover:text-cyan-400'
                    }`}>
                      {tool.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  {/* Capability lists */}
                  <ul className={`space-y-2 py-2 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                    {tool.capabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className={`w-3.5 h-3.5 shrink-0 ${isPro ? 'text-amber-500' : 'text-emerald-400'}`} />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className={`pt-6 border-t flex items-center justify-between ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                  <span className={`text-[11px] font-mono font-medium tracking-wide px-2.5 py-0.5 rounded-md ${
                    isDarkMode 
                      ? isPro ? 'bg-amber-500/5 text-amber-400 border border-amber-500/10' : 'bg-slate-900/50 text-slate-400'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {tool.stats}
                  </span>
                  <button
                    onClick={() => onSelectTool(tool.id)}
                    className={`px-4 py-2 text-white font-bold text-xs rounded-xl shadow-md transition-all group-hover:scale-105 active:scale-95 cursor-pointer ${
                      isPro 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-650 hover:from-amber-600 hover:to-amber-500 shadow-amber-500/15'
                        : 'bg-gradient-to-r from-cyan-500 to-indigo-500'
                    }`}
                  >
                    Configure {isPro ? 'Pro' : 'Tool'}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Supplementary Professional Section */}
        <div className={`mt-14 p-6 sm:p-8 rounded-3xl border text-center max-w-4xl mx-auto space-y-4 ${
          isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-indigo-50/40 border-indigo-100 shadow-xs'
        }`}>
          <h4 className="font-extrabold text-md md:text-lg flex items-center justify-center gap-1.5">
            <Sliders className="w-5 h-5 text-fuchsia-400 animate-spin-slow" /> Professional Creator API Integration
          </h4>
          <p className="text-slate-400 text-xs max-w-2xl mx-auto leading-relaxed">
            Are you a software engineer, platform manager, or creator tool developer? Integrate AleeX Studio’s high-speed cloud stem separation API into your own web applications, DAWs, or cloud service platforms. Free trial API keys can be requested from the account workspace.
          </p>
          <button
            onClick={() => onSelectTool('dashboard')}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-850 text-cyan-400 border border-[#2563EB]/40 font-mono text-xs font-bold rounded-xl hover:shadow-cyan-500/10 transition-shadow active:scale-95 cursor-pointer"
          >
            Launch API Developer Center
          </button>
        </div>

      </div>
    </section>
  );
}
