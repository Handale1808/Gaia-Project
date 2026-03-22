'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Mode = 'password' | 'magic-link'

export default function LoginForm() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('password')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [magicLinkSent, setMagicLinkSent] = useState(false)

  async function handleSubmit() {
    setLoading(true)
    setError(null)
    const supabase = createClient()

    if (mode === 'password') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
      } else {
        router.push('/')
        router.refresh()
      }
    } else {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
        },
      })
      if (error) {
        setError(error.message)
      } else {
        setMagicLinkSent(true)
      }
    }

    setLoading(false)
  }

  if (magicLinkSent) {
    return (
      <p className="text-sm text-gray-600">
        Check your email — a sign-in link is on its way.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode('password')}
          className={`text-sm px-3 py-1 rounded ${mode === 'password' ? 'bg-black text-white' : 'bg-gray-100'}`}
        >
          Password
        </button>
        <button
          onClick={() => setMode('magic-link')}
          className={`text-sm px-3 py-1 rounded ${mode === 'magic-link' ? 'bg-black text-white' : 'bg-gray-100'}`}
        >
          Magic link
        </button>
      </div>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border rounded px-3 py-2 text-sm"
      />

      {mode === 'password' && (
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        />
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
      >
        {loading ? 'Loading...' : mode === 'password' ? 'Sign in' : 'Send link'}
      </button>
    </div>
  )
}