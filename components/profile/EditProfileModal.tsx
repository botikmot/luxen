'use client'

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Loader2, X, UploadCloud } from "lucide-react"
import { updateProfile } from "@/services/profileService"

interface EditProfileModalProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any
  isOpen: boolean
  onClose: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (updatedUser: any) => void
}

export default function EditProfileModal({ user, isOpen, onClose, onUpdate }: EditProfileModalProps) {
  const [name, setName] = useState(user?.name || "")
  const [username, setUsername] = useState(user?.username || "")
  const [bio, setBio] = useState(user?.bio || "")
  const [focus, setFocus] = useState(user?.focus || "")
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(user?.avatar_url || null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setName(user?.name || "")
    setUsername(user?.username || "")
    setBio(user?.bio || "")
    setFocus(user?.focus || "")
    setPreview(user?.avatar_url || null)
  }, [user])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAvatarFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      let avatarUrl = user?.avatar_url

      if (avatarFile) {
        const formData = new FormData()
        formData.append("file", avatarFile)
        formData.append("previous_avatar_url", user.avatar_url || "")

        const res = await fetch("/api/upload", { method: "POST", body: formData })
        const data = await res.json()

        if (!res.ok) {
            // Throw using the API's error message
            throw new Error(data.error || "Upload failed")
        }  
        avatarUrl = data.url
      }

      const updates = { name, username, bio, focus, avatar_url: avatarUrl }
      await updateProfile(updates)

      toast.success("Profile updated successfully 🎉")
      onUpdate({ ...user, ...updates })
      onClose()

    } catch (err: unknown) {
      console.log(err)
      let message = "Something went wrong"

        if (err instanceof Error) {
            message = err.message
        }

        toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 space-y-6 animate-in fade-in zoom-in-95">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Edit Profile</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500 hover:text-gray-800" />
          </button>
        </div>

        {/* Avatar Upload */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200">
            {preview && <Image src={preview} width={64} height={64} alt="avatar" className="w-full h-full object-cover" />}
          </div>
          <label className="flex items-center gap-2 text-sm cursor-pointer text-gray-600 hover:text-gray-900">
            <UploadCloud className="w-4 h-4" />
            Upload Photo
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
        </div>

        {/* Inputs */}
        <div className="space-y-4">

        <div>
          <label className="text-xs text-gray-500">Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 border rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-gray-500">Username</label>
          <input
            placeholder="@yourname"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mt-1 border rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-gray-500">Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell something about yourself..."
            className="w-full mt-1 border rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div>
          <label className="text-xs text-gray-500">Focus Area</label>
          <input
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            placeholder="e.g. Discipline, Fitness, Mindset"
            className="w-full mt-1 border rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

      </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button onClick={handleSave} disabled={loading} className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Saving..." : "Save Changes"}
          </Button>
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
        </div>

      </div>
    </div>
  )
}