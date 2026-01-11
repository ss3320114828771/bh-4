'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // API call will go here
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 text-white">
      <div className="w-full max-w-4xl bg-gray-900 rounded-2xl border border-gray-700 grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-indigo-600 to-green-600 p-8">
          <Image
            src="/pa.jpeg"   // "/pa.jpeg"
            alt="pa.jpeg"
            width={400}
            height={400}
            className="object-contain"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="p-8 sm:p-10">
          <h1 className="text-3xl font-bold text-center text-green-400 mb-4">
            Forgot Password
          </h1>

          <p className="text-center text-gray-400 mb-8">
            Enter your email address and we’ll send you a password reset link.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 focus:outline-none focus:border-green-500"
              />

              <button
                type="submit"
                className="w-full py-3 bg-green-600 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Send Reset Link
              </button>
            </form>
          ) : (
            <div className="text-center text-green-400 font-medium">
              Password reset link has been sent to your email.
            </div>
          )}

          <div className="mt-6 text-center">
            <a
              href="/login"
              className="text-sm text-green-400 hover:underline"
            >
              Back to Login
            </a>
          </div>
        </div>

      </div>
    </main>
  )
}