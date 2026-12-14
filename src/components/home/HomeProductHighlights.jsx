import { useApp } from '../../context/AppContext.jsx'

const HIGHLIGHTS = [
  {
    categoryId: 'height-barriers',
    name: 'Height Restriction Barriers',
    summary: 'Single-leaf, double-leaf & fixed overhead barriers',
  },
  {
    categoryId: 'combination-barriers',
    name: 'Combination Barriers',
    summary: 'Overhead height restrictor + lower lockable swing gate',
  },
  {
    categoryId: 'swing-gates',
    name: 'Manual Swing Gates',
    summary: 'Single & double-leaf commercial access gates up to 14m',
  },
  {
    categoryId: 'removable-bollards',
    name: 'Removable Bollards',
    summary: 'Square, round & anti-ram lift-out security posts',
  },
  {
    categoryId: 'telescopic-fixed-bollards',
    name: 'Telescopic & Fixed Bollards',
    summary: 'Retractable, anti-ram static & stainless steel posts',
  },
  {
    categoryId: 'armco-crash-barriers',
    name: 'Armco Crash Barriers',
    summary: '3.2m W-beams, RSJ/Z-posts, corners & pedestrian ends',
  },
  {
    categoryId: 'impact-protection',
    name: 'Custom Impact Protection',
    summary: 'Hoop barriers, warehouse column guards & wheel guides',
  },
  {
    categoryId: 'cycle-stands',
    name: 'Cycle Stands & Site Furniture',
    summary: 'Sheffield stands, toast racks & recycled plastic posts',
  },
]

export default function HomeProductHighlights() {
  const { navigateTo } = useApp()

  function openCatalogue(category) {
    navigateTo({ view: 'products', category })
  }

  return (
    <section className="bg-canvas py-16 lg:py-20" aria-labelledby="product-highlights-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Our product range
            </p>
            <h2
              id="product-highlights-heading"
              className="mt-3 text-3xl font-bold text-charcoal lg:text-[2.15rem]"
            >
              Built for Heavy-Duty Commercial &amp; Public Sites
            </h2>
          </div>
          <button
            type="button"
            className="shrink-0 text-left text-sm font-semibold text-charcoal underline-offset-4 hover:underline"
            onClick={() => openCatalogue('all')}
          >
            View All 30+ Products &amp; Categories →
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <button
              key={item.categoryId}
              type="button"
              onClick={() => openCatalogue(item.categoryId)}
              className="flex h-full flex-col border border-border bg-white p-5 text-left transition-colors hover:border-charcoal/35"
            >
              <span className="text-[11px] font-semibold tracking-[0.14em] text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-3 text-base font-bold tracking-tight text-charcoal">
                {item.name}
              </span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-body">{item.summary}</span>
              <span className="mt-4 text-xs font-semibold tracking-[0.06em] text-charcoal uppercase">
                View range →
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button type="button" className="btn-brand" onClick={() => openCatalogue('all')}>
            View All 30+ Products &amp; Categories →
          </button>
        </div>
      </div>
    </section>
  )
}
