'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Music,
  Mic,
  Zap,
  Wind,
  Volume2,
  Copy,
  ArrowRight,
} from 'lucide-react'

export default function DashboardPage() {
  const tools = [
    {
      id: 'vocal-remover',
      name: 'Vocal Remover',
      icon: Music,
      description: 'Remove vocals and isolate individual instruments (drums, bass, guitar, piano, strings, wind)',
      color: 'from-blue-600 to-blue-400',
    },
    {
      id: 'voice-cleaner',
      name: 'Voice Cleaner',
      icon: Mic,
      description: 'Clean up audio by removing background noise from recordings',
      color: 'from-purple-600 to-purple-400',
    },
    {
      id: 'voice-changer',
      name: 'Voice Changer',
      icon: Zap,
      description: 'Modify voice accent, pitch, and tonality with advanced controls',
      color: 'from-pink-600 to-pink-400',
    },
    {
      id: 'echo-remover',
      name: 'Echo & Reverb Remover',
      icon: Wind,
      description: 'Remove echo and reverb from roomy or reverberant recordings',
      color: 'from-cyan-600 to-cyan-400',
    },
    {
      id: 'lead-back-splitter',
      name: 'Lead/Back Splitter',
      icon: Volume2,
      description: 'Separate lead vocals, backing vocals, and instrumentals',
      color: 'from-green-600 to-green-400',
    },
    {
      id: 'voice-cloner',
      name: 'Voice Cloner',
      icon: Copy,
      description: 'Clone voices to create voiceovers and synthesized speech',
      color: 'from-orange-600 to-orange-400',
    },
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Welcome to WaleedKhanStudio</h1>
        <p className="text-lg text-slate-300">
          Professional audio processing by Waleed Khan Afridi. Choose a tool to get started.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <Link key={tool.id} href={`/tools/${tool.id}`}>
              <Card className="h-full bg-slate-800 border-slate-700 hover:border-slate-600 transition-all cursor-pointer hover:shadow-lg hover:shadow-slate-900/50 group">
                <div className={`h-32 bg-gradient-to-br ${tool.color} opacity-10 flex items-center justify-center`}>
                  <Icon size={48} className="text-slate-400 group-hover:text-slate-200 transition-colors" />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-white mb-2">{tool.name}</h2>
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2">{tool.description}</p>
                  <div className="flex items-center text-blue-400 text-sm font-medium group-hover:gap-2 transition-all">
                    Get Started
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Info Section */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">High Quality Processing</h3>
            <p className="text-slate-400 text-sm">Advanced AI models deliver professional-grade results for all your audio needs.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Fast Processing</h3>
            <p className="text-slate-400 text-sm">Lightning-fast processing with options for relaxed mode for maximum quality.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Multiple Formats</h3>
            <p className="text-slate-400 text-sm">Export your results in WAV, MP3, and other popular audio formats.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
