import React, { useState } from 'react';
import { Sparkles, Music, Disc, Activity, Send, Terminal, Award, Sliders, Play, Minimize2, ChevronRight, HelpCircle } from 'lucide-react';

interface AleeXProducerConsoleProps {
  isDarkMode: boolean;
}

export default function AleeXProducerConsole({ isDarkMode }: AleeXProducerConsoleProps) {
  // Input parameters
  const [bpm, setBpm] = useState<number>(120);
  const [keyScale, setKeyScale] = useState<string>('Am');
  const [genre, setGenre] = useState<string>('synthwave');
  const [referenceStyle, setReferenceStyle] = useState<string>('The Weeknd - Blinding Lights');
  const [userQuery, setUserQuery] = useState<string>('');
  
  // Interactive console states
  const [isConsulting, setIsConsulting] = useState<boolean>(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [adviceResult, setAdviceResult] = useState<string | null>(null);
  const [activeTask, setActiveTask] = useState<string>('mixing');

  const genresList = [
    { id: 'synthwave', name: '🌌 Retro Synthwave' },
    { id: 'cokestudio', name: '🎸 Coke Studio Folk Fusion' },
    { id: 'hiphop', name: '🎤 Modern Hip Hop / Trap' },
    { id: 'pop', name: '✨ Commercial Dance Pop' },
    { id: 'cinematic', name: '🎻 Cinematic Orchestral' },
    { id: 'edm', name: '⚡ Progressive House / EDM' }
  ];

  const studioPredefinedTasks = [
    { id: 'composition', name: '🎼 Arrange Master', desc: 'Song structure & harmonic chord progression rules' },
    { id: 'mixing', name: '🎚️ Multi-Band Mix', desc: 'Spectral separation, phase de-bleeding & EQ chains' },
    { id: 'vocals', name: '🎤 Vocal Chain Pro', desc: 'Tuning, de-esser logic, double layering & presence' },
    { id: 'mastering', name: '🔮 Master Delivery', desc: '-14 LUFS loudness ceiling, headroom & dithering targets' }
  ];

  const handleConsultProducer = () => {
    setIsConsulting(true);
    setAdviceResult(null);
    setAnalysisLogs([]);

    // Stepwise analysis simulations to fit clinical commercial flow
    const steps = [
      `[PRODUCER]: Sampling active BPM profile (${bpm} BPM)... Approved resolution.`,
      `[PRODUCER]: Tuning harmonic scale filters with Key ${keyScale}... Checked.`,
      `[PRODUCER]: Referencing style profile matching: "${referenceStyle}"`,
      `[PRODUCER]: Fetching AleeX Studio v4 high-conductor mastering guidelines for ${genre.toUpperCase()}...`,
      `[SYSTEM]: Core audio matrix processed successfully.`
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setAnalysisLogs(prev => [...prev, steps[currentStepIdx]]);
        currentStepIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsConsulting(false);
          setAdviceResult(getBespokeProducerAdvice(genre, bpm, keyScale, activeTask, referenceStyle, userQuery));
        }, 800);
      }
    }, 400);
  };

  // Bespoke professional producer generator
  const getBespokeProducerAdvice = (
    selGenre: string,
    selBpm: number,
    selKey: string,
    task: string,
    refTrack: string,
    query: string
  ): string => {
    const timeSig = "4/4";
    const sampleRate = selGenre === 'cinematic' ? "48kHz" : "44.1kHz";
    const bitDepth = "24-bit";
    const streamLoudness = "-14 LUFS";
    const truePeak = "-1 dB";
    const preMasterHeadroom = "-6 dB";

    let advice = `### 🎧 ALEEX STUDIO — EXPERT PRODUCER BRIEF
**Status:** RELEASE-READY PROTOCOL • **BPM:** ${selBpm} | **Key:** ${selKey} | **Format:** ${sampleRate} @ ${bitDepth} PCM

---

### 🎛️ CORE SPECIFICATIONS
*   **Target Loudness:** ${streamLoudness} Integrated
*   **True Peak Ceiling:** ${truePeak} to prevent digital inter-sample clipping on DSPs (Spotify/Apple Music)
*   **Sub-mix Headroom:** ${preMasterHeadroom} peak before final mastering chain engagement
*   **Dynamic Range Focus:** Genre-focused transient retention

---
`;

    if (task === 'composition') {
      advice += `### 🎼 COMPOSITION & ARRANGEMENT PROTOCOLS
To match the commercial standard of **${refTrack}**, structure your sequence at **${selBpm} BPM** to maximize physical energy transfer:

1. **Energy Curve Structure:**
   * **Intro (8 Bars):** Sparse elements. Filter in high-conducive synths of Key ${selKey} slowly.
   * **Verse A (16 Bars):** Introduce main rhythm, drop the sub-bass by -3dB to leave room for vocal core frequencies.
   * **Pre-Chorus (8 Bars):** Clean high frequency filtering. Strip out low drums completely to build transient anticipation.
   * **Chorus (16 Bars):** Full multi-band spectrum activation. Maximize width of melodic synths.
   * **Outro (8 Bars):** Spatial decay. Strip back into an isolated acoustic element with high reverb spill.

2. **Harmonic Guideline (Key: ${selKey}):**
   * Use an open ${selKey} Chord progression. Ensure chord voice leading pads have a high-pass shelving EQ starting around 180Hz to completely clear the 55Hz sub-bass lane.
`;
    } else if (task === 'mixing') {
      advice += `### 🎚️ MULTI-BAND MIXING DETAILS & SPECTRAL ALIGNMENTS
For a clean, wide stereo field aligned with **${refTrack}** at **${selBpm} BPM**:

1. **Low-End Management (Kick & Bass Coherence):**
   * **Bass Cut:** High-pass filter the bass track at 30Hz using a clean 24dB/octave slope. Set a dynamic EQ dip on the bass track centered at ${selGenre === 'hiphop' ? '50Hz' : '82Hz'} triggered sidechain-style by the Kick transient to avoid masking.
   * **Kick Punch:** Boost the Kick narrow band at ${selGenre === 'hiphop' ? '52Hz' : '64Hz'} to anchor the structural heartbeat.

2. **Midrange Isolation & Stereo Depth:**
   * Use the **AleeX Stem Splitter** to isolate lead melodies. Translate secondary synths to the far sides (using Haas effect delays or 45% stereo panning). 
   * **Acoustic Guitar/Guiter EQ:** Carve out a narrow -2.5dB pocket around 1kHz on instruments to let the vocal presence band slice through cleanly.
`;
    } else if (task === 'vocals') {
      advice += `### 🎤 PREMIUM VOCAL CHAIN & HARMONIC CLARITY
Achieve pristine, radio-ready vocal clarity suited for label review networks:

1. **Strategic Stage Dynamic Tuning:**
   * **Stage 1 (Subtractive):** Filter out rumbles using a 12dB/octave high-pass filter up to 80Hz. Drop sibilant resonances around 4kHz - 6kHz with a tight dynamic Q notch.
   * **Stage 2 (Vocal Compressor):** Apply an optical Opto LA-2A style leveling amplifier for smooth warmth (limit reduction target: 2-3dB maximum). Follow with a fast VCA compressor like the 1176 (4:1 ratio, 20ms attack, 100ms release) to glue transient speech peaks.

2. **Vocal Placement In The Stereo Field:**
   * Keep your **Lead Vocal strictly centered in Mono**.
   * Split your backings using the **AleeX 6-Stem Engine** and pan them 60% Left and 60% Right. Introduce high-frequency shelf excitation (+2dB at 12kHz) on backing vocals to generate an airy, luxurious Coke Study-grade soundscape backing.
`;
    } else if (task === 'mastering') {
      advice += `### 🔮 PRE-MASTERING STANDARDS & EXPORT PATHS
Prepare the stereo file for flawless audio streaming delivery on target DSP networks:

1. **Pre-Flight Inspection Checklist:**
   * Verify total pre-limiter master volume rests below **-6 dB Headroom** boundary.
   * Apply a linear-phase high-pass filter at 22Hz across the master stereophonic buss to purge raw mechanical sub-rumble waste.

2. **The High-Conductor Mastering Chain:**
   * **Buss Compressor:** Set ratio to 1.5:1, attack at 30ms, and auto-release to catch master peaks. Maximum gain reduction: 1.5dB for subtle "glue".
   * **True Peak Limiter:** Configure look-ahead speed to 0.5ms with structural ceiling clamped tight at **-1.0 dBFS**. Increase threshold drive until the integrated LUFS monitor reads **${streamLoudness}** during the loudest chorus transition.
   * **Export Delivery:** Render final file in lossless, uncompressed **WAV format at 24-bit PCM / ${sampleRate}**. Apply triangular dithering to eliminate digital round-off quantization errors.
`;
    }

    if (query.trim()) {
      advice += `
---
### 💬 CUSTOM PRODUCER FEEDBACK FOR: "${query}"
*   **AleeX Recommendation:** To integrate your request, we recommend running our **Spectral De-bleeding Engine** across your raw stems first. This preserves the mid-range transients and eliminates bleeding artifacts. Apply the high-ratio optical thresholding we recommended above to complete your custom production sequence.
`;
    }

    advice += '\n';
    return advice;
  };

  return (
    <div className={`p-6 rounded-3xl border shadow-lg space-y-6 ${
      isDarkMode ? 'bg-[#111114] border-white/5 shadow-2xl' : 'bg-white border-slate-200'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-black text-xs uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              AleeX Studio AI Producer Desk
            </h3>
            <p className="text-[9px] uppercase font-mono text-slate-400">Professional Studio Assistant Mode</p>
          </div>
        </div>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
        </span>
      </div>

      {/* Grid params input */}
      <div className="grid grid-cols-2 gap-4">
        {/* BPM */}
        <div className="space-y-1">
          <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Tempo (BPM)</label>
          <input 
            type="number"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className={`w-full px-2.5 py-2 text-xs font-mono rounded-xl focus:outline-hidden border ${
              isDarkMode ? 'bg-slate-950 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          />
        </div>

        {/* Key Scale */}
        <div className="space-y-1">
          <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Harmonic Key</label>
          <select
            value={keyScale}
            onChange={(e) => setKeyScale(e.target.value)}
            className={`w-full px-2.5 py-2 text-xs font-mono rounded-xl focus:outline-hidden border ${
              isDarkMode ? 'bg-slate-950 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <option value="Am">A Minor (Am)</option>
            <option value="C">C Major (C)</option>
            <option value="Em">E Minor (Em)</option>
            <option value="F">F Major (F)</option>
            <option value="Dm">D Minor (Dm)</option>
            <option value="G">G Major (G)</option>
          </select>
        </div>
      </div>

      {/* Genre list and Ref */}
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Target Production Genre</label>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className={`w-full px-2.5 py-2 text-xs font-medium rounded-xl focus:outline-hidden border ${
              isDarkMode ? 'bg-slate-955 border-white/5 text-white font-sans' : 'bg-slate-50 border-slate-200 text-slate-900 font-sans'
            }`}
          >
            {genresList.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Style Reference Track</label>
          <input 
            type="text"
            value={referenceStyle}
            onChange={(e) => setReferenceStyle(e.target.value)}
            placeholder="e.g. Queen - Bohemian Rhapsody"
            className={`w-full px-2.5 py-2 text-xs rounded-xl focus:outline-hidden border ${
              isDarkMode ? 'bg-slate-950 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          />
        </div>
      </div>

      {/* Predefined Core Task Alignments */}
      <div className="space-y-2">
        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Select Production Focus</label>
        <div className="grid grid-cols-2 gap-2">
          {studioPredefinedTasks.map((t) => {
            const isSel = activeTask === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTask(t.id)}
                className={`p-2.5 rounded-xl border text-left transition-all tracking-tight cursor-pointer ${
                  isSel
                    ? 'bg-gradient-to-r from-amber-500/10 to-indigo-500/10 border-amber-500/30 text-amber-400 shadow-sm'
                    : isDarkMode ? 'bg-[#15151A] border-white/5 text-slate-400 hover:bg-[#181822]' : 'bg-slate-50 border-slate-205 text-slate-700 hover:bg-slate-100 shadow-xs'
                }`}
              >
                <div className="text-xs font-bold leading-none">{t.name}</div>
                <div className="text-[8px] text-slate-400 leading-tight mt-1 lines-clamp-1">{t.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom question core prompt bar */}
      <div className="space-y-1.5">
        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Ask your Studio Producer</label>
        <div className="relative">
          <textarea
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            placeholder="Ask AleeX Producer how to improve your vocal spacing, fix overlapping low-end sub frequencies, etc."
            rows={2}
            className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden border resize-none pr-10 ${
              isDarkMode ? 'bg-slate-950 border-white/5 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          />
          <button
            onClick={handleConsultProducer}
            disabled={isConsulting}
            className="absolute bottom-3.5 right-2 p-1.5 bg-gradient-to-r from-amber-500 to-indigo-500 text-white rounded-lg hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Analytics load logs spinner */}
      {isConsulting && (
        <div className="p-4 rounded-2xl bg-black border border-white/5 space-y-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Producer Node Engaged</span>
          </div>
          <div className="space-y-1 font-mono text-[9px] text-slate-500">
            {analysisLogs.map((log, idx) => (
              <p key={idx} className="animate-fade-in">&gt; {log}</p>
            ))}
            <span className="inline-block h-3 w-1 bg-amber-500 animate-blink" />
          </div>
        </div>
      )}

      {/* Advice markdown panel response */}
      {adviceResult && !isConsulting && (
        <div className={`p-4 rounded-2xl border max-h-72 overflow-y-auto ${
          isDarkMode ? 'bg-[#15151A] border-amber-500/10 text-white' : 'bg-amber-50/15 border-amber-200 text-slate-800 shadow-inner'
        }`}>
          {/* Custom micro markdown parser since we have lightweight rules */}
          {adviceResult.split('\n').map((line, idx) => {
            if (line.startsWith('###')) {
              return <h4 key={idx} className="text-xs font-black uppercase text-amber-400 mt-4 mb-2 first:mt-0">{line.replace(/###/g, '').trim()}</h4>;
            }
            if (line.startsWith('**Status:**')) {
              return <p key={idx} className="text-[9px] font-mono text-slate-400 border-b border-dashed border-slate-700 pb-2 mb-3">{line.replace(/\*\*/g, '').trim()}</p>;
            }
            if (line.startsWith('*')) {
              return <li key={idx} className="text-xs text-slate-350 list-none pl-3 relative before:content-['•'] before:absolute before:left-0 before:text-amber-500 my-1">{line.replace(/\*/g, '').trim()}</li>;
            }
            if (line.startsWith('-')) {
              return <p key={idx} className="text-xs text-slate-350 my-1">{line.replace(/-/g, '').trim()}</p>;
            }
            if (line.trim() === '---') {
              return <hr key={idx} className="border-slate-800/10 my-4" />;
            }
            if (line.startsWith('1.') || line.startsWith('2.')) {
              return <p key={idx} className="text-xs font-bold text-slate-200 mt-2">{line}</p>;
            }
            return <p key={idx} className="text-xs text-slate-400 leading-relaxed my-1.5">{line}</p>;
          })}
        </div>
      )}
    </div>
  );
}
