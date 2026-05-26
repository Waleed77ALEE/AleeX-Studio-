import React, { useState } from 'react';
import { UploadCloud, Layers, Cpu, Download, Info, Check, Sparkles, Wand2 } from 'lucide-react';

interface HowItWorksProps {
  isDarkMode: boolean;
}

export default function HowItWorks({ isDarkMode }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: '1. Fast Audio/Video Upload',
      icon: <UploadCloud className="w-8 h-8" />,
      tagline: 'Lossless intake framework',
      description: 'Upload your audio/video tracks (MP3, WAV, FLAC, MKV, MP4) directly into our web dashboard. High-speed drag and drop triggers instant ingestion pipelines, prepping your waveforms for deep model alignment.',
      techSnippet: 'Ingestion: Chunked cloud streaming. Formats: 16/24/32-bit float, arbitrary sample rates.'
    },
    {
      title: '2. Multi-model AI Spectral Splitting',
      icon: <Cpu className="w-8 h-8 text-cyan-400" />,
      tagline: 'HTDemix Artificial Neural Networks',
      description: 'The AleeX Engine splits the source frequencies via deep neural networks. Utilizing Fourier Transforms and hybrid convolution-attention decoders, it mathematically subtracts unwanted sonic interference with absolute phase stability.',
      techSnippet: 'Model Layer: 140M Parameter Attention block. Resolution: 2048-point Spectrograms.'
    },
    {
      title: '3. Stereo Balancing & Spatial Reconstruction',
      icon: <Layers className="w-8 h-8 text-fuchsia-400" />,
      tagline: 'High Dynamic Re-Synthesis',
      description: 'Our algorithms scan the pan spatial distribution of the voice and individual instruments. Drums are separated with transient preservation, while acoustic harmonics (guitar, synths, piano) are mapped with perfect stereo stage preservation.',
      techSnippet: 'DSP Engine: Sub-band reconstruction filters, trans-frequency cross-mask adjustments.'
    },
    {
      title: '4. Immediate High-Quality Download',
      icon: <Download className="w-8 h-8 text-emerald-400" />,
      tagline: 'Export to WAV, FLAC or MP3',
      description: 'Download isolated stems in your requested high fidelity formats. Mix channels right inside the browser to hear separation results immediately on individual tracks, with dedicated sliders and level meters.',
      techSnippet: 'Sample Output: WAV (32-bit Float, 48kHz, lossless), ZIP stems archiver.'
    }
  ];

  return (
    <section className={`py-18 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C] text-white' : 'bg-[#F1F5F9]/55 text-slate-850'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-fuchsia-500/10 text-fuchsia-400 rounded-full text-xs font-mono font-bold tracking-wide uppercase">
            <Wand2 className="w-3.5 h-3.5" /> High-Performance AI Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How AleeX Studio Splits Your Sound
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Understanding the advanced, lossless neural spectral processing pipeline of our studio environment.
          </p>
        </div>

        {/* Step Slider Navigation Timeline */}
        <div className="grid lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
          
          {/* Column A (Nav Timeline List) */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-4.5 rounded-2xl text-left border flex items-center gap-4 transition-all uppercase font-bold cursor-pointer ${
                    isActive 
                      ? isDarkMode 
                        ? 'bg-[#111114] border-cyan-500 text-cyan-400 font-extrabold shadow-md' 
                        : 'bg-white border-indigo-600 text-indigo-700 shadow-sm'
                      : isDarkMode 
                        ? 'border-white/5 bg-[#111114]/30 hover:bg-white/10 text-slate-400' 
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500'
                  }`}
                >
                  <div className={`p-2 rounded-xl transition-colors ${
                    isActive ? 'bg-cyan-500/15 text-cyan-400' : 'bg-slate-800/10 text-slate-500'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-slate-400">Step {idx + 1} of 4</h4>
                    <p className={`text-sm tracking-tight ${isActive ? '' : 'text-slate-400'}`}>
                      {step.title.substring(3)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Column B (Detail Presentation Card) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-10 rounded-3xl border shadow-xl space-y-6 relative overflow-hidden h-full min-h-[300px] ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Sparkles className="w-40 h-40 text-cyan-400" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#6366F1] bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/15">
                  {steps[activeStep].tagline}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  AleeX Pipeline Phase {activeStep + 1}/4
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight mt-2">
                {steps[activeStep].title}
              </h3>
              
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {steps[activeStep].description}
              </p>

              {/* Technical block */}
              <div className={`p-4 rounded-xl border font-mono text-xs flex items-start gap-2.5 ${
                isDarkMode ? 'bg-black border-white/5 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}>
                <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-400 block mb-0.5">Under-the-Hood Technology:</span>
                  {steps[activeStep].techSnippet}
                </div>
              </div>

              {/* Verification Checklist */}
              <ul className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <li className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-450" /> Latency-free monitoring
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-450" /> Bit-identical audio matching
                </li>
              </ul>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
