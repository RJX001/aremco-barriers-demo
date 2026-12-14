const POINTS = [
  {
    title: '40+ Years UK Manufacturing',
    detail: 'Fabricated in Cradley Heath, West Midlands',
  },
  {
    title: 'ISO 9001 & BS EN ISO 1461',
    detail: 'Certified quality & hot-dip galvanising',
  },
  {
    title: 'Supply Only or Installed',
    detail: 'Nationwide UK delivery & fitting teams',
  },
  {
    title: 'Bespoke Fabrication',
    detail: 'Custom spans, RAL powder coating & site drawings',
  },
]

export default function TrustStrip() {
  return (
    <section aria-label="Manufacturing credentials" className="border-y border-border bg-surface">
      <ul className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map((point, index) => (
          <li
            key={point.title}
            className={[
              'border-border px-6 py-5 lg:px-8 lg:py-6',
              index > 0 ? 'border-t sm:border-t-0' : '',
              index >= 2 ? 'sm:border-t lg:border-t-0' : '',
              index % 2 === 0 ? 'sm:border-r' : '',
              index < 3 ? 'lg:border-r' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="flex gap-3">
              <span className="mt-0.5 h-9 w-1 shrink-0 bg-brand" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold tracking-tight text-charcoal">{point.title}</p>
                <p className="mt-1 text-sm leading-snug text-body">{point.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
