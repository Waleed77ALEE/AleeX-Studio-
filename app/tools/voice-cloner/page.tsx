'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { FileUpload } from '@/components/file-upload'
import { AudioPreview } from '@/components/audio-preview'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { processAudio, downloadAudio, formatFileSize, getDownloadFileName } from '@/lib/audio-utils'
import { Download, Copy, Loader2, Plus, Trash2, Volume2 } from 'lucide-react'

export default function VoiceClonerPage() {
  const { addJob, updateJob } = useStore()
  const [file, setFile] = useState<File | null>(null)
  const [fileData, setFileData] = useState<ArrayBuffer | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState<{ [key: string]: ArrayBuffer } | null>(null)
  const [voiceLabel, setVoiceLabel] = useState('My Voice Clone')
  const [cloneLengths, setCloneLengths] = useState<number[]>([5])
  const [newLength, setNewLength] = useState('10')
  const [quality, setQuality] = useState(80)

  const handleFileSelect = (selectedFile: File, data: ArrayBuffer) => {
    setFile(selectedFile)
    setFileData(data)
    setResults(null)
  }

  const addCloneLength = () => {
    const length = parseInt(newLength)
    if (length > 0 && !cloneLengths.includes(length)) {
      setCloneLengths([...cloneLengths, length].sort((a, b) => a - b))
      setNewLength('10')
    }
  }

  const removeCloneLength = (length: number) => {
    setCloneLengths(cloneLengths.filter(l => l !== length))
  }

  const handleProcess = async () => {
    if (!file || !fileData) return

    setIsProcessing(true)
    const job = addJob({
      toolType: 'voice-cloner',
      fileName: file.name,
      fileData,
      fileSize: file.size,
      status: 'processing',
      progress: 0,
      options: { voiceLabel, cloneLengths, quality },
    })

    try {
      for (let i = 0; i <= 100; i += 10) {
        updateJob(job.id, { progress: i, status: 'processing' })
        await new Promise(resolve => setTimeout(resolve, 250))
      }

      const processedResults = await processAudio(fileData, 'voice-cloner', {
        cloneLengths,
        quality,
      })
      setResults(processedResults)

      updateJob(job.id, {
        status: 'completed',
        progress: 100,
        completedAt: new Date(),
        results: processedResults,
      })
    } catch (error) {
      updateJob(job.id, {
        status: 'error',
        error: 'Processing failed',
      })
    }

    setIsProcessing(false)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Copy className="text-orange-400" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-white">Voice Cloner</h1>
            <p className="text-slate-400">Clone your voice to create custom voiceovers and speech synthesis</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Processing Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* File Upload */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Upload Voice Sample</h2>
            <p className="text-sm text-slate-400 mb-4">
              Upload a clear audio sample of your voice (minimum 10 seconds recommended for best results)
            </p>
            <FileUpload
              onFileSelect={handleFileSelect}
              accept="audio/*"
              maxSizeMB={100}
              disabled={isProcessing}
            />
            {file && (
              <div className="mt-4 p-4 bg-slate-700 rounded-lg flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{file.name}</p>
                  <p className="text-sm text-slate-400">{formatFileSize(file.size)}</p>
                </div>
                <button
                  onClick={() => {
                    setFile(null)
                    setFileData(null)
                    setResults(null)
                  }}
                  className="text-slate-400 hover:text-white text-sm"
                >
                  Change
                </button>
              </div>
            )}
          </Card>

          {/* Preview */}
          {fileData && (
            <AudioPreview audioData={fileData} fileName={file?.name || 'voice sample'} />
          )}

          {/* Processing Options */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Voice Clone Settings</h2>

            {/* Voice Label */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-2">Voice Label</label>
              <Input
                type="text"
                value={voiceLabel}
                onChange={(e) => setVoiceLabel(e.target.value)}
                placeholder="e.g., My Professional Voice"
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
              />
              <p className="text-xs text-slate-400 mt-2">
                Give your voice clone a descriptive name for easy identification
              </p>
            </div>

            {/* Clone Lengths */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-3">Clone Output Lengths (seconds)</label>
              <div className="flex gap-2 mb-3">
                <Input
                  type="number"
                  value={newLength}
                  onChange={(e) => setNewLength(e.target.value)}
                  placeholder="e.g., 10"
                  min="1"
                  max="300"
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-500 flex-1"
                />
                <Button
                  onClick={addCloneLength}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus size={18} />
                </Button>
              </div>

              <div className="space-y-2">
                {cloneLengths.length > 0 ? (
                  cloneLengths.map((length) => (
                    <div
                      key={length}
                      className="flex items-center justify-between p-3 bg-slate-700 rounded"
                    >
                      <span className="text-white font-medium">{length}s Clone</span>
                      <button
                        onClick={() => removeCloneLength(length)}
                        className="text-slate-400 hover:text-red-400 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">Add at least one clone length</p>
                )}
              </div>

              <p className="text-xs text-slate-400 mt-3">
                Generate voice clones of different durations for various use cases
              </p>
            </div>

            {/* Quality Setting */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-white font-medium">Output Quality</label>
                <span className="text-slate-400">{quality}%</span>
              </div>
              <Slider
                value={[quality]}
                onValueChange={(v) => setQuality(v[0])}
                min={50}
                max={100}
                step={5}
                className="w-full"
              />
              <p className="text-xs text-slate-400 mt-2">
                Higher quality produces more natural sounding clones but takes longer to process
              </p>
            </div>
          </Card>

          {/* Process Button */}
          <Button
            onClick={handleProcess}
            disabled={!fileData || isProcessing || cloneLengths.length === 0}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg font-semibold"
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="mr-2 animate-spin" />
                Creating Voice Clones...
              </>
            ) : (
              'Create Voice Clones'
            )}
          </Button>
        </div>

        {/* Results Sidebar */}
        <div>
          {results && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">
                <Volume2 size={18} className="inline mr-2" />
                {voiceLabel}
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Your voice clones are ready to download and use
              </p>

              <div className="space-y-2 max-h-96 overflow-y-auto mb-4">
                {Object.entries(results).map(([key, data]) => (
                  <Button
                    key={key}
                    onClick={() => {
                      const fileName = `${voiceLabel}_${key}.wav`
                      downloadAudio(data, fileName)
                    }}
                    className="w-full justify-start bg-slate-700 hover:bg-slate-600 text-white text-sm"
                  >
                    <Download size={16} className="mr-2" />
                    <span className="truncate">{key}</span>
                  </Button>
                ))}
              </div>

              <Button
                onClick={() => {
                  Object.entries(results).forEach(([key, data]) => {
                    const fileName = `${voiceLabel}_${key}.wav`
                    downloadAudio(data, fileName)
                  })
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
              >
                Download All Clones
              </Button>
            </Card>
          )}

          {!results && fileData && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Processing Info</h2>
              <div className="space-y-4 text-sm text-slate-300">
                <div>
                  <p className="text-slate-400 mb-1 font-medium">Sample Size</p>
                  <p>{formatFileSize(fileData.byteLength)}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1 font-medium">Clones to Generate</p>
                  <p>{cloneLengths.length} {cloneLengths.length === 1 ? 'clone' : 'clones'}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1 font-medium">Total Duration</p>
                  <p>{cloneLengths.reduce((a, b) => a + b, 0)}s</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1 font-medium">Est. Processing Time</p>
                  <p>~1-2 minutes</p>
                </div>

                <div className="p-3 bg-slate-900 rounded text-xs text-slate-400 border border-slate-700">
                  Voice clones use advanced AI to replicate your unique vocal characteristics for professional voiceover work.
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
