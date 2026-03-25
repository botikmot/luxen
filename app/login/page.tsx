'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { login } from "../../services/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = async () => {
    setLoading(true)
    setError("")
    try {
      await login(email, password)
      router.push("/dashboard")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded">
        <div className="flex justify-center">
            <Link href="/">
                <Image 
                    src="/lena.png"
                    alt='Lena logo'
                    width={100}
                    height={50}
                    style={{ width: '100px', height: 'auto' }}
                />
            </Link>
        </div>
      <h1 className="text-xl font-bold mb-4">Login</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <Button
        onClick={handleLogin}
        disabled={loading}
        className="w-full cursor-pointer bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Logging in..." : "Login"}
      </Button>
      <p className="text-sm text-center mt-4">
          No account?{" "}
          <a href="/register" className="text-blue-600 underline">
            Register here
          </a>
        </p>
    </div>
  )
}