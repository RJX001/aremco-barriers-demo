import { useApp } from '../../context/AppContext.jsx'
import ProductImage from '../products/ProductImage.jsx'

const HIGHLIGHTS = [
  {
    categoryId: 'height-barriers',
    name: 'Height Restriction Barriers',
    summary: 'Single-leaf, double-leaf & fixed overhead barriers',
    image: '/images/cat-height-barriers.jpg',
  },
  {
    categoryId: 'combination-barriers',
    name: 'Combination Barriers',
    summary: 'Overhead height restrictor + lower lockable swing gate',
    image: '/images/cat-combination-barriers.jpg',
  },
  {
    categoryId: 'swing-gates',
    name: 'Manual Swing Gates',
    summary: 'Single & double-leaf commercial access gates up to 14m',
    image: '/images/cat-swing-gates.jpg',
  },
  {
    categoryId: 'removable-bollards',
    name: 'Removable Bollards',
    summary: 'Square, round & anti-ram lift-out security posts',
    image: '/images/cat-removable-bollards.jpg',
  },
  {
    categoryId: 'telescopic-fixed-bollards',
    name: 'Telescopic & Fixed Bollards',
    summary: 'Retractable, anti-ram static & stainless steel posts',
    image: '/images/cat-telescopic-bollards.jpg',
  },
  {
    categoryId: 'armco-crash-barriers',
    name: 'Armco Crash Barriers',
    summary: '3.2m W-beams, RSJ/Z-posts, corners & pedestrian ends',
    image: '/images/cat-armco-barriers.png',
  },
  {
    categoryId: 'impact-protection',
    name: 'Custom Impact Protection',
    summary: 'Hoop barriers, warehouse column guards & wheel guides',
    image: '/images/cat-impact-protection.jpg',
  },
  {
    categoryId: 'cycle-stands',
    name: 'Cycle Stands & Site Furniture',
    summary: 'Sheffield stands, toast racks & recycled plastic posts',
    image: '/images/cat-cycle-stands.png',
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
              className="flex h-full flex-col overflow-hidden border border-border bg-white text-left transition-colors hover:border-charcoal/35"
            >
              <ProductImage
                src={item.image}
                alt=""
                className="h-36 w-full object-cover bg-canvas"
              />
              <span className="px-5 pt-4 text-[11px] font-semibold tracking-[0.14em] text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-3 px-5 text-base font-bold tracking-tight text-charcoal">
                {item.name}
              </span>
              <span className="mt-2 flex-1 px-5 text-sm leading-relaxed text-body">{item.summary}</span>
              <span className="mt-4 px-5 pb-5 text-xs font-semibold tracking-[0.06em] text-charcoal uppercase">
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
