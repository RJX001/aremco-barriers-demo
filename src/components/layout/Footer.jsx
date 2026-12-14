import { useApp } from '../../context/AppContext.jsx'

const NAV_LINKS = [
  { label: 'Home', kind: 'view', view: 'home' },
  { label: 'Products', kind: 'view', view: 'products' },
  { label: 'Sectors', kind: 'section', id: 'sectors' },
  { label: 'Case Studies', kind: 'section', id: 'case-studies' },
  { label: 'About Us', kind: 'section', id: 'about' },
  { label: 'Meet The Team', kind: 'section', id: 'meet-the-team' },
  { label: 'Contact', kind: 'section', id: 'contact' },
]

const CORE_RANGE = [
  { id: 'height-barriers', label: 'Height Restriction Barriers' },
  { id: 'combination-barriers', label: 'Combination Barriers' },
  { id: 'swing-gates', label: 'Manual Swing Gates' },
  { id: 'removable-bollards', label: 'Removable Bollards' },
  { id: 'telescopic-fixed-bollards', label: 'Telescopic & Fixed Bollards' },
  { id: 'armco-crash-barriers', label: 'Armco Crash Barriers' },
  { id: 'impact-protection', label: 'Custom Impact Protection' },
]

export default function Footer() {
  const { navigateTo, scrollToSection } = useApp()

  function followNav(link) {
    if (link.kind === 'view') navigateTo({ view: link.view })
    else scrollToSection(link.id)
  }

  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-8">
        <div>
          <div className="flex items-stretch gap-3">
            <span className="w-1 shrink-0 bg-brand" aria-hidden="true" />
            <div>
              <p className="text-lg font-extrabold leading-none tracking-tight">AREMCO</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Barriers
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            UK-manufactured commercial height restriction barriers, bollards, swing gates and Armco
            crash systems.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            A trading name of Network Cable &amp; Pipe Supports Ltd, Cradley Heath, West Midlands.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li className="border border-white/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
              ISO
            </li>
            <li className="border border-white/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">
              Bronze 2026
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Navigate</h2>
          <ul className="mt-4 flex flex-col items-start gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button type="button" className="footer-link" onClick={() => followNav(link)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Core Range</h2>
          <ul className="mt-4 flex flex-col items-start gap-2.5">
            {CORE_RANGE.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => navigateTo({ view: 'products', category: item.id })}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Contact</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/75">
            <p>Cradley Heath, West Midlands, UK</p>
            <p>
              <a className="utility-link" href="tel:+441384566222">
                01384 566222 (Ext. 2)
              </a>
            </p>
            <p>
              <a className="utility-link" href="mailto:sales@aremcobarriers.co.uk">
                sales@aremcobarriers.co.uk
              </a>
            </p>
          </address>
          <button
            type="button"
            className="btn-brand mt-5"
            onClick={() => scrollToSection('contact')}
          >
            Request a Quote
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Aremco Barriers. All rights reserved.</p>
          <p>Network Cable &amp; Pipe Supports Ltd · ISO · Bronze 2026</p>
        </div>
      </div>
    </footer>
  )
}
