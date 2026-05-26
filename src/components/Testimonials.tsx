import React from 'react';
import { Star, MessageSquare, Flame, Heart, Sparkles, Trophy } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  isDarkMode: boolean;
}

export default function Testimonials({ isDarkMode }: TestimonialsProps) {
  const reviews: Testimonial[] = [
    {
      id: '1',
      name: 'Marcus K.',
      role: 'Grammy® Nominated Beatmaker & DJ',
      avatar: 'MK',
      content: "The vocal remover is absolutely stellar. HTDemix-V4 resolves vocal phrases without leaking snare harmonics or cymbal leakage entirely. It has saved me multiple clearance headaches when drafting major remixes.",
      rating: 5,
      tags: ['Vocals', 'Drums Isolation', 'Lossless WAV']
    },
    {
      id: '2',
      name: 'Sarah Louise',
      role: 'Dialogue Editor & Sound Designer at SlatePod',
      avatar: 'SL',
      content: "AleeX Studio is a game changer for environmental recordings. I split dialog lines from a video recorded at a stormy trade show venue. It deleted the giant wind hum and isolated the presenter perfectly. Phenomenal tool.",
      rating: 5,
      tags: ['Video Audio', 'De-Noise', 'Dialog Isolation']
    },
    {
      id: '3',
      name: 'D-Symmetric',
      role: 'Synthwave Producer & remix artist',
      avatar: 'DS',
      content: "I dropped some legacy synth master tapes that didn't have multi-tracks anymore. AleeX separated the bass synth from the center pads with superb clarity. Dynamic stereo image remains fully intact.",
      rating: 5,
      tags: ['Multi-Stem Splitting', 'Bass Extraction', 'Synthesizer']
    }
  ];

  return (
    <section className={`py-18 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C]' : 'bg-[#F1F5F9]/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with quick stats */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-mono font-bold tracking-wide uppercase">
            <Trophy className="w-3.5 h-3.5 text-yellow-450 animate-bounce" /> Trusted by 50,000+ Creators Worldwide
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            What Audio Professionals Are Saying
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Discover how producers, DJs, dialogue editors, and artists integrate AleeX Studio’s clean models in active play lines.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between group hover:shadow-lg hover:scale-[1.01] ${
                isDarkMode 
                  ? 'bg-[#111114] border-white/5 hover:border-white/10 hover:bg-[#111114]/90' 
                  : 'bg-white border-slate-200/90 shadow-xs'
              }`}
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed italic">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>

              {/* Bio details */}
              <div className="pt-6 border-t border-slate-800/10 mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-550 to-fuchsia-500 flex items-center justify-center shadow-md shrink-0">
                  <span className="text-white font-black text-xs uppercase">{rev.avatar}</span>
                </div>
                <div>
                  <h4 className={`font-bold text-sm leading-none ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                    {rev.name}
                  </h4>
                  <p className="text-slate-400 text-[10px] mt-1 uppercase font-semibold tracking-wider font-mono">
                    {rev.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Industry Trust Indicators */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="font-sans font-black text-md sm:text-lg animate-pulse">CREATIVE LABS</span>
          <span className="font-sans font-black text-md sm:text-lg">BEATPORT MIXES</span>
          <span className="font-sans font-black text-md sm:text-lg animate-pulse">SOUND DESIGN CORP</span>
          <span className="font-sans font-black text-md sm:text-lg">DAW USER ALLIANCE</span>
        </div>

      </div>
    </section>
  );
}
