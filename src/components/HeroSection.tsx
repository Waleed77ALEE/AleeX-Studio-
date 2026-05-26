import React, { useState } from 'react';
import { Play, Pause, Sliders, Sparkles, Check, FileAudio, Video, Radio, Layers, MoveRight, Music, Mic } from 'lucide-react';
import { ActivePage } from '../types';

interface HeroSectionProps {
  isDarkMode: boolean;
  onOpenStudio: () => void;
  onNavigate: (page: ActivePage) => void;
}

export default function HeroSection({ isDarkMode, onOpenStudio, onNavigate }: HeroSectionProps) {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoSplitRatio, setDemoSplitRatio] = useState(50); // 0 = Pure instrumental, 100 = Pure vocals

  return (
    <section className={`relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-32 transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-[#0A0A0C] text-white' 
        : 'bg-radial from-[#EFF6FF] via-[#F8FAFC] to-[#F1F5F9] text-slate-800'
    }`}>
      {/* Dynamic atmospheric ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[35rem] h-[35rem] rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-fuchsia-500/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-400" />
              <span>AleeX Engine Pro V4.0 Live</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
                AleeX Studio –{' '}
                <span className="block bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                  AI-Powered Audio Separation & Music Tools
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
                The world&apos;s most advanced independent spectral separator. Instantly isolate crisp high-frequency vocals, heavy drum transients, clean bass notes, and polyphonic piano harmonies from any audio or video file. Zero artifacts. Lossless outputs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenStudio}
                className="relative group overflow-hidden px-8 py-4.5 rounded-2xl font-bold tracking-wide text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 shadow-xl shadow-indigo-500/25 active:scale-95 transition-all text-center cursor-pointer"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Sliders className="w-5 h-5" /> Start Separating Free
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-550 to-cyan-550 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </button>

              <button
                onClick={() => onNavigate('voice-changer')}
                className={`px-8 py-4.5 rounded-2xl font-bold tracking-wide text-center border transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                  isDarkMode 
                    ? 'border-amber-500/30 bg-amber-550/10 hover:bg-amber-550/20 hover:border-amber-400 text-amber-400' 
                    : 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-[#D97706] shadow-xs'
                }`}
              >
                <Mic className="w-4 h-4 text-amber-500 animate-pulse" /> Try AI Voice Changer
              </button>
            </div>

            {/* Quick trust bullet statistics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/30">
              <div>
                <p className="text-lg sm:text-2xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                  99.8%
                </p>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Isolation Accuracy
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-black bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                  &lt;15s
                </p>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Splitting Process Speed
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-black bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  Lossless
                </p>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  WAV & FLAC Output Support
                </p>
              </div>
            </div>
          </div>

          {/* Graphical/Interactive Playground Columns */}
          <div className="lg:col-span-5 h-full relative">
            <div className={`p-6 rounded-3xl border shadow-2xl relative overflow-hidden flex flex-col justify-between h-96 transition-all ${
              isDarkMode 
                ? 'bg-[#111114] border-white/5 shadow-indigo-950/5' 
                : 'bg-white border-slate-200/90 shadow-slate-300/40'
            }`}>
              
              {/* Card top banner */}
              <div className="flex items-center justify-between border-b border-slate-800/20 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className={`text-xs font-bold tracking-wide uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Live Interactive Sandbox
                  </span>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-sm bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 border border-cyan-500/20 font-bold">
                  HTDemix Model Demo
                </span>
              </div>

              {/* Graphic Visual representation of split (Vocals waveform top, Instrumental bottom) */}
              <div className="space-y-4 py-4 relative z-15">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase">
                    <span>🎤 Isolated Vocals (Acapella)</span>
                    <span className="text-cyan-400 font-bold">{demoSplitRatio}% Isolated</span>
                  </div>
                  
                  {/* Vocal Waveform Representation */}
                  <div className="h-14 rounded-lg bg-slate-900/80 relative flex items-center justify-around px-2 border border-slate-800/80 overflow-hidden">
                    {/* Animated Wave blocks responsive to isolation slider */}
                    {Array.from({ length: 28 }).map((_, idx) => {
                      const baseHeight = 15 + Math.sin(idx * 0.4) * 20;
                      const ratioScale = demoSplitRatio / 100;
                      const activeHeight = baseHeight * ratioScale;
                      return (
                        <div
                          key={idx}
                          style={{ height: `${Math.max(3, activeHeight)}px` }}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlayingDemo 
                              ? 'bg-cyan-400 shadow-md shadow-cyan-400/25 animate-pulse' 
                              : 'bg-slate-700/80'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase">
                    <span>🎸 Backing Instrumental Track</span>
                    <span className="text-fuchsia-400 font-bold">{100 - demoSplitRatio}% Isolated</span>
                  </div>
                  
                  {/* Instrumental Waveform Representation */}
                  <div className="h-14 rounded-lg bg-slate-900/80 relative flex items-center justify-around px-2 border border-slate-800/80 overflow-hidden">
                    {/* Reverse scale responsive to slider */}
                    {Array.from({ length: 28 }).map((_, idx) => {
                      const baseHeight = 10 + Math.cos(idx * 0.5) * 25;
                      const ratioScale = (100 - demoSplitRatio) / 100;
                      const activeHeight = baseHeight * ratioScale;
                      return (
                        <div
                          key={idx}
                          style={{ height: `${Math.max(3, activeHeight)}px` }}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlayingDemo 
                              ? 'bg-fuchsia-400 shadow-md shadow-fuchsia-400/25 animate-pulse' 
                              : 'bg-slate-700/80'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Mixing Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold uppercase">
                    <span>Full Instrumental</span>
                    <span>50/50 Balance</span>
                    <span>Full Vocals</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={demoSplitRatio}
                    onChange={(e) => setDemoSplitRatio(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-705 accent-indigo-500 outline-hidden border-none"
                    style={{
                      background: `linear-gradient(to right, #ec4899 0%, #3b82f6 ${demoSplitRatio}%, #06b6d4 100%)`
                    }}
                  />
                </div>
              </div>

              {/* Slider Playback Actions */}
              <div className="border-t border-slate-800/20 pt-4 flex items-center justify-between">
                <button
                  onClick={() => setIsPlayingDemo(!isPlayingDemo)}
                  className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                    isPlayingDemo 
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25' 
                      : 'bg-indigo-600 text-white shadow-md hover:bg-indigo-550'
                  }`}
                >
                  {isPlayingDemo ? (
                    <>
                      <Pause className="w-4 h-4 fill-amber-400" /> Stop Demo Wave
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" /> Live Mix Preview
                    </>
                  )}
                </button>

                <button
                  onClick={onOpenStudio}
                  className="flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  Open Complete Mixer <MoveRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
