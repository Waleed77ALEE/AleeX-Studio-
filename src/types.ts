export type ActivePage = 'home' | 'tools' | 'workflow' | 'dashboard' | 'use-cases' | 'voice-changer';

export type AudioFormat = 'wav' | 'flac' | 'mp3';

export interface StemTrack {
  id: string;
  name: string;
  color: string;
  volume: number; // 0 to 100
  isMuted: boolean;
  isSoloed: boolean;
  frequency: number; // Primary pitch for the synth node
  waveType: 'sine' | 'square' | 'sawtooth' | 'triangle';
  description: string;
}

export interface ProcessingFile {
  id: string;
  name: string;
  size: string;
  type: string; // 'audio' | 'video'
  progress: number;
  status: 'queued' | 'uploading' | 'processing' | 'completed' | 'failed';
  currentStep?: string;
  format: AudioFormat;
  separationType: 'vocals_instrumental' | 'multi_stem_4' | 'multi_stem_6';
  duration: number; // in seconds
  timestamp: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  tags: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'technology';
}

