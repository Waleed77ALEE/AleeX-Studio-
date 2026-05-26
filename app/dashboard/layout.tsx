'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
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
  const [user, setUser] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = () => {
      const userData = localStorage.getItem('waleedkhanstudio_user')
      if (!userData) {
        router.push('/auth')
      } else {
        setUser(JSON.parse(userData))
      }
      setLoading(false)
    }

    getUser()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('waleedkhanstudio_user')
    router.push('/auth')
  }

  if (loading) {
    return (
      <div className="h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-300">Loading...</div>
      </div>
    )
  }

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
      id: 'echo-remover',
      name: 'Echo Remover',
      icon: Zap,
      description: 'Remove echo & reverb',
    },
    {
      id: 'voice-changer',
      name: 'Voice Changer',
      icon: Wind,
      description: 'Change voice tone & accent',
    },
    {
      id: 'lead-back-splitter',
      name: 'Lead/Back Splitter',
      icon: Volume2,
      description: 'Split lead & backing vocals',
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
              <div>
                <h1 className="text-xl font-bold text-white">WaleedKhanStudio</h1>
                <p className="text-xs text-slate-400 mt-1">By Waleed Khan Afridi</p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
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

            <div className="pt-4">
              <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Tools
              </p>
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

            <div className="pt-4">
              <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Other
              </p>
              <Link href="/dashboard/history">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <History size={18} className="mr-3" />
                  History
                </Button>
              </Link>
            </div>
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-slate-700 space-y-2">
            <div className="px-3 py-2">
              <p className="text-xs text-slate-400">Signed in as</p>
              <p className="text-sm font-semibold text-white truncate">{user.email}</p>
              <p className="text-xs text-slate-400">{user.firstName} {user.lastName}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start text-slate-300 hover:text-red-400 hover:bg-slate-700"
            >
              <LogOut size={18} className="mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-slate-300 hover:text-white"
          >
            <Menu size={24} />
          </button>
          <div className="text-slate-300 text-sm">
            Welcome to WaleedKhanStudio Pro
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
