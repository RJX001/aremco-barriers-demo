import { useEffect } from 'react'
import { useApp } from '../../context/AppContext.jsx'

export default function MobileMenu({ open, onClose, links }) {
  const { activeView, quoteCount, openQuoteDrawer, navigateTo, scrollToSection } = useApp()

  useEffect(() => {
    if (!open) return undefined
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  function followLink(link) {
    if (link.kind === 'view') navigateTo({ view: link.view })
    else scrollToSection(link.id)
    onClose()
  }

  function onQuoteList() {
    onClose()
    openQuoteDrawer()
  }

  function onRequestQuote() {
    onClose()
    scrollToSection('contact')
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-charcoal/75"
        aria-label="Close menu"
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-full flex-col border-l border-border bg-white sm:max-w-sm"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-charcoal">Menu</p>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-border text-charcoal"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto px-5 py-2" aria-label="Mobile">
          {links.map((link) => {
            const active = link.kind === 'view' && activeView === link.view
            return (
              <button
                key={link.label}
                type="button"
                className={
                  active
                    ? 'border-b-2 border-brand py-3.5 text-left text-base font-semibold text-charcoal'
                    : 'border-b border-border py-3.5 text-left text-base font-semibold text-charcoal'
                }
                aria-current={active ? 'page' : undefined}
                onClick={() => followLink(link)}
              >
                {link.label}
              </button>
            )
          })}
        </nav>

        <div className="flex flex-col gap-3 border-t border-border px-5 py-5">
          <button type="button" className="btn-outline-dark w-full" onClick={onQuoteList}>
            Quote List
            {quoteCount > 0 ? <span className="quote-count ml-2">{quoteCount}</span> : null}
          </button>
          <button type="button" className="btn-brand w-full" onClick={onRequestQuote}>
            Request a Quote
          </button>
        </div>
      </div>
    </div>
  )
}
