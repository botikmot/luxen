'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] text-gray-800">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <Image
          src="/lena.png"
          alt='Lena logo'
          width={150}
          height={50}
          style={{ width: '150px', height: 'auto' }}
        />

        <div className="space-x-3">
          <Link href="/login">
            <Button variant="outline" className="px-4 cursor-pointer py-2 text-sm rounded-lg hover:text-[#4A90E2]">
              Login
            </Button>
          </Link>

          <Link href="/register">
            <Button className="px-4 py-2 cursor-pointer text-sm rounded-lg bg-[#4A90E2] text-white hover:opacity-90">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center px-6 py-20 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-[#9b6de5] font-bold leading-tight">
          Become Better,<br />One Day at a Time
        </h2>

        <p className="mt-4 text-gray-600 text-lg">
          A space to grow, reflect, and rise.  
          Join challenges, share kindness, and find your light again.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link href="/register">
            <Button className="px-6 py-3 cursor-pointer rounded-xl bg-[#4A90E2] text-white font-medium hover:opacity-90">
              Start Your Journey
            </Button>
          </Link>

          <Link href="/login">
            <Button variant="outline" className="px-6 py-3 cursor-pointer rounded-xl hover:text-[#4A90E2]">
              Login
            </Button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-16 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Daily Growth</h3>
          <p className="mt-2 text-sm text-gray-600">
            Track your progress and build better habits one step at a time.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">AI Encouragement</h3>
          <p className="mt-2 text-sm text-gray-600">
            Receive personalized support based on your mood and journey.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Positive Community</h3>
          <p className="mt-2 text-sm text-gray-600">
            Share your progress, inspire others, and grow together.
          </p>
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="text-center px-6 py-20 bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Start your transformation today
        </h2>

        <p className="mt-3 text-gray-600">
          Small steps lead to big changes.
        </p>

        <Link href="/register">
          <Button className="cursor-pointer mt-6 px-6 py-3 rounded-xl bg-[#6FCF97] text-white font-medium hover:opacity-90">
            Join rena
          </Button>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 py-6">
        © {new Date().getFullYear()} rena.life — Grow with purpose
      </footer>

    </main>
  )
}