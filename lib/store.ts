import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

export type ToolType = 
  | 'vocal-remover' 
  | 'voice-cleaner' 
  | 'voice-changer' 
  | 'echo-remover' 
  | 'lead-back-splitter' 
  | 'voice-cloner'

export type ProcessingStatus = 'pending' | 'processing' | 'completed' | 'error'

export interface ProcessingJob {
  id: string
  toolType: ToolType
  fileName: string
  fileData: ArrayBuffer
  fileSize: number
  status: ProcessingStatus
  progress: number
  createdAt: Date
  completedAt?: Date
  results?: {
    vocals?: ArrayBuffer
    instrumental?: ArrayBuffer
    drums?: ArrayBuffer
    bass?: ArrayBuffer
    guitar?: ArrayBuffer
    piano?: ArrayBuffer
    strings?: ArrayBuffer
    wind?: ArrayBuffer
    cleaned?: ArrayBuffer
    modified?: ArrayBuffer
    leadVocals?: ArrayBuffer
    backingVocals?: ArrayBuffer
    [key: string]: ArrayBuffer | undefined
  }
  options?: Record<string, any>
  error?: string
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

interface AppStore {
  // Auth
  user: User | null
  isAuthenticated: boolean
  login: (email: string, name: string) => void
  logout: () => void

  // Processing
  jobs: ProcessingJob[]
  currentJob: ProcessingJob | null
  addJob: (job: Omit<ProcessingJob, 'id' | 'createdAt'>) => ProcessingJob
  updateJob: (id: string, updates: Partial<ProcessingJob>) => void
  setCurrentJob: (job: ProcessingJob | null) => void
  getJobById: (id: string) => ProcessingJob | undefined
  deleteJob: (id: string) => void

  // UI
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useStore = create<AppStore>((set, get) => {
  // Load from localStorage on init
  const savedUser = typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('user') || 'null')
    : null
  const savedJobs = typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem('jobs') || '[]')
    : []

  return {
    // Auth
    user: savedUser,
    isAuthenticated: !!savedUser,
    login: (email: string, name: string) => {
      const user: User = {
        id: uuidv4(),
        email,
        name,
        createdAt: new Date(),
      }
      set({ user, isAuthenticated: true })
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(user))
      }
    },
    logout: () => {
      set({ user: null, isAuthenticated: false, jobs: [] })
      if (typeof window !== 'undefined') {
        localStorage.removeItem('user')
        localStorage.removeItem('jobs')
      }
    },

    // Processing
    jobs: savedJobs.map((job: any) => ({
      ...job,
      createdAt: new Date(job.createdAt),
      completedAt: job.completedAt ? new Date(job.completedAt) : undefined,
    })),
    currentJob: null,
    addJob: (jobData) => {
      const job: ProcessingJob = {
        ...jobData,
        id: uuidv4(),
        createdAt: new Date(),
      }
      set((state) => {
        const newJobs = [job, ...state.jobs]
        if (typeof window !== 'undefined') {
          localStorage.setItem('jobs', JSON.stringify(newJobs))
        }
        return { jobs: newJobs }
      })
      return job
    },
    updateJob: (id: string, updates: Partial<ProcessingJob>) => {
      set((state) => {
        const newJobs = state.jobs.map((job) =>
          job.id === id ? { ...job, ...updates } : job
        )
        if (typeof window !== 'undefined') {
          localStorage.setItem('jobs', JSON.stringify(newJobs))
        }
        return { jobs: newJobs }
      })
    },
    setCurrentJob: (job) => set({ currentJob: job }),
    getJobById: (id) => {
      return get().jobs.find((job) => job.id === id)
    },
    deleteJob: (id) => {
      set((state) => {
        const newJobs = state.jobs.filter((job) => job.id !== id)
        if (typeof window !== 'undefined') {
          localStorage.setItem('jobs', JSON.stringify(newJobs))
        }
        return { jobs: newJobs }
      })
    },

    // UI
    sidebarOpen: true,
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
  }
})
