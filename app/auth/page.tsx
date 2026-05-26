'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'
import { Music } from 'lucide-react'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    // Check if user is already logged in
    const loggedInUser = localStorage.getItem('waleedkhanstudio_user')
    if (loggedInUser) {
      router.push('/dashboard')
    }
  }, [router])

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Simulate auth delay
      await new Promise(resolve => setTimeout(resolve, 500))

      if (isSignUp) {
        if (!firstName || !lastName) {
          throw new Error('First name and last name are required')
        }
        // Store user in localStorage for demo purposes
        const userData = {
          email,
          firstName,
          lastName,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        localStorage.setItem('waleedkhanstudio_user', JSON.stringify(userData))
        setError('Account created successfully! Redirecting...')
        setTimeout(() => {
          router.push('/dashboard')
        }, 1000)
      } else {
        // Login - create a session user
        const userData = {
          email,
          firstName: email.split('@')[0],
          lastName: 'User',
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        localStorage.setItem('waleedkhanstudio_user', JSON.stringify(userData))
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-blue-600 rounded-lg">
            <Music size={32} className="text-white" />
          </div>
        </div>

        {/* Branding */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">WaleedKhanStudio</h1>
          <p className="text-slate-400 text-sm">Professional Audio Processing Tools</p>
          <p className="text-slate-500 text-xs mt-2">Created by Waleed Khan Afridi</p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h2 className="text-xl font-bold text-white mb-6">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </h2>

          <form onSubmit={handleAuth} className="space-y-4">
            {isSignUp && (
              <>
                <Input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  required
                />
                <Input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                  required
                />
              </>
            )}

            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              required
            />

            <Input
              type="password"
              placeholder="Password (any password works)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              required
            />

            {error && (
              <div className={`p-3 rounded text-sm ${
                error.includes('successfully')
                  ? 'bg-green-900 text-green-200 border border-green-700'
                  : 'bg-red-900 text-red-200 border border-red-700'
              }`}>
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2"
            >
              {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp)
                  setError('')
                  setPassword('')
                }}
                className="ml-2 text-blue-400 hover:text-blue-300 font-semibold"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-slate-500 text-xs">
          <p>WordPress & WooCommerce Expert • Full-Stack Developer</p>
          <p className="mt-1">Specialized in High-Converting Stores & Core Web Vitals</p>
        </div>
      </div>
    </div>
  )
}
