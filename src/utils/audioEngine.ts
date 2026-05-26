// AleeX Studio Audio Synthesis Engine using the Web Audio API
// Generates a responsive synthwave loop to demonstrate stem separation.

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: any = null;

  // Track nodes
  private masterGain: GainNode | null = null;
  private channels: { [key: string]: { gainNode: GainNode; analyserNode: AnalyserNode } } = {};
  
  // Sequencer state
  private tempo = 120;
  private currentStep = 0;
  private nextNoteTime = 0.0;
  private scheduleAheadTime = 0.1; // seconds
  private lastScheduledStep = -1;

  // Stems customization
  private stemVolumes: { [key: string]: number } = {
    vocals: 75,
    drums: 80,
    bass: 70,
    synths: 65,
  };

  private stemMutes: { [key: string]: boolean } = {
    vocals: false,
    drums: false,
    bass: false,
    synths: false,
  };

  private stemSolos: { [key: string]: boolean } = {
    vocals: false,
    drums: false,
    bass: false,
    synths: false,
  };

  // Callback to inform UI of step transitions
  private onStepCallback: ((step: number) => void) | null = null;

  constructor() {
    // Lazy loaded in user gesture
  }

  public init() {
    if (this.ctx) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("Web Audio API is not supported in this browser");
      return;
    }
    
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // Build default channels for standard playback
    this.registerStems(['vocals', 'drums', 'bass', 'synths']);
  }

  public registerStems(stemIds: string[]) {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      } else {
        return;
      }
    }

    if (!this.ctx || !this.masterGain) return;

    // Disconnect old channels safely
    Object.keys(this.channels).forEach(stemId => {
      try {
        this.channels[stemId].gainNode.disconnect();
        this.channels[stemId].analyserNode.disconnect();
      } catch (err) {}
    });

    this.channels = {};

    stemIds.forEach(stemId => {
      if (!this.ctx || !this.masterGain) return;
      const gainNode = this.ctx.createGain();
      const analyserNode = this.ctx.createAnalyser();
      analyserNode.fftSize = 128; // high-speed visual frame rate

      // Ensure status metrics exist
      if (this.stemVolumes[stemId] === undefined) this.stemVolumes[stemId] = 75;
      if (this.stemMutes[stemId] === undefined) this.stemMutes[stemId] = false;
      if (this.stemSolos[stemId] === undefined) this.stemSolos[stemId] = false;

      const vol = this.calculateRealGain(stemId);
      gainNode.gain.setValueAtTime(vol, this.ctx.currentTime);

      gainNode.connect(analyserNode);
      analyserNode.connect(this.masterGain);

      this.channels[stemId] = { gainNode, analyserNode };
    });
  }

  private calculateRealGain(stemId: string): number {
    if (this.stemMutes[stemId]) return 0;
    
    // Check if any track has Solo active
    const hasAnySolo = Object.values(this.stemSolos).some(v => v);
    if (hasAnySolo && !this.stemSolos[stemId]) {
      return 0;
    }

    return (this.stemVolumes[stemId] / 100) * 0.45; // limit peak loads
  }

  public setCallback(callback: (step: number) => void) {
    this.onStepCallback = callback;
  }

  public async start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    
    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    this.scheduler = this.scheduler.bind(this);
    this.intervalId = setInterval(this.scheduler, 25);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.currentStep = 0;
  }

  public isEnginePlaying(): boolean {
    return this.isPlaying;
  }

  public setStemVolume(stemId: string, volume: number) {
    this.stemVolumes[stemId] = volume;
    this.updateGain(stemId);
  }

  public setStemMute(stemId: string, isMuted: boolean) {
    this.stemMutes[stemId] = isMuted;
    this.updateAllGains();
  }

  public setStemSolo(stemId: string, isSoloed: boolean) {
    this.stemSolos[stemId] = isSoloed;
    this.updateAllGains();
  }

  private updateGain(stemId: string) {
    if (!this.ctx || !this.channels[stemId]) return;
    const targetGain = this.calculateRealGain(stemId);
    this.channels[stemId].gainNode.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.02);
  }

  private updateAllGains() {
    Object.keys(this.channels).forEach(stemId => {
      this.updateGain(stemId);
    });
  }

  public getAnalyser(stemId: string): AnalyserNode | null {
    return this.channels[stemId]?.analyserNode || null;
  }

  // --- SOUND SYNTHESIS PATTERNS ---

  private scheduler() {
    if (!this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.scheduleNote(this.currentStep, this.nextNoteTime);
      this.advanceStep();
    }
  }

  private advanceStep() {
    if (!this.ctx) return;
    const secondsPerBeat = 60.0 / this.tempo;
    const stepDuration = secondsPerBeat / 4; // 16th notes
    this.nextNoteTime += stepDuration;
    this.currentStep = (this.currentStep + 1) % 16;
  }

  private scheduleNote(step: number, time: number) {
    if (step !== this.lastScheduledStep) {
      if (this.onStepCallback) {
        // Trigger visual UI indicators synced with step
        setTimeout(() => this.onStepCallback?.(step), (time - this.ctx!.currentTime) * 1000);
      }
      this.lastScheduledStep = step;
    }

    // Schedule depending on which physical channels are registered
    if (this.channels['drums']) {
      this.synthesizeDrum(step, time);
    }
    if (this.channels['bass']) {
      this.synthesizeBass(step, time);
    }
    if (this.channels['synths']) {
      this.synthesizeSynths(step, time);
    }
    if (this.channels['vocals'] || this.channels['voice']) {
      this.synthesizeVocalMelody(step, time);
    }
    if (this.channels['piano']) {
      this.synthesizePiano(step, time);
    }
    if (this.channels['guitar'] || this.channels['acoustic']) {
      this.synthesizeGuitar(step, time);
    }
    if (this.channels['strings']) {
      this.synthesizeStrings(step, time);
    }
    if (this.channels['wind']) {
      this.synthesizeWind(step, time);
    }
    if (this.channels['noise'] || this.channels['ambient']) {
      this.synthesizeAtmosphere(step, time);
    }
    if (this.channels['instrumental']) {
      this.synthesizeInstrumentalBacking(step, time);
    }
  }

  private synthesizeDrum(step: number, time: number) {
    const channel = this.channels['drums'];
    if (!channel || !this.ctx) return;
    
    // If mute or solo restricts drum channel volume, skip heavy node scheduling
    if (this.calculateRealGain('drums') === 0) return;

    // KICK on 0, 4, 8, 12 out of 16 steps
    if (step === 0 || step === 4 || step === 8 || step === 12) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(channel.gainNode);

      osc.frequency.setValueAtTime(150, time);
      osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.15);

      gain.gain.setValueAtTime(0.8, time);
      gain.gain.linearRampToValueAtTime(0.01, time + 0.15);

      osc.start(time);
      osc.stop(time + 0.16);
    }

    // SNARE on 4 and 12 steps, and occasionally on 14
    if (step === 4 || step === 12) {
      // Noise component
      const bufferSize = this.ctx.sampleRate * 0.15; // 150ms buffer
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      // Filter noise
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1000;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.4, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.14);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(channel.gainNode);

      noise.start(time);
      noise.stop(time + 0.15);
    }

    // CLAP / HI-HAT on offbeats
    if (step % 2 === 1) {
      const pOsc = this.ctx.createOscillator();
      const pGain = this.ctx.createGain();
      pOsc.type = 'triangle';
      pOsc.frequency.setValueAtTime(8000, time);

      pGain.gain.setValueAtTime(0.12, time);
      pGain.gain.exponentialRampToValueAtTime(0.005, time + 0.05);

      pOsc.connect(pGain);
      pGain.connect(channel.gainNode);

      pOsc.start(time);
      pOsc.stop(time + 0.06);
    }
  }

  private synthesizeBass(step: number, time: number) {
    const channel = this.channels['bass'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('bass') === 0) return;

    // Steady rhythmic pulses on 8th notes
    if (step % 2 === 0) {
      // Bass line progression based on active bar sequence (Chords: Am, F, C, G)
      const bar = Math.floor(step / 4);
      let note = 55.0; // A1
      if (bar === 1) note = 43.65; // F1
      else if (bar === 2) note = 65.41; // C2
      else if (bar === 3) note = 49.00; // G1

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(note, time);

      // Low pass filter to make bass warm and heavy
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, time);

      gain.gain.setValueAtTime(0.65, time);
      gain.gain.linearRampToValueAtTime(0.01, time + 0.22);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(channel.gainNode);

      osc.start(time);
      osc.stop(time + 0.23);
    }
  }

  private synthesizeSynths(step: number, time: number) {
    const channel = this.channels['synths'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('synths') === 0) return;

    // Play Synth Leads/Chords chord pads on step 0 and 8
    if (step === 0 || step === 8) {
      const chordSeq = [
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [196.00, 246.94, 293.66, 392.00], // G7
      ];
      
      const chordProgress = chordSeq[Math.floor((this.currentStep + step) / 4) % 4] || chordSeq[0];

      chordProgress.forEach((freq) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);

        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.8);

        osc.connect(gain);
        gain.connect(channel.gainNode);

        osc.start(time);
        osc.stop(time + 0.85);
      });
    }
  }

  private synthesizeVocalMelody(step: number, time: number) {
    // Matches vocals or voice channel
    const channel = this.channels['vocals'] || this.channels['voice'];
    const channelId = this.channels['vocals'] ? 'vocals' : 'voice';
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain(channelId) === 0) return;

    const vocalStepPattern = [0, 2, 3, 6, 8, 10, 11, 14];
    if (vocalStepPattern.includes(step) && Math.random() > 0.3) {
      const notes = [440, 493.88, 523.25, 587.33, 659.25, 783.99, 880];
      const selectedNote = notes[(step * 2 + Math.floor(Math.random() * 3)) % notes.length];

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const formFilter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      osc1.frequency.setValueAtTime(selectedNote, time);
      osc2.frequency.setValueAtTime(selectedNote * 1.005, time);

      formFilter.type = 'bandpass';
      formFilter.frequency.setValueAtTime(1200 + Math.sin(step) * 400, time);
      formFilter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.005, time + 0.35);

      osc1.connect(formFilter);
      osc2.connect(formFilter);
      formFilter.connect(gain);
      gain.connect(channel.gainNode);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + 0.38);
      osc2.stop(time + 0.38);
    }
  }

  private synthesizePiano(step: number, time: number) {
    const channel = this.channels['piano'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('piano') === 0) return;

    // Fast decay plucked piano keyboard chord rolls
    if (step % 2 === 0) {
      const notes = [220.00, 261.63, 329.63, 392.00, 440.00];
      const activeNote = notes[(step / 2) % notes.length];

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(activeNote, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, time);

      gain.gain.setValueAtTime(0.35, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(channel.gainNode);

      osc.start(time);
      osc.stop(time + 0.32);
    }
  }

  private synthesizeGuitar(step: number, time: number) {
    const channel = this.channels['guitar'] || this.channels['acoustic'];
    const channelId = this.channels['guitar'] ? 'guitar' : 'acoustic';
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain(channelId) === 0) return;

    // Rapid pluck-like ticks mimicking nylon/steel acoustic strings or rhythmic electric chops
    if (step % 4 !== 1) {
      const notes = [329.63, 392.00, 440.00, 523.25, 587.33];
      const keyNote = notes[(step + 3) % notes.length];

      const osc = this.ctx.createOscillator();
      const bandFilter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(keyNote, time);

      bandFilter.type = 'bandpass';
      bandFilter.frequency.setValueAtTime(1500, time);
      bandFilter.Q.value = 3;

      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

      osc.connect(bandFilter);
      bandFilter.connect(gain);
      gain.connect(channel.gainNode);

      osc.start(time);
      osc.stop(time + 0.15);
    }
  }

  private synthesizeStrings(step: number, time: number) {
    const channel = this.channels['strings'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('strings') === 0) return;

    // Lush slow string rises on beat 0/8
    if (step === 0 || step === 8) {
      const stringNotes = [110.00, 164.81, 220.00, 329.63];
      stringNotes.forEach(freq => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const lowpass = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, time);

        lowpass.type = 'lowpass';
        lowpass.frequency.setValueAtTime(450, time);

        gain.gain.setValueAtTime(0.01, time);
        gain.gain.linearRampToValueAtTime(0.12, time + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.95);

        osc.connect(lowpass);
        lowpass.connect(gain);
        gain.connect(channel.gainNode);

        osc.start(time);
        osc.stop(time + 1.0);
      });
    }
  }

  private synthesizeWind(step: number, time: number) {
    const channel = this.channels['wind'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('wind') === 0) return;

    // Sweet sliding flute-like flute lines
    if (step === 2 || step === 10) {
      const osc = this.ctx.createOscillator();
      const autoGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, time);
      osc.frequency.linearRampToValueAtTime(698.46, time + 0.4);

      autoGain.gain.setValueAtTime(0.01, time);
      autoGain.gain.linearRampToValueAtTime(0.15, time + 0.1);
      autoGain.gain.exponentialRampToValueAtTime(0.001, time + 0.48);

      osc.connect(autoGain);
      autoGain.connect(channel.gainNode);

      osc.start(time);
      osc.stop(time + 0.5);
    }
  }

  private synthesizeAtmosphere(step: number, time: number) {
    const channel = this.channels['noise'] || this.channels['ambient'];
    const channelId = this.channels['noise'] ? 'noise' : 'ambient';
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain(channelId) === 0) return;

    // Generates delicate noise breathings/spacers mimicking fan static or ambient breeze
    if (step % 4 === 0) {
      const bufferSize = this.ctx.sampleRate * 0.45;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(220 + Math.sin(time) * 50, time);
      bandpass.Q.value = 1.0;

      const filterGain = this.ctx.createGain();
      filterGain.gain.setValueAtTime(0.08, time);
      filterGain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

      noiseSource.connect(bandpass);
      bandpass.connect(filterGain);
      filterGain.connect(channel.gainNode);

      noiseSource.start(time);
      noiseSource.stop(time + 0.45);
    }
  }

  private synthesizeInstrumentalBacking(step: number, time: number) {
    const channel = this.channels['instrumental'];
    if (!channel || !this.ctx) return;
    if (this.calculateRealGain('instrumental') === 0) return;

    // Combines dynamic underlying synths and bass beats if Vocals is isolated/soloed
    if (step % 2 === 0) {
      const notes = [110.00, 130.81, 164.81];
      const pitch = notes[(step / 2) % notes.length];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, time);

      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

      osc.connect(gain);
      gain.connect(channel.gainNode);

      osc.start(time);
      osc.stop(time + 0.32);
    }
  }
}

export const audioEngine = new AudioEngine();
