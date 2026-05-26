'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { FileUpload } from '@/components/file-upload'
import { AudioPreview } from '@/components/audio-preview'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { processAudio, downloadAudio, formatFileSize, getDownloadFileName } from '@/lib/audio-utils'
import { Download, Wind, Loader2 } from 'lucide-react'

export default function EchoRemoverPage() {
  const { addJob, updateJob } = useStore()
  const [file, setFile] = useState<File | null>(null)
  const [fileData, setFileData] = useState<ArrayBuffer | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<ArrayBuffer | null>(null)
  const [reverbRemoval, setReverbRemoval] = useState(60)

  const handleFileSelect = (selectedFile: File, data: ArrayBuffer) => {
    setFile(selectedFile)
    setFileData(data)
    setResult(null)
  }

  const handleProcess = async () => {
    if (!file || !fileData) return

    setIsProcessing(true)
    const job = addJob({
      toolType: 'echo-remover',
      fileName: file.name,
      fileData,
      fileSize: file.size,
      status: 'processing',
      progress: 0,
      options: { reverbRemoval },
    })

    try {
      for (let i = 0; i <= 100; i += 10) {
        updateJob(job.id, { progress: i, status: 'processing' })
        await new Promise(resolve => setTimeout(resolve, 200))
      }

      const processedResults = await processAudio(fileData, 'echo-remover', {
        reverbRemoval,
      })
      const cleaned = processedResults.cleaned || new ArrayBuffer(0)
      setResult(cleaned)

      updateJob(job.id, {
        status: 'completed',
        progress: 100,
        completedAt: new Date(),
        results: { cleaned },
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
          <Wind className="text-cyan-400" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-white">Echo & Reverb Remover</h1>
            <p className="text-slate-400">Remove echo and reverb from roomy recordings</p>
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
                    setResult(null)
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
            <h2 className="text-lg font-semibold text-white mb-4">Removal Settings</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-white font-medium">Echo/Reverb Removal Level</label>
                  <span className="text-slate-400">{reverbRemoval}%</span>
                </div>
                <Slider
                  value={[reverbRemoval]}
                  onValueChange={(v) => setReverbRemoval(v[0])}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <p className="text-xs text-slate-400 mt-2">
                  Adjust the strength of echo and reverb removal for optimal clarity
                </p>
              </div>
            </div>
          </Card>

          {/* Process Button */}
          <Button
            onClick={handleProcess}
            disabled={!fileData || isProcessing}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-6 text-lg font-semibold"
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              'Start Processing'
            )}
          </Button>
        </div>

        {/* Results Sidebar */}
        <div>
          {result && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Download Result</h2>
              <Button
                onClick={() => {
                  const fileName = getDownloadFileName(
                    file?.name || 'audio',
                    'cleaned',
                    'echo-remover'
                  )
                  downloadAudio(result, fileName)
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Download size={16} className="mr-2" />
                Download Cleaned Audio
              </Button>
            </Card>
          )}

          {!result && fileData && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Info</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <p className="text-slate-400 mb-1">File Size</p>
                  <p className="font-medium">{formatFileSize(fileData.byteLength)}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Output Quality</p>
                  <p className="font-medium">High</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Processing Time</p>
                  <p className="font-medium">~45 seconds</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
