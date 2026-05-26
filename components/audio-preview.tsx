'use client'

import { useEffect, useRef } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'
import { Button } from './ui/button'
import { Slider } from './ui/slider'

interface AudioPreviewProps {
  audioData: ArrayBuffer
  fileName: string
  onPlay?: () => void
  onPause?: () => void
}

export function AudioPreview({
  audioData,
  fileName,
  onPlay,
  onPause,
}: AudioPreviewProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    if (audioRef.current && audioData) {
      const blob = new Blob([audioData], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      audioRef.current.src = url
      return () => URL.revokeObjectURL(url)
    }
  }, [audioData])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      ctx.fillStyle = '#1e293b'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (audio.paused) {
        animationRef.current = undefined
        return
      }

      const data = new Uint8Array(audioData)
      const samples = data.length / 2
      const width = canvas.width
      const height = canvas.height

      ctx.strokeStyle = '#3b82f6'
      ctx.lineWidth = 2
      ctx.beginPath()

      for (let i = 0; i < width; i++) {
        const sample = data[Math.floor((i / width) * samples)]
        const y = (sample / 256) * height
        if (i === 0) ctx.moveTo(i, y)
        else ctx.lineTo(i, y)
      }

      ctx.stroke()
      animationRef.current = requestAnimationFrame(draw)
    }

    audio.addEventListener('play', () => {
      animationRef.current = requestAnimationFrame(draw)
      onPlay?.()
    })
    audio.addEventListener('pause', () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      onPause?.()
    })

    return () => {
      audio.removeEventListener('play', () => {})
      audio.removeEventListener('pause', () => {})
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [audioData, onPlay, onPause])

  const togglePlayPause = () => {
    if (!audioRef.current) return
    if (audioRef.current.paused) {
      audioRef.current.play()
    } else {
      audioRef.current.pause()
    }
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-slate-400">File Preview</p>
          <p className="text-white font-medium">{fileName}</p>
        </div>
        <Volume2 size={20} className="text-slate-400" />
      </div>

      <canvas
        ref={canvasRef}
        width={400}
        height={100}
        className="w-full rounded bg-slate-900 mb-4"
      />

      <div className="flex items-center gap-4">
        <Button
          onClick={togglePlayPause}
          size="sm"
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Play size={18} />
        </Button>

        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs text-slate-400 min-w-12" id="current-time">
            0:00
          </span>
          <input
            ref={audioRef}
            type="range"
            min="0"
            max="100"
            defaultValue="0"
            className="flex-1 h-2 bg-slate-700 rounded cursor-pointer"
            onChange={(e) => {
              if (audioRef.current) {
                audioRef.current.currentTime =
                  (parseFloat(e.target.value) / 100) * audioRef.current.duration
              }
            }}
          />
          <span className="text-xs text-slate-400 min-w-12" id="duration">
            0:00
          </span>
        </div>
      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (!audioRef.current) return
          const current = Math.floor(audioRef.current.currentTime)
          const duration = Math.floor(audioRef.current.duration)
          const currentMin = Math.floor(current / 60)
          const currentSec = current % 60
          const durationMin = Math.floor(duration / 60)
          const durationSec = duration % 60

          const currentEl = document.getElementById('current-time')
          const durationEl = document.getElementById('duration')
          if (currentEl)
            currentEl.textContent = `${currentMin}:${currentSec
              .toString()
              .padStart(2, '0')}`
          if (durationEl)
            durationEl.textContent = `${durationMin}:${durationSec
              .toString()
              .padStart(2, '0')}`
        }}
      />
    </div>
  )
}
