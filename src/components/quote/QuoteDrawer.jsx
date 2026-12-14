import { useEffect, useId, useRef } from 'react'
import { useApp } from '../../context/AppContext.jsx'

const FINISHES = ['Galvanised', 'Galvanised & Powder Coated', 'Custom RAL']

const SERVICE_OPTIONS = [
  { value: 'supply-only', label: 'Supply Only' },
  { value: 'supply-and-install', label: 'Supply & Installation' },
]

function finishOptions(current) {
  if (!current || FINISHES.includes(current)) return FINISHES
  return [current, ...FINISHES]
}

export default function QuoteDrawer() {
  const {
    quoteItems,
    serviceType,
    setServiceType,
    quoteDrawerOpen,
    updateQty,
    updateFinish,
    removeFromQuote,
    clearQuote,
    closeQuoteDrawer,
    transferQuoteToContactForm,
  } = useApp()

  const titleId = useId()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!quoteDrawerOpen) return undefined

    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeQuoteDrawer()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [quoteDrawerOpen, closeQuoteDrawer])

  const productLabel =
    quoteItems.length === 1 ? '1 product' : `${quoteItems.length} products`

  return (
    <div
      className={`fixed inset-0 z-[70] ${quoteDrawerOpen ? '' : 'pointer-events-none'}`}
      inert={quoteDrawerOpen ? undefined : true}
      aria-hidden={quoteDrawerOpen ? undefined : true}
    >
      <div
        className={`absolute inset-0 bg-charcoal/40 transition-opacity duration-300 ${
          quoteDrawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closeQuoteDrawer}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute top-0 right-0 flex h-full w-full max-w-md flex-col border-l border-border bg-white shadow-xl transition-transform duration-300 ease-out ${
          quoteDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <p className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Quote List
            </p>
            <h2 id={titleId} className="mt-1 text-lg font-bold">
              Your Quote List
            </h2>
            <p className="mt-1 text-sm text-muted">
              {quoteItems.length === 0 ? 'No products added' : productLabel}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeQuoteDrawer}
            className="rounded-[3px] border border-border px-3 py-1.5 text-sm font-semibold text-charcoal hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          >
            Close
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {quoteItems.length === 0 ? (
            <p className="text-sm leading-relaxed text-body">
              Your quote list is empty. Add products from the catalogue, then return here to
              request a quote.
            </p>
          ) : (
            <ul className="space-y-3">
              {quoteItems.map((item) => (
                <li key={item.sku} className="rounded-[3px] border border-border p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-charcoal">{item.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted">{item.sku}</p>
                      {item.categoryName ? (
                        <p className="mt-1 text-xs text-body">{item.categoryName}</p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromQuote(item.sku)}
                      className="shrink-0 text-xs font-semibold text-charcoal underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Qty
                    </span>
                    <div className="inline-flex items-center rounded-[3px] border border-border">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={item.qty <= 1}
                        onClick={() => updateQty(item.sku, item.qty - 1)}
                        className="h-8 w-8 text-base text-charcoal hover:bg-surface disabled:cursor-not-allowed disabled:text-muted"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center text-sm font-semibold text-charcoal tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateQty(item.sku, item.qty + 1)}
                        className="h-8 w-8 text-base text-charcoal hover:bg-surface"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <label className="mt-3 block" htmlFor={`finish-${item.sku}`}>
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Finish
                    </span>
                    <select
                      id={`finish-${item.sku}`}
                      value={item.finish}
                      onChange={(event) => updateFinish(item.sku, event.target.value)}
                      className="w-full rounded-[3px] border border-border bg-white px-2.5 py-2 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    >
                      {finishOptions(item.finish).map((finish) => (
                        <option key={finish} value={finish}>
                          {finish}
                        </option>
                      ))}
                    </select>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-border bg-surface px-5 py-4">
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Service
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {SERVICE_OPTIONS.map((option) => {
                const selected = serviceType === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setServiceType(option.value)}
                    className={`rounded-[3px] border px-2 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                      selected
                        ? 'border-charcoal bg-charcoal text-white'
                        : 'border-border bg-white text-charcoal hover:bg-canvas'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={transferQuoteToContactForm}
              className="btn-brand w-full"
            >
              Proceed to Request a Quote
            </button>
            <button
              type="button"
              onClick={clearQuote}
              disabled={quoteItems.length === 0}
              className="btn-outline-dark w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear List
            </button>
          </div>
        </footer>
      </aside>
    </div>
  )
}
