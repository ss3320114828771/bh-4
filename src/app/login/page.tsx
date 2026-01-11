'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 text-white">
      <div className="w-full max-w-4xl bg-gray-900 rounded-2xl border border-gray-700 grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* LEFT SIDE IMAGE */}
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-green-600 to-indigo-600 p-8">
          <Image
            src="/sajid.jpeg"   // place image in /public/sajid.jpeg
            alt="Login Illustration"
            width={400}
            height={400}
            className="object-contain"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-8 sm:p-10">
          <h1 className="text-3xl font-bold text-center text-green-400 mb-6">
            Welcome Back
          </h1>

          <p className="text-center text-gray-400 mb-8">
            Login to your professional dashboard
          </p>

          <form className="space-y-5">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-green-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-green-500"
            />

            <button
              type="submit"
              className="w-full py-3 bg-green-600 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/forgot-password"
              className="text-sm text-green-400 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <p className="mt-6 text-center text-gray-400 text-sm">
            Don’t have an account?{' '}
            <a href="/register" className="text-green-400 hover:underline">
              Sign up
            </a>
          </p>
        </div>

      </div>
    </main>
  )
}