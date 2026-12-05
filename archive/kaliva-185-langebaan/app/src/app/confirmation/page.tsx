import Link from 'next/link'

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: { id?: string }
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="grid-bg absolute inset-0 animate-grid-scroll opacity-40" />
      <div className="glow-orb left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-teal-500/20" />

      <div className="glass relative w-full max-w-lg rounded-xl p-10 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-teal-500/50 bg-teal-500/10 text-2xl text-teal-400">
          ✓
        </div>
        <h1 className="mb-3 text-3xl font-bold">Request received</h1>
        <p className="mb-6 text-slate-400">
          Thank you. Our reservations team will confirm availability and rates within 12 hours
          (07:00–21:00 SAST).
        </p>

        {searchParams.id && (
          <p className="mb-8 inline-block rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-slate-400">
            Reference: {searchParams.id}
          </p>
        )}

        <div className="flex flex-col gap-3">
          <Link href="/" className="btn-neon w-full">Back to home</Link>
          <Link href="/dashboard" className="btn-outline w-full">Chat with the concierge</Link>
        </div>
      </div>
    </main>
  )
}