'use client'

import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { Button } from './ui/button'

interface FileUploadProps {
  onFileSelect: (file: File, data: ArrayBuffer) => void
  accept?: string
  maxSizeMB?: number
  disabled?: boolean
}

export function FileUpload({
  onFileSelect,
  accept = 'audio/*',
  maxSizeMB = 100,
  disabled = false,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string>('')

  const handleFile = async (file: File) => {
    setError('')

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File must be smaller than ${maxSizeMB}MB`)
      return
    }

    try {
      const arrayBuffer = await file.arrayBuffer()
      onFileSelect(file, arrayBuffer)
    } catch (err) {
      setError('Failed to read file')
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  return (
    <div>
      <div
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          !disabled && setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${
          isDragging
            ? 'border-blue-400 bg-blue-50/5'
            : 'border-slate-600 hover:border-slate-500'
        }`}
      >
        <Upload
          size={32}
          className="mx-auto mb-4 text-slate-400"
        />
        <p className="text-white font-medium mb-2">Drop your file here or click to browse</p>
        <p className="text-slate-400 text-sm">
          Supports MP3, WAV, FLAC, and other audio formats up to {maxSizeMB}MB
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={(e) => {
          const file = e.currentTarget.files?.[0]
          if (file) handleFile(file)
        }}
        disabled={disabled}
        className="hidden"
      />

      {error && (
        <p className="text-red-400 text-sm mt-2">{error}</p>
      )}
    </div>
  )
}
