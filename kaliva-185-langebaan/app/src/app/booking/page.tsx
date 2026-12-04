'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const ROOMS = [
  'The Lagoon Suite',
  'The Dune Rooms',
  'The Family Villa',
  'The Entire Property',
]

export default function BookingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const fd = new FormData(e.currentTarget)
    const payload = {
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      room: fd.get('room'),
      checkIn: fd.get('checkIn'),
      checkOut: fd.get('checkOut'),
      guests: Number(fd.get('guests')),
      message: fd.get('message'),
    }

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed.')
      router.push(`/confirmation?id=${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-bg absolute inset-0 animate-grid-scroll opacity-40" />
      <div className="glow-orb left-1/3 top-0 h-72 w-72 bg-teal-500/15" />

      <div className="relative mx-auto max-w-2xl px-6 py-20">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-400">Reservations</p>
        <h1 className="mb-2 text-4xl font-bold">Request a quote</h1>
        <p className="mb-10 text-slate-400">
          Tell us your dates and we will confirm availability and rates within 12 hours.
        </p>

        <form onSubmit={onSubmit} className="glass rounded-xl p-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Full name</label>
              <input name="name" required className="input-neon" placeholder="Jane Smith" />
            </div>
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Email</label>
              <input name="email" type="email" required className="input-neon" placeholder="jane@example.com" />
            </div>
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Phone</label>
              <input name="phone" className="input-neon" placeholder="+27 ..." />
            </div>
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Guests</label>
              <input name="guests" type="number" min="1" max="10" defaultValue={2} required className="input-neon" />
            </div>
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Accommodation</label>
              <select name="room" required className="input-neon" defaultValue="">
                <option value="" disabled>Select…</option>
                {ROOMS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Check-in</label>
                <input name="checkIn" type="date" required className="input-neon" />
              </div>
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Check-out</label>
                <input name="checkOut" type="date" required className="input-neon" />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400">Anything we should know?</label>
            <textarea name="message" rows={3} className="input-neon" placeholder="Special occasions, accessibility needs, late arrival…" />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-neon w-full">
            {loading ? 'Sending…' : 'Send request'}
          </button>
        </form>
      </div>
    </main>
  )
}