'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getCurrentUser } from '@/services/auth'
import { markAsDone, addNote, getStreak } from '@/services/dashboardService'
import Timeline from '@/components/dashboard/Timeline'
import Image from 'next/image'

export default function DashboardPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>(null)
  const [completed, setCompleted] = useState(false)
  const [modalType, setModalType] = useState<"reflection" | "note" | null>(null)
  const [inputValue, setInputValue] = useState("")
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [coach, setCoach] = useState("")
  const [streak, setStreak] = useState(0)
  const [reflection, setReflection] = useState("")
  const [logId, setLogId] = useState("")
  const [spiritual, setSpiritual] = useState(false)

  useEffect(() => {
    const loadUser = async () => {
      const userRes = await getCurrentUser()
      const userData = userRes?.profile ?? {}

      setSpiritual(userRes?.onboarding?.include_spiritual)

      const aiRes = await fetch(`/api/generate?user_id=${userRes?.id}`)
      const aiJson = await aiRes.json()
      console.log('userData:', userRes)
      console.log('aiJson:', aiJson)
      setCompleted(aiJson?.completed)
      setCoach(aiJson.ai_feedback)
      setReflection(aiJson.reflection)
      setData(aiJson)
      setLogId(aiJson.id)
      setUser(userData)
      console.log('spiritual:', spiritual)
    }

    loadUser()
  }, [spiritual])

  useEffect(() => {
    const loadStreak = async () => {
      const res = await getStreak()
      const json = await res.json()
      setStreak(json.streak)
    }

    loadStreak()
  }, [])

  const handleMarkDone = async () => {
    if(!logId) return

    const res = await markAsDone(logId)
    if (res.ok) setCompleted(true)
  }

  const addReflectionAndNote = async () => {
    let res

    if(!logId) return

    console.log('ref_id::', logId)
    if (modalType === "reflection") {
      setFeedbackLoading(true)
      setReflection(inputValue)
      setModalType(null)

      res = await fetch("/api/add-reflection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          log_id: logId,
          reflection: inputValue,
        }),
      })

      const json = await res.json()
      setCoach(json.feedback)
      setFeedbackLoading(false)
    } else {
      res = await addNote(logId, inputValue)
    }

    if (res.ok) {
      setModalType(null)
      setInputValue("")
    }
  }

  const verse =
    typeof data?.verse === "string"
      ? JSON.parse(data.verse)
      : data?.verse;

  const getGreeting = () => {
    const hour = new Date().getHours()

    if (hour >= 5 && hour < 12) {
      return "Good morning"
    } else if (hour >= 12 && hour < 17) {
      return "Good afternoon"
    } else if (hour >= 17 && hour < 21) {
      return "Good evening"
    } else {
      return "Good evening"
    }
  }

  const getSubMessage = () => {
    const hour = new Date().getHours()

    if (hour >= 5 && hour < 12) {
      return "Start your day with peace."
    } else if (hour >= 12 && hour < 17) {
      return "You still have time to do today’s challenge."
    } else if (hour >= 17 && hour < 21) {
      return "Take a moment to reflect."
    } else {
      return "Slow down and recharge."
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">

          {/* HEADER */}
          <div>
            <h1 className="text-2xl font-semibold">
              {getGreeting()}
              {user?.name ? `, ${user.name}` : ''} 👋
            </h1>
            <p className="text-sm text-gray-500">
              {getSubMessage()}
            </p>
          </div>

          {/* REFLECT CARD */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-5">

              <div>
                <p className="text-xs text-gray-500 mb-1">💡 Daily Message</p>

                {!data ? (
                  // 🔥 SKELETON LOADER
                  <div className="space-y-2 animate-pulse mt-2">
                    <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                    <div className="h-4 w-full bg-gray-200 rounded"></div>
                    <div className="h-4 w-5/6 bg-gray-200 rounded"></div>

                    {spiritual && (
                      <div className="flex justify-end mt-3">
                        <div className="space-y-2 w-1/2">
                          <div className="h-3 w-full bg-gray-200 rounded"></div>
                          <div className="h-2 w-2/3 bg-gray-200 rounded ml-auto"></div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // ✅ ACTUAL CONTENT
                  <>
                    <p className="text-base font-medium text-gray-900 leading-relaxed mb-2">
                      {data.message}
                    </p>

                    {spiritual && (
                      <div className="flex justify-end">
                        <div>
                          <p className="text-xs text-gray-700 text-right pb-2">
                            — {verse?.text}
                          </p>
                          <p className="text-[10px] text-gray-400 text-right">
                            — {verse?.reference}
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {data?.question && (
                <p className="text-sm text-gray-600 italic">
                  {data.question}
                </p>
              )}

              {/* CHAT STYLE */}
              {reflection && (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
                      {user?.avatar_url ? (
                        <Image 
                          src={user.avatar_url}
                          alt={user.name || "User"}
                          width={30}
                          height={30}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-300" />
                      )}
                    </div>
                    <div className="bg-gray-100 px-3 py-2 rounded-2xl text-sm">
                      {reflection}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    
                    <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
                        <Image 
                          src="/lena_logo.png"
                          alt="Rena"
                          width={30}
                          height={30}
                          className="object-cover w-full h-full"
                        />
                    </div>
                    
                    <div className={`bg-blue-50 px-3 py-2 rounded-2xl ${feedbackLoading ? "animate-pulse" : ''} text-sm`}>
                      {feedbackLoading ? "Thinking..." : coach}
                    </div>
                  </div>
                </div>
              )}

              {data && (
                <div className='flex justify-end'>
                  <Button
                    disabled={feedbackLoading}
                    onClick={() => setModalType("reflection")}
                    className="w-fit px-12 py-2 rounded-xl bg-[#9b6de5] hover:bg-[#492584] cursor-pointer text-white"
                  >
                    Reflect
                  </Button>
                </div>
              )}
              
            </CardContent>
          </Card>

          {/* CHALLENGE */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-5">

              <div>
                <p className="text-xs text-gray-500">🔥 Today’s Challenge</p>

                {!data ? (
                  // 🔥 SKELETON LOADER
                  <div className="space-y-2 animate-pulse mt-2">
                    <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                    <div className="h-4 w-full bg-gray-200 rounded"></div>
                  </div>
                ) : (
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    {data?.challenge || "Do one act of kindness"}
                  </p>
                )}
              </div>

              {data && (
                <div className="flex gap-2">
                  <Button
                    onClick={handleMarkDone}
                    disabled={completed}
                    className="flex-1 bg-green-600 hover:bg-green-700 cursor-pointer"
                  >
                    {completed ? "Completed" : "Mark as done"}
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setModalType("note")}
                    className="flex-1 cursor-pointer"
                  >
                    Add Note
                  </Button>
                </div>
              )}

            </CardContent>
          </Card>

          {/* FEED */}
          {/* <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500">
              Community Activity
            </h3>

            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4">

                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full" />

                  <div>
                    <p className="text-sm font-medium">Maria</p>
                    <p className="text-xs text-gray-500">
                      completed a challenge
                    </p>

                    <p className="text-sm mt-1">
                      “Helped my neighbor today”
                    </p>

                    <div className="flex gap-4 mt-2 text-xs text-gray-500">
                      <button>❤️ Encourage</button>
                      <button>💬 Comment</button>
                    </div>
                  </div>
                </div>

              </CardContent>
            </Card>
          </div> */}

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          <Card className="rounded-2xl shadow-sm sticky top-6">
            <CardContent className="p-5 space-y-5">

              {streak > 0 && (
                <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-2xl p-4 text-center shadow-lg">
                  <p className="text-xs opacity-90">🔥 Current Streak</p>
                  <p className="text-2xl font-bold">{streak} {streak > 1 ? ' days' : ' day'}</p>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold mb-3">
                  📖 Your Journey
                </h3>
                <Timeline />
              </div>

            </CardContent>
          </Card>

        </div>
      </div>

      {/* MODAL */}
      {modalType && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">

            <h3 className="font-semibold">
              {modalType === "reflection" ? "Reflect" : "Add Note"}
            </h3>

            <textarea
              className="w-full border p-3 rounded-xl"
              placeholder="Write here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />

            <div className="flex gap-2">
              <Button
                onClick={addReflectionAndNote}
                className="flex-1 bg-gray-900 text-white"
              >
                Save
              </Button>

              <Button
                onClick={() => setModalType(null)}
                className="flex-1 border"
              >
                Cancel
              </Button>
            </div>

          </div>
        </div>
      )}
    </main>
  )
}