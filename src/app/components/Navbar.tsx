'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full bg-black border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO + PROFILE PIC */}
        <div className="flex items-center gap-3">
          <Image
            src="/profile.png"
            alt="Profile"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <span className="text-white font-semibold text-lg">
            ProWeb
          </span>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-300 hover:text-green-400">
            Home
          </Link>

          <Link href="/info" className="text-gray-300 hover:text-green-400">
            Info Detail
          </Link>

          <Link href="/login" className="text-gray-300 hover:text-green-400">
            Login
          </Link>

          <Link
            href="/forgot-password"
            className="text-gray-300 hover:text-green-400"
          >
            Forgot Password
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-xl"
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-4 py-4 space-y-4">
          <Link href="/" className="block text-gray-300 hover:text-green-400">
            Home
          </Link>
          <Link href="/info" className="block text-gray-300 hover:text-green-400">
            Info Detail
          </Link>
          <Link href="/login" className="block text-gray-300 hover:text-green-400">
            Login
          </Link>
          <Link
            href="/forgot-password"
            className="block text-gray-300 hover:text-green-400"
          >
            Forgot Password
          </Link>
        </div>
      )}
    </header>
  )
}