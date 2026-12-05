import Link from 'next/link'

const PROPERTIES = [
  {
    name: 'The Lagoon Suite',
    sleeps: 2,
    rate: 'from R1,750 / night',
    features: ['King bed', 'Private deck', 'Lagoon view', 'Rain shower'],
    blurb: 'Floor-to-ceiling sliding doors open onto a private deck overlooking the lagoon.',
  },
  {
    name: 'The Dune Rooms',
    sleeps: 2,
    rate: 'from R1,350 / night',
    features: ['Queen bed', 'Courtyard access', 'Walk-in shower', 'Smart TV'],
    blurb: 'Two quiet rooms arranged around a shared courtyard garden.',
  },
  {
    name: 'The Family Villa',
    sleeps: 6,
    rate: 'from R3,200 / night',
    features: ['3 bedrooms', 'Full kitchen', 'Private braai', 'Double garage'],
    blurb: 'Open-plan living, private braai area and space for the whole family.',
  },
  {
    name: 'The Entire Property',
    sleeps: 10,
    rate: 'from R6,400 / night',
    features: ['Exclusive use', 'All rooms', '3-night minimum', 'Group friendly'],
    blurb: 'The whole property for retreats, celebrations and exclusive-use stays.',
  },
]

export function PropertiesSection() {
  return (
    <section id="properties" className="relative border-t border-white/5 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-400">Accommodation</p>
          <h2 className="text-3xl font-bold md:text-4xl">Four ways to stay</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROPERTIES.map((p) => (
            <article key={p.name} className="glass glass-hover rounded-xl p-7">
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="text-xl font-semibold text-slate-100">{p.name}</h3>
                <span className="font-mono text-xs text-purple-400">sleeps {p.sleeps}</span>
              </div>
              <p className="mb-4 text-sm text-slate-400">{p.blurb}</p>
              <ul className="mb-5 flex flex-wrap gap-2">
                {p.features.map((f) => (
                  <li key={f} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-teal-300">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-slate-300">{p.rate}</span>
                <Link href="/booking" className="text-sm font-semibold text-teal-400 hover:text-teal-300">
                  Request quote →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}