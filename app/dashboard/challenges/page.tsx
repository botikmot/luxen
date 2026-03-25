'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function ChallengePage() {
  const [completed, setCompleted] = useState(false)
  const [note, setNote] = useState("")

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-semibold">🔥 Today’s Challenge</h1>
          <p className="text-sm text-gray-500">
            Small actions create big growth
          </p>
        </div>

        {/* ACTIVE CHALLENGE */}
        <Card className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-md border">
          <CardContent className="p-6 space-y-5">

            <div className="space-y-2">
              <p className="text-xs text-gray-500">Your mission</p>
              <h2 className="text-lg font-semibold text-gray-900">
                Help someone without expecting anything in return
              </h2>
            </div>

            {/* PROGRESS */}
            <div className="space-y-2">
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className={`h-2 rounded-full transition-all ${
                    completed ? "w-full bg-green-500" : "w-1/3 bg-gray-400"
                  }`}
                />
              </div>
              <p className="text-xs text-gray-500">
                {completed ? "Completed 🎉" : "In progress"}
              </p>
            </div>

            {/* ACTION */}
            <Button
              onClick={() => setCompleted(true)}
              disabled={completed}
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl active:scale-95"
            >
              {completed ? "✅ Completed" : "Mark as Done"}
            </Button>

          </CardContent>
        </Card>

        {/* REFLECTION / NOTE */}
        <Card className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm border">
          <CardContent className="p-6 space-y-4">

            <h3 className="text-sm font-semibold text-gray-700">
              📝 Reflect on your experience
            </h3>

            <Textarea
              placeholder="What did you learn today?"
              className="resize-none"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <Button className="w-full bg-gray-900 text-white rounded-xl active:scale-95">
              Save Reflection
            </Button>

          </CardContent>
        </Card>

        {/* PAST CHALLENGES */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-500">
            Past Challenges
          </h3>

          {[1, 2, 3].map((item) => (
            <Card
              key={item}
              className="rounded-xl bg-white border shadow-sm hover:shadow-md transition"
            >
              <CardContent className="p-4 flex justify-between items-center">

                <div>
                  <p className="text-sm font-medium">
                    Helped a stranger
                  </p>
                  <p className="text-xs text-gray-400">
                    Completed yesterday
                  </p>
                </div>

                <span className="text-green-500 text-sm font-semibold">
                  ✅ Done
                </span>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </main>
  )
}