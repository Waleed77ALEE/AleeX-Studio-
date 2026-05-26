import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Play, Pause, Square, Volume2, VolumeX, Eye, Flame, Trash2, 
  HelpCircle, CheckCircle, RefreshCcw, Download, Sparkles, Sliders, 
  Layers, Lock, Database, Code, ShieldCheck, FileAudio, Video, HelpCircle as HelpIcon, Activity
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { ProcessingFile, StemTrack, AudioFormat } from '../types';
import AleeXProducerConsole from './AleeXProducerConsole';

interface DashboardWorkspaceProps {
  isDarkMode: boolean;
  initialSeparationType?: string;
}

const getStemsForType = (type: string): StemTrack[] => {
  switch (type) {
    case 'vocals_instrumental':
      return [
        { id: 'vocals', name: '🎤 Vocal Stem', color: '#22D3EE', volume: 75, isMuted: false, isSoloed: false, frequency: 440, waveType: 'sine', description: 'Pure vocal track (Lead and Backing layers)' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Full stereo instrumental background mix' }
      ];
    case 'drums':
      return [
        { id: 'drums', name: '🥁 Drums Stem', color: '#F43F5E', volume: 80, isMuted: false, isSoloed: false, frequency: 100, waveType: 'triangle', description: 'Acoustic kicks, snare grids, and overhead high-hat cymbals' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Melodic backing elements sans percussions' }
      ];
    case 'bass':
      return [
        { id: 'bass', name: '🎸 Bass Stem', color: '#10B981', volume: 70, isMuted: false, isSoloed: false, frequency: 55, waveType: 'sawtooth', description: 'Deep electric bass frequencies or analog synthetics' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Mid-to-high frequency instrumental backing bed' }
      ];
    case 'voice_noise':
      return [
        { id: 'vocals', name: '🗣️ Voice Stem', color: '#22D3EE', volume: 80, isMuted: false, isSoloed: false, frequency: 440, waveType: 'sine', description: 'Isolated vocal dialogues or lead interview lines' },
        { id: 'noise', name: '🔊 Noise & Ambience', color: '#64748B', volume: 60, isMuted: false, isSoloed: false, frequency: 180, waveType: 'triangle', description: 'Extracted background sirens, fan hums, or mic static tape floor' }
      ];
    case 'electric_guitar':
      return [
        { id: 'guitar', name: '⚡ Electric Guitar Stem', color: '#F59E0B', volume: 75, isMuted: false, isSoloed: false, frequency: 330, waveType: 'sawtooth', description: 'Extracted overdriven riffs or amplified electric tracks' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Remaining track details, drums, bass, and keys' }
      ];
    case 'acoustic_guitar':
      return [
        { id: 'guitar', name: '🪕 Acoustic Guitar Stem', color: '#D97706', volume: 75, isMuted: false, isSoloed: false, frequency: 330, waveType: 'sine', description: 'Crisp nylon or steel acoustic guitar strums/plucks' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Secondary backing instrumentation mix' }
      ];
    case 'piano':
      return [
        { id: 'piano', name: '🎹 Piano Stem', color: '#3B82F6', volume: 75, isMuted: false, isSoloed: false, frequency: 261, waveType: 'sine', description: 'Clean physical or digital grand keyboard structures' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Rest of musical arrangement' }
      ];
    case 'synthesizer':
      return [
        { id: 'synths', name: '🔮 Synthesizer Stem', color: '#EC4899', volume: 75, isMuted: false, isSoloed: false, frequency: 293, waveType: 'sawtooth', description: 'Isolated stereo pad textures and digital arpeggios' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Acoustic track elements, vocals, and drums' }
      ];
    case 'wind_instruments':
      return [
        { id: 'wind', name: '🎷 Woodwinds & Brass Stem', color: '#10B981', volume: 75, isMuted: false, isSoloed: false, frequency: 349, waveType: 'sine', description: 'Isolated horns, saxophones, flutes, and brass sections' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Supporting dynamic band mix' }
      ];
    case 'strings':
      return [
        { id: 'strings', name: '🎻 Strings Stem', color: '#8B5CF6', volume: 75, isMuted: false, isSoloed: false, frequency: 220, waveType: 'sawtooth', description: 'Isolated violin ensemble or cello harmonic chords' },
        { id: 'instrumental', name: '🎛️ Instrumental Stem', color: '#A855F7', volume: 70, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Full backing beat and vocal stems' }
      ];
    case 'multi_stem_4':
    default:
      return [
        { id: 'vocals', name: '🎤 Vocal Stem', color: '#22D3EE', volume: 75, isMuted: false, isSoloed: false, frequency: 440, waveType: 'sine', description: 'AI isolated voice tracks, backing echoes' },
        { id: 'drums', name: '🥁 Drums Stem', color: '#F43F5E', volume: 80, isMuted: false, isSoloed: false, frequency: 100, waveType: 'triangle', description: 'Isolated punchy kick, transient snare and cymbal lines' },
        { id: 'bass', name: '🎸 Bass Stem', color: '#10B981', volume: 70, isMuted: false, isSoloed: false, frequency: 55, waveType: 'sawtooth', description: 'Deep analogue synthesizer basslines' },
        { id: 'synths', name: '🎹 Melodic Synth Stem', color: '#A855F7', volume: 65, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Polyphonic leads and harmonic stereo ambient pads' }
      ];
    case 'multi_stem_6':
      return [
        { id: 'vocals', name: '🎤 Lead Vocals', color: '#22D3EE', volume: 75, isMuted: false, isSoloed: false, frequency: 440, waveType: 'sine', description: 'Centered direct lead vocal performance' },
        { id: 'voice', name: '🗣️ Backing Vocals', color: '#06B6D4', volume: 70, isMuted: false, isSoloed: false, frequency: 445, waveType: 'sine', description: 'Pan-widened backing harmonies, double layers' },
        { id: 'drums', name: '🥁 Acoustic Drums', color: '#F43F5E', volume: 80, isMuted: false, isSoloed: false, frequency: 100, waveType: 'triangle', description: 'Drum transient lines & snare, cymbals' },
        { id: 'bass', name: '🎸 Bass Channels', color: '#10B981', volume: 70, isMuted: false, isSoloed: false, frequency: 55, waveType: 'sawtooth', description: 'Deep sub frequencies' },
        { id: 'guitar', name: '⚡ Electric Guitars', color: '#F59E0B', volume: 65, isMuted: false, isSoloed: false, frequency: 330, waveType: 'sawtooth', description: 'Extracted rhythm/lead amplified electric chops' },
        { id: 'synths', name: '🎹 Ambient Synths', color: '#A855F7', volume: 60, isMuted: false, isSoloed: false, frequency: 220, waveType: 'triangle', description: 'Keyboard pads, leads, and brass effects' }
      ];
  }
};

export default function DashboardWorkspace({ isDarkMode, initialSeparationType }: DashboardWorkspaceProps) {
  // Configured states
  const [separationType, setSeparationType] = useState<string>(
    initialSeparationType || 'multi_stem_4'
  );
  const [outputFormat, setOutputFormat] = useState<AudioFormat>('wav');
  const [bitrate, setBitrate] = useState<'standard' | 'high' | 'lossless'>('lossless');
  const [precisionEnhancement, setPrecisionEnhancement] = useState(true);
  const [phaseDebleed, setPhaseDebleed] = useState(true);

  // File variables
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Separation steps
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingLogs, setProcessingLogs] = useState<string[]>([]);
  const [currentStepText, setCurrentStepText] = useState('');
  const [isDone, setIsDone] = useState(false);

  // Audio Engine variables
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStepIndicator, setActiveStepIndicator] = useState(-1);
  const [stems, setStems] = useState<StemTrack[]>(getStemsForType(initialSeparationType || 'multi_stem_4'));

  // Wave canvas rendering references Map
  const canvasRefs = useRef<{ [key: string]: HTMLCanvasElement | null }>({});

  // Sync stems setup whenever separationType changes
  useEffect(() => {
    const updatedStems = getStemsForType(separationType);
    setStems(updatedStems);
    
    // Register the physical stems in the Audio Engine
    const stemIds = updatedStems.map(s => s.id);
    audioEngine.registerStems(stemIds);
  }, [separationType]);

  // API Developer Space state
  const [apiKey, setApiKey] = useState('');
  const [apiLogs, setApiLogs] = useState<string[]>([]);

  // Simulation constants
  const logsPool = [
    'Initializing AleeX Engine V4.0 cloud node instance...',
    'Demultiplexing stereophonic panning profiles...',
    'Performing Fast Fourier Transform (FFT) filters...',
    'Decoupling multi-channel vocal frequency overlays...',
    'Isolating transient percussion and snare subbands...',
    'Re-synthesizing harmonic guitar & synthesized chords...',
    'Applying phase alignments (de-bleeding filters)...',
    'Perfecting 32-bit lossless WAV audio headers...',
    'Synchronizing physical browser mixer variables... DONE!'
  ];

  // Drag and drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: file.type.includes('video') ? 'video' : 'audio'
      });
      // Reset separation
      setIsDone(false);
      audioEngine.stop();
      setIsPlaying(false);
    }
  };

  const selectManualFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: file.type.includes('video') ? 'video' : 'audio'
      });
      // Reset separation
      setIsDone(false);
      audioEngine.stop();
      setIsPlaying(false);
    }
  };

  // Preset demo loader helper
  const loadDemoTrack = () => {
    setSelectedFile({
      name: 'AleeX_Cosmic_Synthwave_Demo.wav',
      size: '24.18 MB',
      type: 'audio'
    });
    setIsDone(false);
    audioEngine.stop();
    setIsPlaying(false);
  };

  // Run the separation pipeline
  const runSeparationProcess = () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessingLogs([]);
    setIsDone(false);

    // Progression timer simulations
    let progress = 0;
    let logIndex = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Add final steps
        setProcessingLogs(prev => [...prev, logsPool[logsPool.length - 1]]);
        setTimeout(() => {
          setIsProcessing(false);
          setIsDone(true);
          // Auto initialization of audio volumes
          stems.forEach(stem => {
            audioEngine.setStemVolume(stem.id, stem.volume);
            audioEngine.setStemMute(stem.id, stem.isMuted);
            audioEngine.setStemSolo(stem.id, stem.isSoloed);
          });
        }, 1000);
      }

      setProcessingProgress(progress);

      // Distribute logs sequentially based on percentage increments
      const nextLogSegment = Math.floor((logsPool.length - 1) * (progress / 100));
      if (nextLogSegment > logIndex && logIndex < logsPool.length - 1) {
        setProcessingLogs(prev => [...prev, logsPool[logIndex]]);
        setCurrentStepText(logsPool[logIndex]);
        logIndex++;
      }
    }, 280);
  };

  // Trigger synth loops & step counts
  const togglePlayPlayback = async () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      await audioEngine.start();
      setIsPlaying(true);
    }
  };

  // Handle stem volume changes
  const handleStemVolumeChange = (stemId: string, value: number) => {
    setStems(prev => prev.map(s => {
      if (s.id === stemId) {
        audioEngine.setStemVolume(stemId, value);
        return { ...s, volume: value };
      }
      return s;
    }));
  };

  // Handle stem mute toggle
  const handleStemMuteToggle = (stemId: string) => {
    setStems(prev => {
      const updated = prev.map(s => {
        if (s.id === stemId) {
          const newMute = !s.isMuted;
          audioEngine.setStemMute(stemId, newMute);
          return { ...s, isMuted: newMute };
        }
        return s;
      });
      return updated;
    });
  };

  // Handle stem solo toggle
  const handleStemSoloToggle = (stemId: string) => {
    setStems(prev => {
      const current = prev.find(s => s.id === stemId);
      if (!current) return prev;

      const targetSolo = !current.isSoloed;

      const updated = prev.map(s => {
        const isSelf = s.id === stemId;
        const stateSolo = isSelf ? targetSolo : false; // Mutually exclusive or cooperative solo
        audioEngine.setStemSolo(s.id, stateSolo);
        return { ...s, isSoloed: stateSolo };
      });

      return updated;
    });
  };

  // Sequencer beat monitoring callback hook setup
  useEffect(() => {
    audioEngine.setCallback((step: number) => {
      setActiveStepIndicator(step);
    });

    return () => {
      audioEngine.stop();
    };
  }, []);

  // Frame Loop for Waveform drawing on HTML Canvas elements
  useEffect(() => {
    if (!isDone) return;

    let animFrameId: number;

    const drawWaves = () => {
      stems.forEach((stem) => {
        const stId = stem.id;
        const canvas = canvasRefs.current[stId];
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Fetch analyser node
        const analyser = audioEngine.getAnalyser(stId);
        
        // Find configuration colors
        const drawColor = stem.color;
        const isMuted = stem.isMuted;
        
        // Handle solo constraints visual decay
        const anySolo = stems.some(s => s.isSoloed);
        const isActiveInMix = !isMuted && (!anySolo || stem.isSoloed);

        if (analyser && isPlaying && isActiveInMix) {
          const bufferLength = analyser.frequencyBinCount;
          const dataArray = new Uint8Array(bufferLength);
          analyser.getByteFrequencyData(dataArray);

          // Render spectrum bar pattern
          const barWidth = (width / bufferLength) * 2.2;
          let barHeight;
          let x = 0;

          // Paint waveform representation
          ctx.fillStyle = drawColor + '1D'; // soft background tint
          ctx.fillRect(0, 0, width, height);

          // Central spectrum line
          ctx.beginPath();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = drawColor;
          ctx.lineCap = 'round';

          let hasStarted = false;
          for (let i = 0; i < bufferLength; i++) {
            barHeight = (dataArray[i] / 255) * height;
            const y = height / 2 + (i % 2 === 0 ? -barHeight / 1.8 : barHeight / 1.8);

            if (!hasStarted) {
              ctx.moveTo(x, y);
              hasStarted = true;
            } else {
              ctx.lineTo(x, y);
            }

            x += barWidth + 1.5;
          }
          ctx.stroke();

        } else {
          // Idle ambient sine wave
          ctx.beginPath();
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = '#475569';
          ctx.lineCap = 'round';

          const drift = Date.now() * 0.003;
          for (let x = 0; x < width; x += 3) {
            const y = height / 2 + Math.sin(x * 0.04 + drift) * (isPlaying ? 8 : 4);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      });

      animFrameId = requestAnimationFrame(drawWaves);
    };

    // Trigger frame cycle
    drawWaves();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [isDone, isPlaying, stems]);

  // Generate a mock developer API trial token
  const generateTrialToken = () => {
    const rawVal = 'ax_sk_live_' + Math.random().toString(36).substr(2, 24);
    setApiKey(rawVal);
    setApiLogs([
      '[SYS]: Secure API workspace deployed successfully.',
      '[SYS]: Set endpoint route -> https://api.aleex.studio/v4/split',
      `[SYS]: Key initialized. Free credit allowance: 100 requests. Reset date: ${new Date(Date.now() + 30 * 24 * 3600 * 1000).toLocaleDateString()}`
    ]);
  };

  return (
    <main className={`py-12 transition-colors duration-300 min-h-screen ${
      isDarkMode ? 'bg-[#0A0A0C]' : 'bg-[#F8FAFC]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title workspace headers */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800/20">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              <Sliders className="w-7 h-7 text-cyan-400 rotate-95" /> 
              AleeX Active Separation Workspace
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Select configurations, process multi-band files, and mix stems with GPU-accelerated fidelity levels.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-450 border border-emerald-500/15">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> GPU Cluster: ACTIVE
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/15">
              Trial Balance: 10m Remaining
            </span>
          </div>
        </div>

        {/* Workspace Layout Columns Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Config and uploads (8 Columns wide) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Upload Area */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`p-8 sm:p-12 rounded-3xl border text-center transition-all duration-300 relative overflow-hidden ${
                dragActive 
                  ? 'border-cyan-500 bg-cyan-500/5 shadow-lg scale-[1.01]' 
                  : isDarkMode 
                    ? 'bg-[#111114] border-white/5 hover:border-white/10 hover:bg-[#111114]/90' 
                    : 'bg-white border-slate-205 shadow-sm hover:border-indigo-400 hover:bg-indigo-50/5'
              }`}
            >
              <input 
                ref={fileInputRef}
                type="file" 
                accept="audio/*,video/*" 
                onChange={selectManualFile}
                className="hidden" 
              />

              <div className="max-w-md mx-auto space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 flex items-center justify-center mx-auto shadow-lg relative group">
                  <Upload className="w-7 h-7 text-white" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className={`font-extrabold text-base sm:text-md ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Drag & Drop any Audio or Video file here
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-sm mx-auto">
                    Supports MP3, WAV, FLAC, AIFF, AIFF-C, MP4, MKV, AVI, and MOV files up to 500MB under priority cloud nodes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Browse Local Files
                  </button>
                  <span className="text-xs text-slate-500 font-bold font-mono">OR</span>
                  <button
                    onClick={loadDemoTrack}
                    className="px-5 py-2.5 bg-[#10B981]/15 text-[#10B981] hover:bg-[#10B981]/25 border border-[#10B981]/20 font-bold text-xs rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    ⚡ Load Demo Stereo Preset
                  </button>
                </div>
              </div>

              {/* Selected File presentation details */}
              {selectedFile && (
                <div className={`mt-8 p-4.5 rounded-2xl border text-left flex items-center justify-between gap-4 animate-fade-in ${
                  isDarkMode ? 'bg-[#141418] border-white/5' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-indigo-500 rounded-lg text-white">
                      {selectedFile.type === 'video' ? <Video className="w-5 h-5" /> : <FileAudio className="w-5 h-5" />}
                    </div>
                    <div className="overflow-hidden">
                      <p className={`font-bold text-xs truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {selectedFile.name}
                      </p>
                      <p className="text-slate-400 text-[10px] font-mono mt-0.5">
                        File Dimensions: {selectedFile.size} • Format Standard Ingestion
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedFile(null)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        isDarkMode ? 'border-slate-850 hover:bg-slate-800 text-rose-450' : 'border-slate-250 hover:bg-slate-100 text-rose-500'
                      }`}
                      title="Clear Upload"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {!isProcessing && !isDone && (
                      <button
                        onClick={runSeparationProcess}
                        className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer hover:opacity-95 active:scale-95 transition-all text-center"
                      >
                        Start Isolation Process
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Separation steps / progress bar */}
            {isProcessing && (
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl space-y-4 animate-pulse ${
                isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200/90'
              }`}>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-cyan-400 flex items-center gap-1.5 uppercase font-mono">
                    <RefreshCcw className="w-4 h-4 animate-spin" /> Splitting Spectral Layers...
                  </span>
                  <span className="font-bold text-slate-400">{processingProgress}%</span>
                </div>

                {/* Progress bar container */}
                <div className="h-2 w-full rounded-full bg-slate-705 overflow-hidden">
                  <div 
                    style={{ width: `${processingProgress}%` }}
                    className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 rounded-full transition-all duration-300"
                  />
                </div>

                {/* Status logs */}
                <div className="p-4 rounded-xl bg-black border border-white/5 font-mono text-[10px] text-zinc-400 space-y-1 max-h-40 overflow-y-auto">
                  <p className="text-zinc-650 tracking-wider font-bold mb-1">// SYSTEM CODES GPU DISPATCH LOGS</p>
                  {processingLogs.map((log, index) => (
                    <p key={index} className="flex items-center gap-1.5">
                      <span className="text-cyan-500">&gt;</span> {log}
                    </p>
                  ))}
                  <p className="text-cyan-400 flex items-center gap-1">
                    <span className="animate-ping flex h-1.5 w-1.5 rounded-full bg-emerald-500" /> Current phase: {currentStepText}...
                  </p>
                </div>
              </div>
            )}

            {/* Multi-channel Mixer Dashboard Panel (Triggers once file parsed successfully) */}
            {isDone && (
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl space-y-6 ${
                isDarkMode ? 'bg-[#111114] border-white/5 shadow-2xl' : 'bg-white border-slate-200'
              }`}>
                {/* Header mixer controls */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800/10">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0">
                      <Layers className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className={`font-black text-md leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        AleeX Multi-Channel Level Mixer
                      </h3>
                      <p className="text-slate-400 text-[10px] uppercase font-mono mt-0.5">
                        Separation Format: High Resolution WAV (Stereo Separation Layer)
                      </p>
                    </div>
                  </div>

                  {/* Play Pause Transport section */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlayPlayback}
                      className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all transform active:scale-95 cursor-pointer ${
                        isPlaying 
                          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' 
                          : 'bg-emerald-600 hover:bg-emerald-550 text-white shadow-md'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-4 h-4 fill-amber-400" /> PAUSE MIX
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-white animate-pulse" /> PLAY STEMS
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => { audioEngine.stop(); setIsPlaying(false); }}
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isDarkMode ? 'border-slate-850 hover:bg-slate-800 text-slate-400' : 'border-slate-250 hover:bg-slate-100 text-slate-500'
                      }`}
                      title="Reset playback slider clock"
                    >
                      <Square className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>

                {/* Grid listing the individual stem rows */}
                <div className="space-y-4">
                  {stems.map((stem) => {
                    return (
                      <div 
                        key={stem.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          stem.isMuted 
                            ? 'opacity-50' 
                            : stem.isSoloed 
                              ? (isDarkMode ? 'bg-indigo-950/20 border-cyan-500/40 shadow-md shadow-cyan-950/5' : 'bg-indigo-50/20 border-indigo-500/40') 
                              : isDarkMode 
                                ? 'bg-[#141418] border-white/5' 
                                : 'bg-[#F8FAFC] border-slate-205'
                        }`}
                      >
                        <div className="grid md:grid-cols-12 gap-4 items-center">
                          
                          {/* Stem Details */}
                          <div className="md:col-span-3 space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span 
                                style={{ backgroundColor: stem.color }}
                                className="w-2.5 h-2.5 rounded-full" 
                              />
                              <h4 className={`font-extrabold text-xs uppercase leading-none ${isDarkMode ? 'text-slate-150' : 'text-slate-950'}`}>
                                {stem.name}
                              </h4>
                              {stem.isSoloed && (
                                <span className="text-[8px] font-bold font-mono text-cyan-400 bg-cyan-500/10 px-1 py-0.5 rounded border border-cyan-500/15 uppercase">SOLO</span>
                              )}
                            </div>
                            <p className="text-slate-400 text-[10px] leading-tight">
                              {stem.description}
                            </p>
                          </div>

                          {/* Canvas Spectrogram area */}
                          <div className="md:col-span-4 h-12 bg-black rounded-lg overflow-hidden border border-white/5 relative">
                            <canvas 
                              ref={(el) => { canvasRefs.current[stem.id] = el; }}
                              width={240}
                              height={48}
                              className="w-full h-full block"
                            />
                            {/* Ambience layer indicator */}
                            <span className="absolute bottom-1 right-1 font-mono text-[8px] text-zinc-650 uppercase">Spectrogram Analyser</span>
                          </div>

                          {/* Volume layout */}
                          <div className="md:col-span-3 flex items-center gap-2">
                            <button
                              onClick={() => handleStemMuteToggle(stem.id)}
                              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                                stem.isMuted 
                                  ? 'bg-rose-500/10 text-rose-450 border border-rose-500/20' 
                                  : isDarkMode ? 'bg-slate-800 text-slate-350 hover:bg-slate-750' : 'bg-white hover:bg-slate-50 shadow-xs'
                              }`}
                              title={stem.isMuted ? 'Unmute back into stereo' : 'Mute track elements'}
                            >
                              {stem.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                            </button>

                            {/* Slider */}
                            <div className="w-full space-y-0.5">
                              <div className="flex justify-between text-[8px] uppercase text-slate-500 font-extrabold font-mono">
                                <span>Volume</span>
                                <span>{stem.isMuted ? 'Muted' : `${stem.volume}%`}</span>
                              </div>
                              <input 
                                type="range"
                                min="0"
                                max="100"
                                disabled={stem.isMuted}
                                value={stem.volume}
                                onChange={(e) => handleStemVolumeChange(stem.id, Number(e.target.value))}
                                className="w-full h-1 bg-slate-705 rounded-full appearance-none outline-hidden cursor-pointer accent-cyan-400"
                              />
                            </div>
                          </div>

                          {/* Solo / Export */}
                          <div className="md:col-span-2 flex items-center justify-end gap-2 text-right">
                            <button
                              onClick={() => handleStemSoloToggle(stem.id)}
                              className={`px-3 py-1.5 text-[10px] font-extrabold rounded-lg font-mono tracking-wider border cursor-pointer ${
                                stem.isSoloed
                                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'
                                  : isDarkMode ? 'border-white/5 text-slate-400 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-100 shadow-xs'
                              }`}
                            >
                              SOLO
                            </button>
                            <button
                              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                                isDarkMode ? 'border-white/5 bg-[#141418] text-cyan-400 hover:bg-white/5 hover:scale-105' : 'border-slate-200 bg-white hover:bg-slate-50 shadow-xs'
                              }`}
                              title="Download isolated lossless stem (32b WAV)"
                              onClick={() => {
                                alert(`Initializing Lossless WAV Export for ${stem.name}. Download queue complete!`);
                              }}
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sub Action Mixer Footer */}
                <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row justify-between items-center gap-4 ${
                  isDarkMode ? 'bg-[#141418] border-white/5' : 'bg-slate-50 border-slate-205'
                }`}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-405 animate-bounce" />
                    <span className="text-xs text-slate-400">Processed utilizing AleeX Model Matrix v4 in 12.18s.</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => alert('Compiling bulk stems package into high fidelity ZIP... Package complete!')}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-mono text-[10px] font-bold rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      DOWNLOAD ALL STEMS (.ZIP)
                    </button>
                    <button
                      onClick={() => {
                        setIsDone(false);
                        setSelectedFile(null);
                        audioEngine.stop();
                        setIsPlaying(false);
                      }}
                      className={`px-4 py-2 text-[10px] font-mono font-bold border rounded-xl transition-colors cursor-pointer ${
                        isDarkMode ? 'border-white/10 text-slate-400 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-100 shadow-xs'
                      }`}
                    >
                      SPLIT ANOTHER FILE
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* Model Configuration Area (Triggers when NO process is active) */}
            {!isProcessing && !isDone && (
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-xs space-y-6 ${
                isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-indigo-400" />
                  <h3 className={`font-black text-sm uppercase ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                    AI Engine Parameter Alignment
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {/* Separation selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Separation Layer Preset</label>
                    <select
                      value={separationType}
                      onChange={(e: any) => setSeparationType(e.target.value)}
                      className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden border font-sans ${
                        isDarkMode ? 'bg-[#141418] border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="vocals_instrumental">🎤 Vocal & Instrumental Remover</option>
                      <option value="drums">🥁 Drums & Percussion Extractor</option>
                      <option value="bass">🎸 Bass Line Isolation</option>
                      <option value="voice_noise">🗣️ Voice & Noise Cleaner</option>
                      <option value="electric_guitar">⚡ Electric Guitar Extractor</option>
                      <option value="acoustic_guitar">🪕 Acoustic Guitar Extractor</option>
                      <option value="piano">🎹 Grand Piano Isolation</option>
                      <option value="synthesizer">🔮 Synthesizer & Arp Separator</option>
                      <option value="wind_instruments">🎷 Woodwinds & Brass Extractor</option>
                      <option value="strings">🎻 String Orchestral Separation</option>
                      <option value="multi_stem_4">⚡ Standard Multi-Stem (4 Stems)</option>
                      <option value="multi_stem_6">🔮 Advanced Extended (6 Stems Pro)</option>
                    </select>
                  </div>

                  {/* Output selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Lossless Output Format</label>
                    <div className="flex gap-1.5">
                      {['wav', 'flac', 'mp3'].map((fmt) => {
                        const isSel = outputFormat === fmt;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setOutputFormat(fmt as AudioFormat)}
                            className={`w-full py-2 border rounded-xl text-xs font-mono font-bold cursor-pointer transition-all ${
                              isSel 
                                ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white border-transparent shadow' 
                                : isDarkMode ? 'border-slate-800 bg-slate-900 text-slate-400' : 'border-slate-205 bg-slate-50 text-slate-700'
                            }`}
                          >
                            {fmt.toUpperCase()}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Precision quality selectors */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Computation Bitrate</label>
                    <select
                      value={bitrate}
                      onChange={(e: any) => setBitrate(e.target.value)}
                      className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden border font-sans ${
                        isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="standard">Standard Compressed (128kbps)</option>
                      <option value="high">High Definition HQ (320kbps MP3)</option>
                      <option value="lossless">Pure Studio Lossless (WAV/FLAC @ Float)</option>
                    </select>
                  </div>
                </div>

                {/* Additional checkboxes toggles */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/10">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={precisionEnhancement}
                      onChange={(e) => setPrecisionEnhancement(e.target.checked)}
                      className="mt-0.5 accent-cyan-400"
                    />
                    <div>
                      <span className={`text-xs font-bold block ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>High Precision De-Bleed Mode</span>
                      <span className="text-[10px] text-slate-400 leading-tight block mt-0.5">Applies cross-stem filtering matrices to remove high-end hi-hat leaks from vocal lines.</span>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={phaseDebleed}
                      onChange={(e) => setPhaseDebleed(e.target.checked)}
                      className="mt-0.5 accent-cyan-400"
                    />
                    <div>
                      <span className={`text-xs font-bold block ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>Adaptive De-Reverb Phase recovery</span>
                      <span className="text-[10px] text-slate-400 leading-tight block mt-0.5">Adjusts spatial reflection components to center mono vocals and retain original recording tone.</span>
                    </div>
                  </label>
                </div>
              </div>
            )}

            {/* Developer Core Center inside active Workspace */}
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-xs space-y-6 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-fuchsia-400" />
                  <h3 className={`font-black text-sm uppercase ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                    Developer API Integration Center
                  </h3>
                </div>
                <span className="text-[10px] font-mono select-all bg-fuchsia-500/10 text-fuchsia-400 px-2 py-0.5 rounded border border-fuchsia-500/20 font-bold uppercase">
                  AleeX SDK v4.0
                </span>
              </div>

              <div className="space-y-4">
                <p className="text-slate-400 text-xs leading-relaxed max-w-2xl">
                  Automate and scale audio isolation across your platforms. Grab a developer sandbox credential below to access secure spectral separation APIs containing HTDemix model decoders directly.
                </p>

                {apiKey ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1">
                      <input 
                        type="text" 
                        readOnly 
                        value={apiKey} 
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl focus:outline-hidden border text-emerald-450 select-all border-emerald-500/30 ${
                          isDarkMode ? 'bg-slate-950' : 'bg-slate-50'
                        }`}
                      />
                      <button
                        onClick={() => alert('API keycopied to clipboard!')}
                        className="px-4 py-2 bg-slate-800 text-slate-200 text-xs font-bold rounded-xl cursor-pointer hover:bg-slate-750"
                      >
                        Copy
                      </button>
                    </div>

                    {/* Console logger response */}
                    <div className="p-4 rounded-xl bg-black border border-white/5 font-mono text-[10px] text-zinc-400 space-y-1">
                      {apiLogs.map((log, idx) => (
                        <p key={idx} className="flex items-start gap-1">
                          <span className="text-fuchsia-500 shrink-0">#</span>
                          <span>{log}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={generateTrialToken}
                    className="px-5 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-550 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Generate Developer Sandbox Access Token
                  </button>
                )}
              </div>
            </div>

          </div>

          {/* Column 2: Dashboard Sidebar widgets (4 Columns wide) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Account Profile and sub management */}
            <div className={`p-6 rounded-3xl border shadow-xs space-y-5 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500  to-indigo-505 flex items-center justify-center font-black text-white text-base">
                  AX
                </div>
                <div>
                  <h3 className={`font-extrabold text-sm ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                    AleeX Studio Account
                  </h3>
                  <p className="text-slate-400 text-xs">waleedkhanafridi7@gmail.com</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-400">System Status:</span>
                  <span className="font-extrabold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/15 uppercase text-[9px] tracking-wider">GPU Cluster Active</span>
                </div>

                {/* Meter details */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                    <span>Performance Node Allocation</span>
                    <span>100% capacity available</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 border-t border-slate-800/15 pt-2.5 leading-relaxed">
                  AleeX Studio runs on high-fidelity, lossless cloud GPUs. All processing is private and fully secure.
                </div>
              </div>
            </div>

            {/* AleeX Studio AI Producer Desk */}
            <AleeXProducerConsole isDarkMode={isDarkMode} />

            {/* Dynamic recent process history queue list */}
            <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
              isDarkMode ? 'bg-[#111114] border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/10">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  Stems Download Manager
                </h4>
                <Database className="w-4 h-4 text-slate-500" />
              </div>

              {/* History elements list */}
              <div className="space-y-3">
                <div className={`p-3 rounded-xl border text-xs flex justify-between items-center gap-2 ${
                  isDarkMode ? 'bg-[#141418] border-white/5' : 'bg-slate-50 border-slate-205'
                }`}>
                  <div>
                    <p className={`font-bold truncate max-w-[140px] ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                      Vintage_Acoustic_Loop.wav
                    </p>
                    <p className="text-slate-400 text-[9px] font-mono mt-0.5">
                      WAV • 4 Stems split
                    </p>
                  </div>
                  <button 
                    onClick={() => alert('Downloading original compressed stems package ZIP')}
                    className="p-2 bg-gradient-to-tr from-cyan-500 to-indigo-550 rounded-lg text-white hover:opacity-90 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className={`p-3 rounded-xl border text-xs flex justify-between items-center gap-2 ${
                  isDarkMode ? 'bg-[#141418] border-white/5' : 'bg-slate-50 border-slate-205'
                }`}>
                  <div>
                    <p className={`font-bold truncate max-w-[140px] ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                      Interview_Room_Raw_Echo.mp4
                    </p>
                    <p className="text-slate-400 text-[9px] font-mono mt-0.5">
                      MP4 • Noise Clean & Dialog Extraction
                    </p>
                  </div>
                  <button 
                    onClick={() => alert('Downloading cleared dialogue MP3')}
                    className="p-2 bg-gradient-to-tr from-cyan-500 to-indigo-500 rounded-lg text-white hover:opacity-90 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-center pt-2">
                <p className="text-slate-400 text-[10px] leading-relaxed">
                  Calculated using local session identifiers. Separation caches are cleared permanently every 24 hours to secure content privacy.
                </p>
              </div>
            </div>

            {/* Platform Help desk box */}
            <div className={`p-6 rounded-3xl border border-dashed text-center space-y-4 ${
              isDarkMode ? 'bg-[#111114]/30 border-white/5' : 'bg-indigo-50/15 border-indigo-200/50'
            }`}>
              <div className="flex justify-center">
                <Activity className="w-6 h-6 text-indigo-400" />
              </div>
              <h4 className="font-bold text-xs uppercase text-slate-400">Need Custom Isolation Tuning?</h4>
              <p className="text-slate-400 text-[10px] leading-relaxed max-w-xs mx-auto">
                Our audio scientists can build tailored multi-stem training masks for your commercial pipeline needs. Drop us a ticket directly from the footer center.
              </p>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
