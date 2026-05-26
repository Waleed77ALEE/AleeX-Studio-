'use client'

import { useStore } from '@/lib/store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatFileSize, getDownloadFileName, downloadAudio } from '@/lib/audio-utils'
import {
  Music,
  Mic,
  Zap,
  Wind,
  Volume2,
  Copy,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Trash2,
} from 'lucide-react'

export default function HistoryPage() {
  const { jobs, deleteJob } = useStore()

  const getToolIcon = (toolType: string) => {
    const iconClass = 'w-4 h-4'
    switch (toolType) {
      case 'vocal-remover':
        return <Music className={iconClass} />
      case 'voice-cleaner':
        return <Mic className={iconClass} />
      case 'voice-changer':
        return <Zap className={iconClass} />
      case 'echo-remover':
        return <Wind className={iconClass} />
      case 'lead-back-splitter':
        return <Volume2 className={iconClass} />
      case 'voice-cloner':
        return <Copy className={iconClass} />
      default:
        return <Music className={iconClass} />
    }
  }

  const getToolLabel = (toolType: string) => {
    switch (toolType) {
      case 'vocal-remover':
        return 'Vocal Remover'
      case 'voice-cleaner':
        return 'Voice Cleaner'
      case 'voice-changer':
        return 'Voice Changer'
      case 'echo-remover':
        return 'Echo Remover'
      case 'lead-back-splitter':
        return 'Lead/Back Splitter'
      case 'voice-cloner':
        return 'Voice Cloner'
      default:
        return toolType
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400'
      case 'processing':
        return 'text-blue-400'
      case 'error':
        return 'text-red-400'
      default:
        return 'text-slate-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} />
      case 'processing':
        return <Clock size={16} className="animate-spin" />
      case 'error':
        return <AlertCircle size={16} />
      default:
        return <Clock size={16} />
    }
  }

  const sortedJobs = [...jobs].reverse()

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Processing History</h1>
        <p className="text-slate-400">View and manage your previous processing jobs</p>
      </div>

      {sortedJobs.length === 0 ? (
        <Card className="bg-slate-800 border-slate-700 p-12 text-center">
          <Music size={48} className="mx-auto mb-4 text-slate-500" />
          <h2 className="text-xl font-semibold text-white mb-2">No Processing History</h2>
          <p className="text-slate-400 mb-6">
            You haven&apos;t processed any files yet. Start by choosing a tool from the sidebar.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedJobs.map((job) => (
            <Card
              key={job.id}
              className="bg-slate-800 border-slate-700 p-6 hover:border-slate-600 transition"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Job Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    {getToolIcon(job.toolType)}
                    <h3 className="font-semibold text-white">
                      {getToolLabel(job.toolType)}
                    </h3>
                    <span
                      className={`flex items-center gap-1 text-sm ${getStatusColor(
                        job.status
                      )}`}
                    >
                      {getStatusIcon(job.status)}
                      {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm mb-3 truncate">{job.fileName}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">File Size</p>
                      <p className="text-white font-medium">
                        {formatFileSize(job.fileSize)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Created</p>
                      <p className="text-white font-medium">
                        {new Date(job.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Progress</p>
                      <p className="text-white font-medium">{job.progress}%</p>
                    </div>
                    {job.status === 'completed' && job.completedAt && (
                      <div>
                        <p className="text-slate-500">Completed</p>
                        <p className="text-white font-medium">
                          {new Date(job.completedAt).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>

                  {job.status === 'processing' && (
                    <div className="mt-3 w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  )}

                  {job.error && (
                    <div className="mt-3 p-2 bg-red-900/20 border border-red-800 rounded text-sm text-red-300">
                      Error: {job.error}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  {job.status === 'completed' && job.results && (
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          Object.entries(job.results!).forEach(([key, data]) => {
                            const fileName = getDownloadFileName(
                              job.fileName,
                              key,
                              job.toolType
                            )
                            downloadAudio(data, fileName)
                          })
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Download size={16} className="mr-1" />
                        Download
                      </Button>
                    </div>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteJob(job.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
