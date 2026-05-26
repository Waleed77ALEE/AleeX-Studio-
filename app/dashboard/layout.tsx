'use client'

import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Music, 
  Mic, 
  Zap, 
  Wind, 
  Volume2, 
  Copy,
  History,
  LogOut,
  Menu,
  X
} from 'lucide-react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { user, logout, sidebarOpen, setSidebarOpen } = useStore()

  useEffect(() => {
    if (!user) {
      router.push('/auth')
    }
  }, [user, router])

  if (!user) {
    return null
  }

  const tools = [
    {
      id: 'vocal-remover',
      name: 'Vocal Remover',
      icon: Music,
      description: 'Remove vocals or isolate instruments',
    },
    {
      id: 'voice-cleaner',
      name: 'Voice Cleaner',
      icon: Mic,
      description: 'Remove background noise',
    },
    {
      id: 'voice-changer',
      name: 'Voice Changer',
      icon: Zap,
      description: 'Modify voice accent and tone',
    },
    {
      id: 'echo-remover',
      name: 'Echo Remover',
      icon: Wind,
      description: 'Remove echo and reverb',
    },
    {
      id: 'lead-back-splitter',
      name: 'Lead/Back Splitter',
      icon: Volume2,
      description: 'Separate lead and backing vocals',
    },
    {
      id: 'voice-cloner',
      name: 'Voice Cloner',
      icon: Copy,
      description: 'Clone voices for voiceovers',
    },
  ]

  return (
    <div className="flex h-screen bg-slate-900">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-white">Bright Scope</h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">Pro Audio Tools</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            <Link href="/dashboard">
              <Button
                variant="ghost"
                className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700"
              >
                <Music size={18} className="mr-3" />
                Dashboard
              </Button>
            </Link>

            <Link href="/dashboard/history">
              <Button
                variant="ghost"
                className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700"
              >
                <History size={18} className="mr-3" />
                History
              </Button>
            </Link>

            <div className="py-4 px-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Tools
              </p>
              <div className="space-y-1">
                {tools.map((tool) => {
                  const Icon = tool.icon
                  return (
                    <Link key={tool.id} href={`/tools/${tool.id}`}>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700"
                      >
                        <Icon size={18} className="mr-3" />
                        {tool.name}
                      </Button>
                    </Link>
                  )
                })}
              </div>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-700">
            <div className="mb-4">
              <p className="text-xs text-slate-400 mb-2">User</p>
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
            <Button
              onClick={() => {
                logout()
                router.push('/auth')
              }}
              className="w-full justify-start bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white"
            >
              <LogOut size={18} className="mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden lg:block text-slate-400 text-sm">
            Pro Account • Unlimited Processing
          </div>
          <div className="text-slate-400 text-sm">
            {new Date().toLocaleDateString()}
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
