import { useApp } from '../../context/AppContext.jsx'

const steps = [
  {
    n: '01',
    title: 'Technical Enquiry',
    body: 'Share site dimensions, photos, or drawings with our West Midlands team.',
  },
  {
    n: '02',
    title: 'Specification & Quote',
    body: 'Written quotation with product specs, finish options, and lead times.',
  },
  {
    n: '03',
    title: 'UK Steel Fabrication',
    body: 'Manufactured in Cradley Heath and hot-dip galvanised to BS EN ISO 1461.',
  },
  {
    n: '04',
    title: 'Nationwide Delivery',
    body: 'Direct dispatch across mainland UK from our factory yard.',
  },
  {
    n: '05',
    title: 'Optional Installation',
    body: 'Experienced fitting teams available nationwide for turnkey handover.',
  },
]

export default function ProcessSection() {
  const { scrollToSection } = useApp()

  return (
    <section className="scroll-mt-28 border-t border-border bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <p className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            Supply &amp; installation
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Five-step process</h2>
        </header>

        <ol className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.n} className="flex flex-col bg-white p-6">
              <span className="text-2xl font-bold text-brand">{step.n}</span>
              <h3 className="mt-3 text-sm font-semibold text-charcoal">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <button type="button" className="btn-outline-dark" onClick={() => scrollToSection('contact')}>
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  )
}