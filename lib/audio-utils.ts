// Utility functions for audio processing simulation
// In a real app, these would call actual AI APIs or use Web Audio API

export async function processAudio(
  fileData: ArrayBuffer,
  toolType: string,
  options: Record<string, any> = {}
): Promise<{ [key: string]: ArrayBuffer }> {
  // Simulate processing delay (0.5s - 3s)
  const delay = Math.random() * 2500 + 500
  await new Promise(resolve => setTimeout(resolve, delay))

  // Create mock processed audio data
  const results: { [key: string]: ArrayBuffer } = {}

  // Convert to view for manipulation
  const view = new Uint8Array(fileData)
  const originalSize = view.byteLength

  switch (toolType) {
    case 'vocal-remover': {
      // Mock stem separation - create 4 tracks (vocals, instrumental, drums, bass, guitar, piano, strings, wind)
      results.vocals = createMockAudio(Math.floor(originalSize * 0.3))
      results.instrumental = createMockAudio(Math.floor(originalSize * 0.7))
      results.drums = createMockAudio(Math.floor(originalSize * 0.15))
      results.bass = createMockAudio(Math.floor(originalSize * 0.15))
      results.guitar = createMockAudio(Math.floor(originalSize * 0.12))
      results.piano = createMockAudio(Math.floor(originalSize * 0.08))
      results.strings = createMockAudio(Math.floor(originalSize * 0.1))
      results.wind = createMockAudio(Math.floor(originalSize * 0.05))
      break
    }
    case 'voice-cleaner': {
      // Mock noise removal - output slightly smaller
      results.cleaned = createMockAudio(Math.floor(originalSize * 0.95))
      break
    }
    case 'echo-remover': {
      // Mock echo removal
      results.cleaned = createMockAudio(Math.floor(originalSize * 0.98))
      break
    }
    case 'voice-changer': {
      // Mock voice modification
      const pitchShift = options.pitchShift || 0
      const accentStrength = options.accentStrength || 0.5
      results.modified = createMockAudio(originalSize)
      break
    }
    case 'lead-back-splitter': {
      // Mock lead/back vocals split
      results.leadVocals = createMockAudio(Math.floor(originalSize * 0.35))
      results.backingVocals = createMockAudio(Math.floor(originalSize * 0.25))
      results.instrumental = createMockAudio(Math.floor(originalSize * 0.7))
      break
    }
    case 'voice-cloner': {
      // Mock voice cloning - generate sample at different lengths
      const lengths = options.cloneLengths || [5, 10, 15] // seconds, arbitrary
      lengths.forEach((len: number, idx: number) => {
        results[`clone_${len}s_${idx}`] = createMockAudio(Math.floor(originalSize * (len / 5)))
      })
      break
    }
    default:
      results.output = createMockAudio(originalSize)
  }

  return results
}

function createMockAudio(size: number): ArrayBuffer {
  // Create a simple WAV-like structure with mock audio data
  const buffer = new ArrayBuffer(size)
  const view = new Uint8Array(buffer)
  
  // Fill with semi-realistic audio data (PCM-like)
  for (let i = 0; i < size; i++) {
    // Create a simple wave pattern
    view[i] = Math.floor(Math.sin(i / 100) * 128 + 128)
  }
  
  return buffer
}

export function getDownloadFileName(
  originalName: string,
  outputType: string,
  toolType: string
): string {
  const baseName = originalName.replace(/\.[^/.]+$/, '')
  const ext = '.wav'
  
  return `${baseName}_${outputType}${ext}`
}

export function downloadAudio(
  data: ArrayBuffer,
  fileName: string
): void {
  const blob = new Blob([data], { type: 'audio/wav' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
