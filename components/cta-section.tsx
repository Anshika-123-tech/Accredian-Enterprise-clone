'use client'

import { useState } from 'react'

export default function CTASection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'Failed to submit')
        return
      }

      alert("Thanks! We will contact you soon.")

      setName('')
      setEmail('')
    } catch (error) {
      console.error(error)
      alert('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="cta" className="py-16 px-6 bg-[#002970] text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          Get Started with Accredian Enterprise
        </h2>
        <p className="mb-8 text-gray-200">
          Join leading organizations using our platform.
        </p>

        <form
          onSubmit={onSubmit}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-3 rounded-md text-white bg-white/10 placeholder:text-gray-300 border border-white/20 focus:border-white/40 focus:outline-none w-full"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-md text-white bg-white/10 placeholder:text-gray-300 border border-white/20 focus:border-white/40 focus:outline-none w-full"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-[#00A2FF] px-6 py-3 rounded-md hover:bg-blue-500 transition"
          >
            {loading ? 'Submitting...' : 'Get Started'}
          </button>
        </form>
      </div>
    </section>
  )
}