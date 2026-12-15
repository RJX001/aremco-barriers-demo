import { useEffect, useId, useRef, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import ProductImage from './ProductImage.jsx'

const FINISH_OPTIONS = [
  'Galvanised',
  'Powder Coated',
  'Galvanised & Powder Coated',
  'Stainless / Recycled',
]

const SPEC_ROWS = [
  ['SKU', 'sku'],
  ['Category', 'category_name'],
  ['Standard finish', 'finish'],
  ['Material', 'material'],
  ['Fixing', 'fixing'],
  ['Dimensions', 'dimensions'],
  ['Lead time', 'lead_time'],
  ['Options', 'options'],
]

function clampQty(value) {
  const parsed = Number.parseInt(String(value), 10)
  if (Number.isNaN(parsed)) return 1
  return Math.min(999, Math.max(1, parsed))
}

export default function ProductSpecModal({ product, onClose }) {
  const { addToQuote } = useApp()
  const titleId = useId()
  const summaryId = useId()
  const qtyId = useId()
  const finishId = useId()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const [qty, setQty] = useState(1)
  const [finish, setFinish] = useState(product.finish)
  const [added, setAdded] = useState(false)

  const finishChoices = FINISH_OPTIONS.includes(product.finish)
    ? FINISH_OPTIONS
    : [product.finish, ...FINISH_OPTIONS]

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = [
        ...dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        ),
      ]
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (!dialogRef.current.contains(active)) {
        event.preventDefault()
        first.focus()
        return
      }
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [])

  function handleAdd(event) {
    event.preventDefault()
    const safeQty = clampQty(qty)
    setQty(safeQty)
    addToQuote({
      sku: product.sku,
      name: product.name,
      categoryName: product.category_name,
      qty: safeQty,
      finish,
    })
    setAdded(true)
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-charcoal/60" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={summaryId}
        className="relative z-10 flex max-h-[min(92vh,860px)] w-full max-w-2xl flex-col border border-border bg-white sm:rounded-[3px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.08em] text-muted">{product.sku}</p>
            <h2 id={titleId} className="mt-1 text-xl font-bold leading-snug text-charcoal">
              {product.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border text-xl leading-none text-charcoal hover:bg-surface"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          <ProductImage
            src={product.image}
            alt=""
            className="mb-5 aspect-[16/10] w-full object-cover bg-canvas"
          />
          <p id={summaryId} className="text-sm leading-relaxed text-body">
            {product.summary}
          </p>

          <table className="mt-5 w-full border-collapse text-sm">
            <caption className="sr-only">Full specification for {product.name}</caption>
            <tbody>
              {SPEC_ROWS.map(([label, key]) => (
                <tr key={key} className="border-b border-border">
                  <th
                    scope="row"
                    className="w-[38%] py-3 pr-4 text-left align-top text-xs font-semibold uppercase tracking-[0.06em] text-muted sm:w-[34%]"
                  >
                    {label}
                  </th>
                  <td className="py-3 text-charcoal">{product[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <form onSubmit={handleAdd} className="mt-6 border border-border bg-surface p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={qtyId} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Quantity
                </label>
                <div className="flex h-11 items-center border border-border bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => {
                      setQty((current) => Math.max(1, clampQty(current) - 1))
                      setAdded(false)
                    }}
                    className="h-full w-11 text-lg text-charcoal hover:bg-surface"
                  >
                    −
                  </button>
                  <input
                    id={qtyId}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={999}
                    value={qty}
                    onChange={(event) => {
                      setQty(event.target.value)
                      setAdded(false)
                    }}
                    onBlur={() => setQty(clampQty(qty))}
                    className="h-full w-full border-0 bg-transparent text-center text-sm font-semibold text-charcoal outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => {
                      setQty((current) => Math.min(999, clampQty(current) + 1))
                      setAdded(false)
                    }}
                    className="h-full w-11 text-lg text-charcoal hover:bg-surface"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor={finishId} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Finish
                </label>
                <select
                  id={finishId}
                  value={finish}
                  onChange={(event) => {
                    setFinish(event.target.value)
                    setAdded(false)
                  }}
                  className="h-11 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none focus:border-charcoal"
                >
                  {finishChoices.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              Quantity is added to any matching line already on your quote list. The sales desk confirms specification and lead time.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn-brand w-full sm:w-auto">
                Add to Quote List
              </button>
              <p className="min-h-5 text-sm font-medium text-charcoal" role="status">
                {added ? 'Added to your quote list.' : ''}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
