import { useApp } from '../../context/AppContext.jsx'

const sectors = [
  {
    title: 'Construction & Civil Contractors',
    body: 'Fast turnaround on standard stock, CAD drawings, and site-ready bolted or concrete-in foundations.',
  },
  {
    title: 'Facilities Management & Retail Parks',
    body: 'Height barriers, combination gates, and anti-ram bollards protecting car parks and service yards.',
  },
  {
    title: 'Local Authorities & Public Sector',
    body: 'Council car parks, parks, schools, and civic precincts compliant with UK public-sector standards.',
  },
  {
    title: 'Industrial & Logistics Estates',
    body: 'Armco crash barriers, loading bay wheel guides, column protectors, and heavy-duty perimeter gates.',
  },
]

export default function SectorsSection() {
  const { scrollToSection } = useApp()

  return (
    <section id="sectors" className="scroll-mt-28 border-t border-border bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <p className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            Sectors we serve
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Built for commercial and public sites</h2>
        </header>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {sectors.map((sector) => (
            <li
              key={sector.title}
              className="rounded-[3px] border border-border bg-white p-6 md:p-8"
            >
              <h3 className="text-lg font-semibold">{sector.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-body">{sector.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <button type="button" className="btn-brand" onClick={() => scrollToSection('contact')}>
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  )
}