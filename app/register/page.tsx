'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiFetch } from '@/lib/api'
import { toast } from 'sonner'
import Link from 'next/link'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleRegister = async () => {
    const res = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (res.access_token) {
      document.cookie = `token=${res.access_token}; path=/; max-age=604800; SameSite=Lax`
      
      toast.success('Account created successfully!')
      window.location.href = '/dashboard'
    } else {
      toast.error(`${res.message || 'Registration failed'}`)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC]">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-sm space-y-4">

        <h1 className="text-xl font-semibold text-center">
          Create Account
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
          onClick={handleRegister}
          className="w-full bg-[#4A90E2] text-white py-3 rounded-lg"
        >
          Register
        </button>

        {/* 🔁 SWITCH */}
        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-500">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}