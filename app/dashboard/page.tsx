'use client'

import { useEffect, useState } from 'react'
import { apiFetch } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const userRes = await apiFetch('/users/me')
    setUser(userRes)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* 🌅 DAILY MESSAGE */}
      <Card className="rounded-2xl">
        <CardContent className="p-5 space-y-3">
          <h2 className="text-lg font-semibold">
            🌅 Good Morning{user?.email ? `, ${user.email}` : ''}
          </h2>

          <p className="italic text-gray-700">
            “Be kind and compassionate...”
          </p>

          <p className="text-sm text-gray-500">
            — Ephesians 4:32
          </p>

          <Button variant="secondary" className="w-full">
            Reflect
          </Button>
        </CardContent>
      </Card>

      {/* 🎯 CHALLENGE */}
      <Card className="rounded-2xl">
        <CardContent className="p-5 space-y-3">
          <h2 className="font-semibold">
            🔥 Today’s Challenge
          </h2>

          <p>Do one act of kindness</p>

          <div className="flex gap-2">
            <Button className="flex-1">Mark as Done</Button>
            <Button variant="outline" className="flex-1">
              Add Note
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 📰 FEED */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-2">
          Community Activity
        </h3>

        <Card className="rounded-2xl">
          <CardContent className="p-4 space-y-3">
            <p className="font-medium text-sm">
              👤 Maria completed a challenge
            </p>

            <p className="text-gray-600 text-sm">
              “Helped my neighbor today”
            </p>

            <div className="flex gap-2">
              <Button size="sm" variant="ghost">
                ❤️ Encourage
              </Button>
              <Button size="sm" variant="ghost">
                💬 Comment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}