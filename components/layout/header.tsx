'use client'

import { Button } from "../ui/button"
import { logout } from "@/services/auth"
import { useRouter } from "next/navigation"

export default function Header() {
    const router = useRouter()

    const handleLogout = async () => {
        try {
            await logout()
            router.push("/")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Logout failed:", error.message)
        }
    }

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      
      <h2 className="font-semibold text-gray-700">
        Dashboard
      </h2>

      <div className="flex items-center gap-3">
        <Button
          onClick={handleLogout}
          className="cursor-pointer hover:bg-red-700 text-sm bg-red-500 text-white px-3 py-1 rounded-lg"
        >
          Logout
        </Button>
      </div>

    </header>
  )
}