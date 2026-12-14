import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import MobileMenu from './MobileMenu.jsx'

const NAV_LINKS = [
  { label: 'Home', kind: 'view', view: 'home' },
  { label: 'Products', kind: 'view', view: 'products' },
  { label: 'Sectors', kind: 'section', id: 'sectors' },
  { label: 'Case Studies', kind: 'section', id: 'case-studies' },
  { label: 'About Us', kind: 'section', id: 'about' },
  { label: 'Contact', kind: 'section', id: 'contact' },
]

export default function Header() {
  const { activeView, quoteCount, openQuoteDrawer, navigateTo, scrollToSection } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  function followLink(link) {
    if (link.kind === 'view') {
      navigateTo({ view: link.view })
      return
    }
    scrollToSection(link.id)
  }

  function isActive(link) {
    return link.kind === 'view' && activeView === link.view
  }

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="bg-charcoal text-[13px] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
          <p className="font-medium">
            UK Manufacturer · Cradley Heath, West Midlands · ISO 9001 Certified
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a className="utility-link" href="tel:+441384566222">
              Tel: 01384 566222 (Ext. 2)
            </a>
            <a className="utility-link" href="mailto:sales@aremcobarriers.co.uk">
              sales@aremcobarriers.co.uk
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            className="brand-lockup shrink-0"
            onClick={() => navigateTo({ view: 'home' })}
          >
            <span className="brand-lockup-bar" aria-hidden="true" />
            <span className="flex flex-col justify-center">
              <span className="text-[1.05rem] font-extrabold leading-none tracking-tight text-charcoal">
                AREMCO BARRIERS
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-muted">
                EST. 40+ YEARS · UK MANUFACTURER
              </span>
            </span>
          </button>

          <nav className="ml-auto hidden items-center lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                className={isActive(link) ? 'nav-link nav-link-active' : 'nav-link'}
                aria-current={isActive(link) ? 'page' : undefined}
                onClick={() => followLink(link)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-4">
            <button type="button" className="btn-outline-dark px-3 sm:px-5" onClick={openQuoteDrawer}>
              Quote List
              {quoteCount > 0 ? <span className="quote-count ml-2">{quoteCount}</span> : null}
            </button>
            <button
              type="button"
              className="btn-brand hidden sm:inline-flex"
              onClick={() => scrollToSection('contact')}
            >
              Request a Quote
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-border text-charcoal lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={NAV_LINKS} />
    </header>
  )
}

function MenuIcon({ open }) {
  if (open) {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}
