'use client'

import { useEffect, useState } from 'react'

interface Booking {
  id: string
  name: string
  email: string
  phone: string | null
  room: string
  checkIn: string
  checkOut: string
  guests: number
  message: string | null
  status: string
  createdAt: string
}

const STATUS_STYLES: Record<string, string> = {
  pending: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  confirmed: 'border-teal-500/40 bg-teal-500/10 text-teal-300',
  cancelled: 'border-red-500/40 bg-red-500/10 text-red-300',
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/bookings')
      .then((r) => r.json())
      .then((d) => {
        if (d.error) throw new Error(d.error)
        setBookings(d.bookings || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const revenue = bookings
    .filter((b) => b.status !== 'cancelled')
    .length

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-bg absolute inset-0 animate-grid-scroll opacity-30" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-400">CRM</p>
        <h1 className="mb-8 text-4xl font-bold">Bookings dashboard</h1>

        <div className="mb-10 grid gap-5 sm:grid-cols-3">
          {[
            { label: 'Total requests', value: bookings.length },
            { label: 'Active', value: revenue },
            { label: 'Pending', value: bookings.filter((b) => b.status === 'pending').length },
          ].map((s) => (
            <div key={s.label} className="glass rounded-xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">{s.label}</p>
              <p className="mt-2 text-3xl font-bold text-teal-400">{s.value}</p>
            </div>
          ))}
        </div>

        {error && (
          <p className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
        )}

        {loading ? (
          <p className="text-slate-500">Loading…</p>
        ) : bookings.length === 0 ? (
          <div className="glass rounded-xl p-10 text-center text-slate-400">
            No booking requests yet.
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <article key={b.id} className="glass glass-hover rounded-xl p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-100">{b.name}</h2>
                    <p className="text-sm text-slate-400">{b.email}{b.phone ? ` · ${b.phone}` : ''}</p>
                  </div>
                  <span className={`rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase ${STATUS_STYLES[b.status] || STATUS_STYLES.pending}`}>
                    {b.status}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-slate-500">Room</dt>
                    <dd className="text-slate-200">{b.room}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-slate-500">Check-in</dt>
                    <dd className="text-slate-200">{new Date(b.checkIn).toLocaleDateString('en-ZA')}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-slate-500">Check-out</dt>
                    <dd className="text-slate-200">{new Date(b.checkOut).toLocaleDateString('en-ZA')}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-slate-500">Guests</dt>
                    <dd className="text-slate-200">{b.guests}</dd>
                  </div>
                </dl>

                {b.message && (
                  <p className="mt-4 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                    {b.message}
                  </p>
                )}

                <p className="mt-4 font-mono text-[11px] text-slate-600">
                  {b.id} · received {new Date(b.createdAt).toLocaleString('en-ZA')}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}