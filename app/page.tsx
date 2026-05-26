'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'

export default function Home() {
  const router = useRouter()
  const { user } = useStore()

  useEffect(() => {
    if (user) {
      router.push('/dashboard')
    } else {
      router.push('/auth')
    }
  }, [user, router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Loading...</h1>
      </div>
    </div>
  )
}
