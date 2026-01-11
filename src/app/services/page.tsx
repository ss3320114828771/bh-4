'use client'

import Image from 'next/image'

export default function InfoPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-16">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-green-400">
            About Our Platform
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            We build professional, scalable, and intelligent web solutions using
            modern technologies like AI, React, and Next.js.
          </p>
        </div>

        {/* INFO SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/sajid.jpeg"   // place image in /public/profile.png
              alt="Profile Image"
              width={350}
              height={350}
              className="rounded-2xl object-cover border border-gray-700"
            />
          </div>

          {/* DETAILS */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-red-500">
              Who We Are
            </h2>

            <p className="text-gray-300 leading-relaxed">
              We are a team of professional developers focused on building
              high-quality AI-powered web applications. Our mission is to deliver
              fast, secure, and scalable digital products.
            </p>

            <ul className="space-y-3 text-gray-300">
              <li>✔ 5+ Years Experience</li>
              <li>✔ AI & SaaS Solutions</li>
              <li>✔ Responsive & Secure Apps</li>
              <li>✔ Clean & Maintainable Code</li>
            </ul>

            <div className="flex gap-4 pt-4">
              <a
                href="/contact"
                className="px-6 py-3 bg-green-600 rounded-lg font-medium hover:bg-green-700 transition"
              >
                Contact Us
              </a>

              <a
                href="/services"
                className="px-6 py-3 border border-gray-600 rounded-lg hover:border-green-500 transition"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>

        {/* EXTRA INFO */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-gray-700 rounded-xl">
            <h3 className="text-3xl font-bold text-green-400">50+</h3>
            <p className="text-gray-400 mt-2">Projects Completed</p>
          </div>

          <div className="p-6 border border-gray-700 rounded-xl">
            <h3 className="text-3xl font-bold text-green-400">30+</h3>
            <p className="text-gray-400 mt-2">Happy Clients</p>
          </div>

          <div className="p-6 border border-gray-700 rounded-xl">
            <h3 className="text-3xl font-bold text-green-400">24/7</h3>
            <p className="text-gray-400 mt-2">Support Available</p>
          </div>
        </div>

      </div>
    </main>
  )
}