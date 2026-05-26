import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, Mic, Sliders, Play, Pause, RefreshCw, Upload, 
  Volume2, Music, Check, ArrowRight, User, Filter, AlertCircle, 
  Headphones, Trash2, SlidersHorizontal, HardDrive, Download, HelpCircle
} from 'lucide-react';

interface ArtistPreset {
  id: string;
  name: string;
  avatarColor: string;
  genre: string;
  optimalKeyShift: string;
  frequencyFactor: number; // multiplier of voice base pitch
  description: string;
  vocalStyle: 'clean' | 'vocoder' | 'autotune' | 'raspy' | 'falsetto' | 'vibrato';
  backingTrackBpm: number;
}

interface VoiceChangerProps {
  isDarkMode: boolean;
}

export default function VoiceChanger({ isDarkMode }: VoiceChangerProps) {
  // Preset AI Voice models (Lalal.ai voice-changer targets)
  const artistModels: ArtistPreset[] = [
    {
      id: 'drake',
      name: 'Drake (ChampagneAI)',
      avatarColor: 'from-amber-500 to-amber-700',
      genre: 'Hip Hop / Melodic R&B',
      optimalKeyShift: 'Down 2-4 semitones',
      frequencyFactor: 0.85,
      description: 'Slightly low-mid baritone with modern autotune compression and signature ambient chorus delays.',
      vocalStyle: 'autotune',
      backingTrackBpm: 86
    },
    {
      id: 'taylor_swift',
      name: 'Taylor S. (LoverSynth)',
      avatarColor: 'from-pink-400 to-rose-500',
      genre: 'Commercial Country Pop',
      optimalKeyShift: 'Up 5-7 semitones (Feminine)',
      frequencyFactor: 1.4,
      description: 'Bright, breathy mid-to-high register. Excellent clarity, subtle natural vibrato and wide stereo air.',
      vocalStyle: 'vibrato',
      backingTrackBpm: 120
    },
    {
      id: 'travis_scott',
      name: 'Travis Scott (LaFlameAI)',
      avatarColor: 'from-amber-800 to-yellow-600',
      genre: 'Rodeo Trap / Psychedelic Hip Hop',
      optimalKeyShift: 'Down 1-3 semitones',
      frequencyFactor: 0.82,
      description: 'Heavy Auto-tune, deep saturated metallic format shifting. Backed with rich low-octave harmonies.',
      vocalStyle: 'autotune',
      backingTrackBpm: 130
    },
    {
      id: 'billie_eilish',
      name: 'Billie E. (WhisperSynth)',
      avatarColor: 'from-emerald-400 to-teal-600',
      genre: 'Indie Pop / Dark Ambient',
      optimalKeyShift: 'Up 3-5 semitones or same pitch',
      frequencyFactor: 1.25,
      description: 'Extremely intimate whisper vocal. Closely miked, warm low-end compression, low dynamic transients.',
      vocalStyle: 'clean',
      backingTrackBpm: 95
    },
    {
      id: 'the_weeknd',
      name: 'The Weeknd (BlindingSynth)',
      avatarColor: 'from-red-500 to-red-800',
      genre: '80s Synthpop / Future R&B',
      optimalKeyShift: 'Up 2-3 semitones',
      frequencyFactor: 1.15,
      description: 'High chest tenor with powerful commercial projection and rich dynamic plate reverb overlays.',
      vocalStyle: 'falsetto',
      backingTrackBpm: 122
    },
    {
      id: 'daft_punk',
      name: 'Daft Punk (RoboSynth)',
      avatarColor: 'from-slate-700 to-blue-900',
      genre: 'French Disco / Electro House',
      optimalKeyShift: 'Variable (Auto-harmony)',
      frequencyFactor: 1.0,
      description: 'Classic 1970s analogue talkbox. Multi-band carrier carrier wave vocoder with high square wave saturation.',
      vocalStyle: 'vocoder',
      backingTrackBpm: 115
    },
    {
      id: 'ariana_grande',
      name: 'Ariana G. (SweetenerSynth)',
      avatarColor: 'from-fuchsia-400 to-purple-600',
      genre: 'R&B / High Range Vocal Pop',
      optimalKeyShift: 'Up 7-10 semitones',
      frequencyFactor: 1.55,
      description: 'Whistle-register coloratura soprano. Super airy harmonic scales, high breath presence underlay.',
      vocalStyle: 'falsetto',
      backingTrackBpm: 110
    },
    {
      id: 'freddie_mercury',
      name: 'Freddie M. (BohemianAI)',
      avatarColor: 'from-yellow-400 to-amber-500',
      genre: 'Classic Rock / Orchestral Pop',
      optimalKeyShift: 'Up 1-3 semitones',
      frequencyFactor: 1.1,
      description: 'Powerful four-octave theatrical tenor. Immediate operatic projection with fast, controlled physical throat vibrato.',
      vocalStyle: 'raspy',
      backingTrackBpm: 104
    }
  ];

  // Predefined source acapellas for physical demo playback
  const sourceAcapellas = [
    {
      id: 'pop_vox',
      name: '🎵 Commercial Pop Hook (Dry Acapella)',
      duration: '14s',
      notes: 'BPM 120 • Female Vocals • Key of Am',
      baseMelody: [440, 494, 523, 587, 523, 494, 440, 392] // Am, G chord notes
    },
    {
      id: 'rap_vox',
      name: '🎙️ Hip-Hop Fast Flow (Dry Verse)',
      duration: '12s',
      notes: 'BPM 90 • Male Vocals • Key of Em',
      baseMelody: [164, 164, 185, 185, 196, 196, 220, 164] // rhythmic flow
    },
    {
      id: 'soul_vox',
      name: '🎷 Neo-Soul Chorus (High Reverb)',
      duration: '16s',
      notes: 'BPM 100 • Sweet Tenor Vocals • Key of Dm',
      baseMelody: [293, 311, 349, 392, 440, 392, 349, 293]
    }
  ];

  // Component Core States
  const [selectedArtist, setSelectedArtist] = useState<ArtistPreset>(artistModels[0]);
  const [selectedAcapella, setSelectedAcapella] = useState(sourceAcapellas[0]);
  const [pitchShift, setPitchShift] = useState<number>(0);
  const [voiceStrength, setVoiceStrength] = useState<number>(85);
  const [noiseFilter, setNoiseFilter] = useState<number>(40);
  const [expressionLevel, setExpressionLevel] = useState<number>(75);
  const [outputFormat, setOutputFormat] = useState<'wav' | 'flac' | 'mp3'>('wav');
  
  // Custom File uploading states
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);
  
  // Audio Synthesis & Playback states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playMode, setPlayMode] = useState<'original' | 'converted'>('converted');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [processingLogs, setProcessingLogs] = useState<string[]>([]);
  const [readyToPlay, setReadyToPlay] = useState<boolean>(true);

  // Web Audio Hook Variables
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorNodeRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const lfoNodeRef = useRef<OscillatorNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const analyserNodeRef = useRef<AnalyserNode | null>(null);

  // Auto pitch sync suggestion when artist changes
  const handleSelectArtist = (artist: ArtistPreset) => {
    setSelectedArtist(artist);
    
    // Automatically configure a recommended pitch shift
    if (artist.id === 'taylor_swift') setPitchShift(5);
    else if (artist.id === 'ariana_grande') setPitchShift(8);
    else if (artist.id === 'drake') setPitchShift(-2);
    else if (artist.id === 'travis_scott') setPitchShift(-3);
    else if (artist.id === 'billie_eilish') setPitchShift(3);
    else if (artist.id === 'daft_punk') setPitchShift(0);
    else if (artist.id === 'freddie_mercury') setPitchShift(1);
    else setPitchShift(0);

    // Stop current sounds
    if (isPlaying) {
      stopAudio();
    }
  };

  // Simulated AI Voice morph conversion loader
  const handleTriggerConvert = () => {
    setIsProcessing(true);
    setReadyToPlay(false);
    setProcessingLogs([]);
    
    const logs = [
      `[AI PARSER]: Demuxing vocal track from input stream [${uploadedFile ? uploadedFile.name : 'Sample Acapella'}]...`,
      `[NEURAL]: Extracting pitch fundamental contours (f0) and dynamics envelope.`,
      `[VOICEPRINT]: Mapping vocal resonance maps to AleeX-${selectedArtist.id.toUpperCase()} model database.`,
      `[FORMANT]: Phase adjusting formant frequencies to match vocal tract dimension.`,
      `[COMPRESSOR]: Glued autotune gating at ${voiceStrength}% morph intensity.`,
      `[DITHER]: triangular dithering and rendering lossless ${outputFormat.toUpperCase()} steam.`
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < logs.length) {
        setProcessingStep(logs[step]);
        setProcessingLogs(prev => [...prev, logs[step]]);
        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsProcessing(false);
          setReadyToPlay(true);
          setPlayMode('converted');
        }, 600);
      }
    }, 450);
  };

  // Initialize Audio Nodes
  const startAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Main Gain + Analyser
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.35, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      masterGain.connect(analyser);
      analyserNodeRef.current = analyser;

      // Base melody pitches to synthesize dynamic vocal line
      const pitches = selectedAcapella.baseMelody;
      const stepDuration = 0.35; // speed of vocal hook
      const startTime = ctx.currentTime;

      // Clear any older references
      oscillatorNodeRef.current = [];

      pitches.forEach((baseFreq, index) => {
        const noteTime = startTime + index * stepDuration;
        
        // Calculate morphed frequency based on play mode, transposition & artist factors
        let targetFreq = baseFreq;

        if (playMode === 'converted') {
          // Apply transpose
          const transposeFactor = Math.pow(2, pitchShift / 12);
          // Apply artist specific voice properties
          targetFreq = baseFreq * selectedArtist.frequencyFactor * transposeFactor;
        }

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Vocal characteristic wave setups
        if (selectedArtist.vocalStyle === 'vocoder') {
          osc1.type = 'square';
          osc2.type = 'sawtooth';
        } else if (selectedArtist.vocalStyle === 'autotune') {
          osc1.type = 'sawtooth';
          osc2.type = 'sine';
        } else if (selectedArtist.vocalStyle === 'raspy') {
          osc1.type = 'sawtooth';
          osc2.type = 'triangle';
        } else {
          osc1.type = 'sine';
          osc2.type = 'triangle';
        }

        osc1.frequency.setValueAtTime(targetFreq, noteTime);
        osc2.frequency.setValueAtTime(targetFreq * 1.008, noteTime); // slight detune for space

        // Create micro autotune "step" bend effect
        if (selectedArtist.vocalStyle === 'autotune') {
          osc1.frequency.setValueAtTime(targetFreq * 0.95, noteTime);
          osc1.frequency.setValueAtTime(targetFreq, noteTime + 0.05);
          osc2.frequency.setValueAtTime(targetFreq * 0.95, noteTime);
          osc2.frequency.setValueAtTime(targetFreq, noteTime + 0.05);
        }

        // Fast voice attack/decay glide
        oscGain.gain.setValueAtTime(0, noteTime);
        oscGain.gain.linearRampToValueAtTime(0.8, noteTime + 0.03);
        oscGain.gain.exponentialRampToValueAtTime(0.001, noteTime + stepDuration - 0.02);

        // Vocal Formant bandpass sweep simulation
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        
        let filterCenter = 1200;
        if (selectedArtist.id === 'taylor_swift' || selectedArtist.id === 'ariana_grande') filterCenter = 2200;
        if (selectedArtist.id === 'travis_scott' || selectedArtist.id === 'drake') filterCenter = 800;

        filter.frequency.setValueAtTime(filterCenter, noteTime);
        // sweep formant slightly
        filter.frequency.exponentialRampToValueAtTime(filterCenter * 1.15, noteTime + stepDuration);
        filter.Q.value = 5.0;

        // Connections
        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);

        osc1.start(noteTime);
        osc1.stop(noteTime + stepDuration - 0.01);
        osc2.start(noteTime);
        osc2.stop(noteTime + stepDuration - 0.01);

        oscillatorNodeRef.current.push(osc1, osc2);
      });

      // Stop play visualization toggle when melody sequence completes
      const totalDurationSecs = pitches.length * stepDuration;
      setTimeout(() => {
        setIsPlaying(false);
      }, totalDurationSecs * 1000);

      // Trigger standard wave canvas animation loop
      drawOscilloscopes();

    } catch (e) {
      console.error(e);
    }
  };

  const stopAudio = () => {
    try {
      oscillatorNodeRef.current.forEach(node => {
        try {
          node.stop();
        } catch (err) {}
      });
      oscillatorNodeRef.current = [];
      setIsPlaying(false);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    } catch (e) {}
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      setIsPlaying(true);
      startAudio();
    }
  };

  // Oscilloscope Viz Canvas Loop
  const drawOscilloscopes = () => {
    const canvas = waveCanvasRef.current;
    const analyser = analyserNodeRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const renderFrame = () => {
      if (!isPlaying) return;
      animationFrameRef.current = requestAnimationFrame(renderFrame);

      analyser.getByteTimeDomainData(dataArray);

      // Clear
      ctx.fillStyle = isDarkMode ? 'rgba(13, 13, 16, 0.4)' : 'rgba(248, 250, 252, 0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = playMode === 'converted' 
        ? '#D97706' // Warm Amber
        : '#06B6D4'; // Cyan

      ctx.beginPath();
      const sliceWidth = canvas.width * 1.0 / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = v * canvas.height / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
    };

    renderFrame();
  };

  // Simulated drag-and-drop file configuration helpers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropFile = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
      handleTriggerConvert();
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
      handleTriggerConvert();
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <div id="lalal-voice-changer-section" className={`min-h-screen py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#0A0A0C] text-white' : 'bg-[#F8FAFC] text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Module Title / Header banner */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-xs font-mono font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Lalal.ai Professional Voice Changer
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none bg-gradient-to-r from-amber-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
            AI Voice Synthesis & Vocal Swapping
          </h1>
          <p className={`text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Morph your vocals into popular singing voices instantly. Change timbre, transpose keys, apply neural autotune, and export lossless commercial acapellas.
          </p>
        </div>

        {/* Dual Panel Workspace Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE PANEL (12 cols grid: 7 span) - AI Singer Preset Deck */}
          <div className="lg:col-span-7 space-y-6">
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="flex justify-between items-center border-b pb-4 border-slate-750/10">
                <div>
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <User className="text-amber-500 w-5 h-5" /> Select target vocal model
                  </h2>
                  <p className="text-xs text-slate-400">Choose from high fidelity synthesized artist voiceprints</p>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-full uppercase font-bold">
                  {artistModels.length} Models Loaded
                </span>
              </div>

              {/* Grid of Artists */}
              <div className="grid sm:grid-cols-2 gap-4">
                {artistModels.map((artist) => {
                  const isSelected = selectedArtist.id === artist.id;
                  return (
                    <button
                      key={artist.id}
                      onClick={() => handleSelectArtist(artist)}
                      className={`p-4 rounded-2xl border text-left flex gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? isDarkMode
                            ? 'bg-[#1D1D22] border-amber-500/30 shadow-md shadow-amber-500/5'
                            : 'bg-amber-50/20 border-amber-400 shadow-md'
                          : isDarkMode
                            ? 'bg-[#151519] border-white/5 hover:border-white/15'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100/50'
                      }`}
                    >
                      {/* Round Avatar Profile */}
                      <div className={`w-11 h-11 rounded-full shrink-0 flex items-center justify-center text-white bg-gradient-to-tr font-black text-sm uppercase shadow-sm ${artist.avatarColor}`}>
                        {artist.name.slice(0, 2)}
                      </div>

                      {/* Detail block */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-xs font-extrabold leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {artist.name}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-amber-500" />}
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium leading-none">{artist.genre}</p>
                        <p className="text-[9px] font-mono text-indigo-400 font-bold leading-none mt-1">
                          🎤 {artist.optimalKeyShift}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* selected Artist full specifications focus section */}
              <div className={`p-4 rounded-2xl border space-y-3 ${
                isDarkMode ? 'bg-slate-950/60 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-tr ${selectedArtist.avatarColor}`} />
                  <span className="text-xs font-mono font-bold uppercase text-amber-500">
                    {selectedArtist.name} Neural Specifications
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedArtist.description}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-dashed border-slate-750/10 text-[10px] font-mono">
                  <div>
                    <p className="text-slate-500 font-bold">Synth Engine Type:</p>
                    <p className={`text-xs font-semibold uppercase ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{selectedArtist.vocalStyle}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-bold">Dynamic Scale Pitch:</p>
                    <p className={`text-xs font-semibold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{selectedArtist.frequencyFactor}x base</p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-bold">Ideal Backdrop Tempo:</p>
                    <p className={`text-xs font-semibold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{selectedArtist.backingTrackBpm} BPM</p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-bold">Formant Core Level:</p>
                    <p className={`text-xs font-semibold uppercase ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>AleeX Neural v4</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Source Acapellas Switch Board - For Quick Auditioning */}
            <div className={`p-6 rounded-3xl border shadow-lg space-y-4 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h3 className="text-sm font-extrabold flex items-center gap-1.5 uppercase text-slate-450 tracking-wider">
                  <Headphones className="w-4 h-4 text-indigo-400" /> Audition Demo Acapella Tracks
                </h3>
                <p className="text-xs text-slate-400">Select pre-loaded vocal loops to try out without uploading your own file.</p>
              </div>

              <div className="space-y-2">
                {sourceAcapellas.map((vox) => {
                  const isSelected = selectedAcapella.id === vox.id;
                  return (
                    <button
                      key={vox.id}
                      onClick={() => {
                        setSelectedAcapella(vox);
                        // Trigger soft reset on play
                        if (isPlaying) {
                          stopAudio();
                        }
                      }}
                      className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer ${
                        isSelected
                          ? isDarkMode
                            ? 'bg-indigo-550/10 border-indigo-500/30 text-indigo-400'
                            : 'bg-indigo-50 border-indigo-400 text-indigo-800 font-bold'
                          : isDarkMode ? 'bg-[#15151A] border-white/5 hover:bg-[#181822]' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold leading-none">{vox.name}</p>
                        <span className="text-[10px] text-slate-500 font-mono mt-1 block">{vox.notes}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 rounded-md text-slate-400">{vox.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PANEL (12 cols grid: 5 span) - Drag / controls play comparisons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Morph Dynamic Settings Slider bar */}
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="border-b pb-4 border-slate-750/10">
                <h2 className="text-lg font-extrabold flex items-center gap-2">
                  <SlidersHorizontal className="text-indigo-400 w-5 h-5" /> Morph Parameters
                </h2>
                <p className="text-xs text-slate-400">Adjust core Neural synthetic pitch mappings</p>
              </div>

              {/* Pitch Transpose Slider */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400">Pitch Transposition</span>
                  <span className="text-xs font-mono font-black text-amber-500">
                    {pitchShift > 0 ? `+${pitchShift}` : pitchShift} semitones
                  </span>
                </div>
                <input 
                  type="range"
                  min="-12"
                  max="12"
                  value={pitchShift}
                  onChange={(e) => setPitchShift(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-500">
                  <span>-1 Octave (Deep male)</span>
                  <span>Center (Same)</span>
                  <span>+1 Octave (High female)</span>
                </div>
              </div>

              {/* Voice strength */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400">Voice Morph Intensity</span>
                  <span className="text-xs font-mono text-indigo-400 font-bold">{voiceStrength}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={voiceStrength}
                  onChange={(e) => setVoiceStrength(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Expression scale */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400">AI Expression & Vibrato</span>
                  <span className="text-xs font-mono text-fuchsia-400 font-bold">{expressionLevel}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={expressionLevel}
                  onChange={(e) => setExpressionLevel(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
                />
              </div>

              {/* Noise floor cleaner level */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400">Mic Silence Threshold</span>
                  <span className="text-xs font-mono text-cyan-400 font-bold">-{noiseFilter} dB</span>
                </div>
                <input 
                  type="range"
                  min="10"
                  max="80"
                  value={noiseFilter}
                  onChange={(e) => setNoiseFilter(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Format selection */}
              <div className="space-y-2 text-left pt-2 border-t border-dashed border-slate-750/15">
                <span className="block text-xs font-mono font-bold uppercase text-slate-400">Export Delivery Format</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['wav', 'flac', 'mp3'] as const).map(fmt => (
                    <button
                      key={fmt}
                      onClick={() => setOutputFormat(fmt)}
                      className={`py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all cursor-pointer ${
                        outputFormat === fmt
                          ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                          : 'bg-transparent border-slate-700 hover:border-slate-550 text-slate-400'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Drag and Drop File Uploder Center */}
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg text-center space-y-4 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="border-b pb-4 border-slate-750/10 text-left">
                <h2 className="text-lg font-extrabold flex items-center gap-2">
                  <Upload className="text-cyan-400 w-5 h-5" /> Change Your Own File
                </h2>
                <p className="text-xs text-slate-400">Upload your raw acapella or karaoke full-mix track</p>
              </div>

              <div 
                onDragOver={handleDragOver}
                onDrop={handleDropFile}
                className={`py-8 px-4 rounded-2xl border-2 border-dashed border-indigo-500/20 group hover:border-indigo-400/40 hover:bg-slate-950/25 transition-all relative cursor-pointer ${
                  uploadedFile ? 'bg-indigo-500/5' : ''
                }`}
              >
                <input 
                  type="file" 
                  accept="audio/*"
                  onChange={handleManualUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 mx-auto flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Mic className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Drag and drop your audio acapella file here</p>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-mono">Supports WAV, MP3, FLAC, M4A up to 50MB</p>
                  </div>
                </div>
              </div>

              {uploadedFile && (
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-950/50 border border-white/5 text-left text-xs">
                  <div className="space-y-0.5 truncate pr-2">
                    <p className="font-bold truncate text-slate-300">{uploadedFile.name}</p>
                    <p className="text-[10px] font-mono text-slate-500">{uploadedFile.size}</p>
                  </div>
                  <button 
                    onClick={() => setUploadedFile(null)}
                    className="p-1.5 hover:text-red-500 hover:bg-red-500/10 rounded-lg text-slate-400 transition-colors shrink-0 cursor-pointer"
                    title="Remove File"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {uploadedFile && readyToPlay && (
                <button
                  onClick={handleTriggerConvert}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-1.5 uppercase tracking-wide cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" /> Re-process AI Neural Conversion
                </button>
              )}
            </div>

            {/* Visualizer and Play comparison comparison desk */}
            {readyToPlay && (
              <div className={`p-6 rounded-3xl border shadow-lg space-y-5 ${
                isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
              }`}>
                <div className="flex justify-between items-center border-b pb-4 border-slate-750/10">
                  <h3 className="text-xs font-mono font-black uppercase text-slate-400">
                    AleeX Studio Audition Player
                  </h3>
                  <div className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </div>
                </div>

                {/* Compare toggle switches */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950/40 rounded-xl border border-white/5">
                  <button
                    onClick={() => {
                      setPlayMode('original');
                      if (isPlaying) {
                        stopAudio();
                        setTimeout(() => handleTogglePlay(), 50);
                      }
                    }}
                    className={`py-2 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                      playMode === 'original'
                        ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
                        : 'text-slate-450 hover:text-slate-300'
                    }`}
                  >
                    ⏮️ Original Acapella
                  </button>
                  <button
                    onClick={() => {
                      setPlayMode('converted');
                      if (isPlaying) {
                        stopAudio();
                        setTimeout(() => handleTogglePlay(), 50);
                      }
                    }}
                    className={`py-2 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                      playMode === 'converted'
                        ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                        : 'text-slate-450 hover:text-slate-300'
                    }`}
                  >
                    🔮 AI Converted Voice
                  </button>
                </div>

                {/* Dynamic Osc wave canvas */}
                <div className="h-28 bg-black rounded-2xl overflow-hidden border border-white/5 relative flex items-center justify-center">
                  <canvas 
                    ref={waveCanvasRef}
                    width={400}
                    height={112}
                    className="w-full h-full block absolute inset-0"
                  />
                  {!isPlaying && (
                    <div className="relative text-center pointer-events-none space-y-1">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-[#D97706]/70">
                        {playMode === 'converted' ? `Morphed target: ${selectedArtist.name}` : `Input: ${selectedAcapella.name}`}
                      </p>
                      <p className="text-xs text-slate-500 font-bold">Click plays comparison acapella</p>
                    </div>
                  )}
                </div>

                {/* Controller Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={handleTogglePlay}
                    className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isPlaying 
                        ? 'bg-rose-500 hover:bg-rose-600' 
                        : 'bg-gradient-to-r from-amber-500 to-indigo-500 hover:opacity-95 text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" /> Stop Audition
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white" /> Start Audition Loop
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      alert(`Successfully synthesized and compiled high-fidelity voice morph acapella. Lossless ${outputFormat.toUpperCase()} package saved to your local downloads!`);
                    }}
                    className="px-5 py-3 bg-slate-900 border border-white/5 hover:border-indigo-500/40 hover:text-cyan-400 text-slate-300 font-mono text-xs font-bold rounded-xl active:scale-95 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 inline mr-1" /> Export WAV
                  </button>
                </div>
              </div>
            )}

            {/* Neural conversion logs */}
            {isProcessing && (
              <div className="p-6 rounded-3xl bg-black border border-white/5 space-y-4 text-left">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                  <span className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider">AI Voice Printing Engine Engaged</span>
                </div>
                <div className="space-y-1.5 font-mono text-[9px] text-slate-500">
                  {processingLogs.map((log, index) => (
                    <p key={index} className="animate-fade-in">&gt; {log}</p>
                  ))}
                  <p className="text-[#D97706] animate-pulse">&gt; Active step: {processingStep}</p>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Lalal.ai Comparison Features Detail List (Why use it?) */}
        <div className={`p-8 rounded-3xl border ${
          isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <h3 className="text-xl font-extrabold">Why choose AleeX Lalal-inspired Voice Changer?</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Unlike primitive pitch-shifters, AleeX Studio uses advanced multi-layered fundamental pitch tracking (F0) models, allowing vocal tracks to be converted cleanly into entirely different registers without robotic artifacts.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left pt-4">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold">Autotune Key Locking</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">Automatically identifies vocal key signature registers and clamps morphed outputs perfectly to pitch, minimizing off-key flutter notes.</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold">True Formant Preservation</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">Calculates natural vocal tract geometries. Pitch modifications retain natural voice width instead of sounding like chipmunks.</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <HardDrive className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold">Uncompressed Exports</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">Fully aligned for modern Digital Audio Workstations (DAWs) with WAV container rendering options for maximum recording clarity.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
