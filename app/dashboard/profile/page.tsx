'use client'

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { getCurrentUser } from "@/services/auth"
import { getStreak } from "@/services/dashboardService"
import { Pencil, X, UploadCloud } from "lucide-react"
import EditProfileModal from "@/components/profile/EditProfileModal"

export default function ProfilePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null)
  const [editOpen, setEditOpen] = useState(false)
  //const [tab, setTab] = useState("posts")
  const [streak, setStreak] = useState(0)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const load = async () => {
      const userRes = await getCurrentUser()
      setUser(userRes?.profile)
      setEmail(userRes?.email ?? '')

      const res = await getStreak()
      const json = await res.json()
      setStreak(json.streak)
    }

    load()
  }, [])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleUpdate = (updatedUser: any) => {
    setUser(updatedUser) // refresh profile data immediately
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* HEADER */}
      <Card className="bg-white/80 backdrop-blur-sm rounded-2xl">
        <CardContent className="p-6 flex items-center gap-4">

          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
            {user?.avatar_url ? (
                <Image 
                src={user.avatar_url}
                alt={user.name || "User"}
                width={70}
                height={70}
                className="object-cover w-full h-full"
                />
            ) : (
                <div className="w-full h-full bg-gray-300" />
            )}
            </div>

          <div className="flex-1">
            <h1 className="font-semibold text-lg">{user?.name}</h1>
            <p className="text-sm text-gray-500">{email}</p>
          </div>

            <Button
                size="icon"
                variant="ghost"
                onClick={() => setEditOpen(true)}
                className="rounded-full hover:bg-gray-100 cursor-pointer"
            >
                <Pencil className="w-4 h-4 text-gray-600" />
            </Button>

        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4">

          <Card className="rounded-xl bg-white border shadow-sm text-center">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">🔥 Streak</p>
              <p className="text-xl font-bold">{streak}</p>
            </CardContent>
          </Card>

          <Card className="rounded-xl bg-white border shadow-sm text-center">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">📝 Posts</p>
              <p className="text-xl font-bold">12</p>
            </CardContent>
          </Card>

          <Card className="rounded-xl bg-white border shadow-sm text-center">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">🎯 Challenges</p>
              <p className="text-xl font-bold">8</p>
            </CardContent>
          </Card>

        </div>

        {/* 🧠 RECENT ACTIVITY */}
        <Card className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm border">
          <CardContent className="p-6 space-y-4">

            <h3 className="text-sm font-semibold text-gray-700">
              🧠 Recent Activity
            </h3>

            {[1,2,3].map((item) => (
              <div key={item} className="flex justify-between items-center border-b pb-2 last:border-0">

                <div>
                  <p className="text-sm font-medium">
                    Shared a reflection
                  </p>
                  <p className="text-xs text-gray-400">
                    2 hours ago
                  </p>
                </div>

                <span className="text-xs text-gray-500">
                  🧠 Reflection
                </span>

              </div>
            ))}

          </CardContent>
        </Card>

        {/* 📝 ABOUT */}
        <Card className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm border">
          <CardContent className="p-6 space-y-3">

            <h3 className="text-sm font-semibold text-gray-700">
              About
            </h3>

            <p className="text-sm text-gray-600">
              Growing every day. Focused on building discipline, consistency, and purpose.
            </p>

          </CardContent>
        </Card>

      {/* EDIT MODAL */}
        <EditProfileModal
            user={user}
            isOpen={editOpen}
            onClose={() => setEditOpen(false)}
            onUpdate={handleUpdate}
        />

    </div>
  )
}