'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { register } from "../../services/auth"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleRegister = async () => {
    setLoading(true)
    setError("")
    try {
      await register(email, password, name)
      router.push("/login")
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
      <h1 className="text-xl font-bold mb-4">Register</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <Input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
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
        onClick={handleRegister}
        disabled={loading}
        className="w-full cursor-pointer bg-green-500 text-white py-2 rounded hover:bg-green-600"
      >
        {loading ? "Registering..." : "Register"}
      </Button>
      <p className="text-sm text-center mt-4">
        Already have an account?{" "}
        <a href="/login" className="text-blue-600 underline">
        Login here
        </a>
      </p>
    </div>
  )
}