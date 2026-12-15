import { useEffect, useId, useMemo, useRef, useState } from 'react'
import productsData from '../../data/products-data.json'
import { useApp } from '../../context/AppContext.jsx'
import ProductSpecModal from './ProductSpecModal.jsx'
import ProductImage from './ProductImage.jsx'

const FINISH_FILTERS = [
  { id: 'all', label: 'All Finishes' },
  { id: 'Galvanised', label: 'Galvanised' },
  { id: 'Powder Coated', label: 'Powder Coated' },
  { id: 'Galvanised & Powder Coated', label: 'Galvanised & Powder Coated' },
  { id: 'Stainless / Recycled', label: 'Stainless / Recycled' },
]

const SORT_OPTIONS = [
  { id: 'catalogue', label: 'Default Category Order' },
  { id: 'name-asc', label: 'Name A–Z' },
  { id: 'name-desc', label: 'Name Z–A' },
]

const catalogueOrder = new Map(productsData.products.map((product, index) => [product.sku, index]))

function matchesSearch(product, query) {
  if (!query) return true
  const haystack = [
    product.sku,
    product.name,
    product.summary,
    product.category_name,
    product.material,
    product.finish,
    product.fixing,
    product.dimensions,
    product.options,
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query)
}

function sortProducts(products, sortId) {
  const next = [...products]
  if (sortId === 'name-asc') {
    next.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'))
  } else if (sortId === 'name-desc') {
    next.sort((a, b) => b.name.localeCompare(a.name, 'en-GB'))
  } else if (sortId === 'sku') {
    next.sort((a, b) => a.sku.localeCompare(b.sku, 'en-GB'))
  } else {
    next.sort((a, b) => (catalogueOrder.get(a.sku) ?? 0) - (catalogueOrder.get(b.sku) ?? 0))
  }
  return next
}

function ProductCard({ product, showCategory, justAdded, onOpenSpecs, onAdd }) {
  return (
    <article className="flex h-full flex-col overflow-hidden border border-border bg-white">
      <ProductImage
        src={product.image}
        alt=""
        className="h-40 w-full object-cover bg-canvas"
      />
      <div className="flex flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold tracking-[0.08em] text-muted">{product.sku}</p>
        <span className="mt-1 h-1 w-8 shrink-0 bg-brand" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug text-charcoal">{product.name}</h3>
      {showCategory ? <p className="mt-1 text-xs text-muted">{product.category_name}</p> : null}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{product.summary}</p>
      <dl className="mt-4 space-y-1.5 text-xs">
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 font-semibold uppercase tracking-[0.06em] text-muted">Finish</dt>
          <dd className="text-charcoal">{product.finish}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 font-semibold uppercase tracking-[0.06em] text-muted">Lead</dt>
          <dd className="text-body">{product.lead_time}</dd>
        </div>
      </dl>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="btn-outline-dark h-full px-2" onClick={() => onOpenSpecs(product)}>
          Full Specs
        </button>
        <button type="button" className="btn-brand h-full px-2" onClick={() => onAdd(product)}>
          Add to Quote
        </button>
      </div>
      {justAdded ? (
        <p className="mt-2 text-xs font-medium text-charcoal" role="status">
          Added to your quote list
        </p>
      ) : null}
      </div>
    </article>
  )
}

export default function ProductsCataloguePage() {
  const { categoryFilter, setCategoryFilter, navigateTo, addToQuote, scrollToSection } = useApp()
  const searchId = useId()
  const sortId = useId()
  const addedTimer = useRef(null)
  const [search, setSearch] = useState('')
  const [finishFilter, setFinishFilter] = useState('all')
  const [sortIdValue, setSortIdValue] = useState('catalogue')
  const [specProduct, setSpecProduct] = useState(null)
  const [addedSku, setAddedSku] = useState(null)

  const query = search.trim().toLowerCase()
  const activeCategory =
    productsData.categories.find((category) => category.id === categoryFilter) ?? null
  const grouped = categoryFilter === 'all' && query === ''

  useEffect(() => () => window.clearTimeout(addedTimer.current), [])

  const categoryCounts = useMemo(() => {
    const counts = { all: 0 }
    for (const category of productsData.categories) counts[category.id] = 0
    for (const product of productsData.products) {
      if (finishFilter !== 'all' && product.finish !== finishFilter) continue
      counts.all += 1
      if (counts[product.category] !== undefined) counts[product.category] += 1
    }
    return counts
  }, [finishFilter])

  const visibleProducts = useMemo(() => {
    const filtered = productsData.products.filter((product) => {
      const categoryOk = categoryFilter === 'all' || product.category === categoryFilter
      const finishOk = finishFilter === 'all' || product.finish === finishFilter
      return categoryOk && finishOk && matchesSearch(product, query)
    })
    return sortProducts(filtered, sortIdValue)
  }, [categoryFilter, finishFilter, query, sortIdValue])

  const groups = useMemo(() => {
    if (!grouped) return []
    return productsData.categories
      .map((category) => ({
        ...category,
        products: visibleProducts.filter((product) => product.category === category.id),
      }))
      .filter((group) => group.products.length > 0)
  }, [grouped, visibleProducts])

  function addProduct(product) {
    addToQuote({
      sku: product.sku,
      name: product.name,
      categoryName: product.category_name,
      qty: 1,
      finish: product.finish,
    })
    setAddedSku(product.sku)
    window.clearTimeout(addedTimer.current)
    addedTimer.current = window.setTimeout(() => setAddedSku(null), 2200)
  }

  function clearFilters() {
    setSearch('')
    setFinishFilter('all')
    setCategoryFilter('all')
  }

  const filtersActive = query !== '' || finishFilter !== 'all' || categoryFilter !== 'all'
  const heading = activeCategory ? activeCategory.name : 'Complete Product Catalogue'
  const productWord = visibleProducts.length === 1 ? 'product' : 'products'

  return (
    <div className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => navigateTo({ view: 'home' })}
                className="text-muted hover:text-charcoal"
              >
                Home
              </button>
            </li>
            <li aria-hidden="true" className="text-border">
              /
            </li>
            <li>
              {activeCategory ? (
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className="text-muted hover:text-charcoal"
                >
                  All Products
                </button>
              ) : (
                <span className="font-medium text-charcoal" aria-current="page">
                  All Products
                </span>
              )}
            </li>
            {activeCategory ? (
              <>
                <li aria-hidden="true" className="text-border">
                  /
                </li>
                <li>
                  <span className="font-medium text-charcoal" aria-current="page">
                    {activeCategory.name}
                  </span>
                </li>
              </>
            ) : null}
          </ol>
        </nav>

        <header className="mt-5 max-w-3xl">
          <p className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            Full range
          </p>
          <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">{heading}</h1>
          <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
            All 10 product categories and 31 standard &amp; bespoke UK-manufactured steel security
            systems.
          </p>
        </header>

        <div className="mt-8 flex flex-col items-start gap-8 lg:flex-row">
          <aside
            aria-label="Catalogue filters"
            className="w-full shrink-0 space-y-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:w-[260px] lg:overflow-y-auto"
          >
            <div className="border border-border bg-white p-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Categories</h2>
              <ul className="mt-3 space-y-0.5">
                <li>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    aria-current={categoryFilter === 'all' ? 'true' : undefined}
                    className={`flex w-full items-start justify-between gap-2 border-l-2 px-3 py-2 text-left text-sm ${
                      categoryFilter === 'all'
                        ? 'border-brand bg-surface font-semibold text-charcoal'
                        : 'border-transparent text-body hover:bg-surface hover:text-charcoal'
                    }`}
                  >
                    <span>All products</span>
                    <span className="shrink-0 tabular-nums text-xs text-muted">{categoryCounts.all}</span>
                  </button>
                </li>
                {productsData.categories.map((category) => {
                  const active = categoryFilter === category.id
                  return (
                    <li key={category.id}>
                      <button
                        type="button"
                        onClick={() => setCategoryFilter(category.id)}
                        aria-current={active ? 'true' : undefined}
                        className={`flex w-full items-start justify-between gap-2 border-l-2 px-3 py-2 text-left text-sm ${
                          active
                            ? 'border-brand bg-surface font-semibold text-charcoal'
                            : 'border-transparent text-body hover:bg-surface hover:text-charcoal'
                        }`}
                      >
                        <span className="leading-snug">{category.name}</span>
                        <span className="shrink-0 tabular-nums text-xs text-muted">
                          {categoryCounts[category.id]}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <fieldset className="border border-border bg-white p-4">
              <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Finish</legend>
              <div className="mt-3 space-y-1">
                {FINISH_FILTERS.map((finish) => (
                  <label
                    key={finish.id}
                    className="flex cursor-pointer items-start gap-2 px-1 py-1.5 text-sm text-charcoal"
                  >
                    <input
                      type="radio"
                      name="catalogue-finish"
                      value={finish.id}
                      checked={finishFilter === finish.id}
                      onChange={() => setFinishFilter(finish.id)}
                      className="mt-0.5 accent-charcoal"
                    />
                    <span className="leading-snug">{finish.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="bg-charcoal p-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Sales desk</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Call for specification, lead times and site measures.
              </p>
              <a
                href="tel:+441384566222"
                className="mt-3 block text-base font-bold text-brand hover:text-brand-hover"
              >
                {productsData.phone}
              </a>
              <button
                type="button"
                className="btn-brand mt-4 w-full"
                onClick={() => scrollToSection('contact')}
              >
                Request a Quote
              </button>
            </div>
          </aside>

          <div className="min-w-0 w-full flex-1">
            <div className="border border-border bg-white p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={searchId}
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    Search
                  </label>
                  <input
                    id={searchId}
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Name, SKU or specification"
                    autoComplete="off"
                    className="w-full border border-border bg-white px-3 py-2.5 text-sm text-charcoal outline-none placeholder:text-muted focus:border-charcoal"
                  />
                </div>
                <div className="sm:w-56">
                  <label
                    htmlFor={sortId}
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    Sort
                  </label>
                  <select
                    id={sortId}
                    value={sortIdValue}
                    onChange={(event) => setSortIdValue(event.target.value)}
                    className="w-full border border-border bg-white px-3 py-2.5 text-sm text-charcoal outline-none focus:border-charcoal"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="mt-3 text-sm text-body">
                Showing <span className="font-semibold text-charcoal">{visibleProducts.length}</span> {productWord}
              </p>
            </div>

            {visibleProducts.length === 0 ? (
              <div className="mt-4 border border-dashed border-border bg-white px-6 py-16 text-center">
                <p className="font-semibold text-charcoal">No products match those filters</p>
                <p className="mt-1 text-sm text-body">Try another category, finish or search term.</p>
                {filtersActive ? (
                  <button type="button" className="btn-outline-dark mt-4" onClick={clearFilters}>
                    Clear filters
                  </button>
                ) : null}
              </div>
            ) : grouped ? (
              <div className="mt-8 space-y-10">
                {groups.map((group) => (
                  <section key={group.id} aria-labelledby={`category-${group.id}`}>
                    <div className="mb-4 flex items-end justify-between gap-3 border-b border-border pb-3">
                      <h2 id={`category-${group.id}`} className="text-xl font-bold text-charcoal">
                        {group.name}
                      </h2>
                      <p className="shrink-0 text-sm text-muted">
                        {group.products.length} {group.products.length === 1 ? 'product' : 'products'}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {group.products.map((product) => (
                        <ProductCard
                          key={product.sku}
                          product={product}
                          showCategory={false}
                          justAdded={addedSku === product.sku}
                          onOpenSpecs={setSpecProduct}
                          onAdd={addProduct}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.sku}
                    product={product}
                    showCategory
                    justAdded={addedSku === product.sku}
                    onOpenSpecs={setSpecProduct}
                    onAdd={addProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {specProduct ? (
        <ProductSpecModal
          key={specProduct.sku}
          product={specProduct}
          onClose={() => setSpecProduct(null)}
        />
      ) : null}
    </div>
  )
}
