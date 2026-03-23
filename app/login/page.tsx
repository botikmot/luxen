'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiFetch } from '@/lib/api'
import { toast } from 'sonner'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()
  
  const handleLogin = async () => {
    const res = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (res.access_token) {
      document.cookie = `token=${res.access_token}; path=/; max-age=604800; SameSite=Lax`

      toast.success('Welcome back 👋')

      window.location.href = '/dashboard'
    } else {
      toast.error(res.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC]">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-sm space-y-4">

        <h1 className="text-xl font-semibold text-center">
          Welcome Back
        </h1>

        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-3 rounded-lg"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#4A90E2] text-white py-3 rounded-lg cursor-pointer"
        >
          Login
        </button>

        {/* 🔁 SWITCH */}
        <p className="text-center text-sm text-gray-500">
          Don’t have an account?{' '}
          <Link href="/register" className="text-blue-500">
            Register
          </Link>
        </p>

      </div>
    </div>
  )
}