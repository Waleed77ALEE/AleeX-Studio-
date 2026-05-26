'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { FileUpload } from '@/components/file-upload'
import { AudioPreview } from '@/components/audio-preview'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { processAudio, downloadAudio, formatFileSize, getDownloadFileName } from '@/lib/audio-utils'
import { Download, Volume2, Loader2 } from 'lucide-react'

export default function LeadBackSplitterPage() {
  const { addJob, updateJob } = useStore()
  const [file, setFile] = useState<File | null>(null)
  const [fileData, setFileData] = useState<ArrayBuffer | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState<{ [key: string]: ArrayBuffer } | null>(null)
  const [selectedTracks, setSelectedTracks] = useState({
    leadVocals: true,
    backingVocals: true,
    instrumental: true,
  })

  const handleFileSelect = (selectedFile: File, data: ArrayBuffer) => {
    setFile(selectedFile)
    setFileData(data)
    setResults(null)
  }

  const handleProcess = async () => {
    if (!file || !fileData) return

    setIsProcessing(true)
    const job = addJob({
      toolType: 'lead-back-splitter',
      fileName: file.name,
      fileData,
      fileSize: file.size,
      status: 'processing',
      progress: 0,
      options: { selectedTracks },
    })

    try {
      for (let i = 0; i <= 100; i += 10) {
        updateJob(job.id, { progress: i, status: 'processing' })
        await new Promise(resolve => setTimeout(resolve, 200))
      }

      const processedResults = await processAudio(fileData, 'lead-back-splitter', {
        selectedTracks,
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

  const trackLabels: { [key: string]: { label: string; description: string } } = {
    leadVocals: {
      label: 'Lead Vocals',
      description: 'Primary vocal track',
    },
    backingVocals: {
      label: 'Backing Vocals',
      description: 'Harmonies and supporting vocals',
    },
    instrumental: {
      label: 'Instrumental',
      description: 'All instrumental tracks',
    },
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Volume2 className="text-green-400" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-white">Lead & Backing Vocal Splitter</h1>
            <p className="text-slate-400">Separate lead vocals, backing vocals, and instrumentals</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Processing Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* File Upload */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Upload Audio File</h2>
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
            <AudioPreview audioData={fileData} fileName={file?.name || 'preview'} />
          )}

          {/* Processing Options */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Select Output Tracks</h2>
            <div className="space-y-3">
              {Object.entries(trackLabels).map(([key, { label, description }]) => (
                <label
                  key={key}
                  className="flex items-start gap-3 p-4 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition"
                >
                  <input
                    type="checkbox"
                    checked={selectedTracks[key as keyof typeof selectedTracks]}
                    onChange={(e) =>
                      setSelectedTracks({
                        ...selectedTracks,
                        [key]: e.target.checked,
                      })
                    }
                    className="mt-1 rounded border-slate-600"
                  />
                  <div className="flex-1">
                    <p className="text-white font-medium">{label}</p>
                    <p className="text-xs text-slate-400">{description}</p>
                  </div>
                </label>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4 p-3 bg-slate-900 rounded">
              Select which tracks you want to extract. All selected tracks will be processed and available for download.
            </p>
          </Card>

          {/* Process Button */}
          <Button
            onClick={handleProcess}
            disabled={!fileData || isProcessing}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold"
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="mr-2 animate-spin" />
                Splitting Vocals...
              </>
            ) : (
              'Start Splitting'
            )}
          </Button>
        </div>

        {/* Results Sidebar */}
        <div>
          {results && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Download Results</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {Object.entries(results).map(([key, data]) => (
                  <Button
                    key={key}
                    onClick={() => {
                      const fileName = getDownloadFileName(
                        file?.name || 'audio',
                        key,
                        'lead-back-splitter'
                      )
                      downloadAudio(data, fileName)
                    }}
                    className="w-full justify-start bg-slate-700 hover:bg-slate-600 text-white"
                  >
                    <Download size={16} className="mr-2" />
                    <span className="truncate">{key}</span>
                  </Button>
                ))}
              </div>
              <Button
                onClick={() => {
                  Object.entries(results).forEach(([key, data]) => {
                    const fileName = getDownloadFileName(
                      file?.name || 'audio',
                      key,
                      'lead-back-splitter'
                    )
                    downloadAudio(data, fileName)
                  })
                }}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Download All
              </Button>
            </Card>
          )}

          {!results && fileData && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Info</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <p className="text-slate-400 mb-1">File Size</p>
                  <p className="font-medium">{formatFileSize(fileData.byteLength)}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Output Quality</p>
                  <p className="font-medium">Professional</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Processing Time</p>
                  <p className="font-medium">~50 seconds</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
