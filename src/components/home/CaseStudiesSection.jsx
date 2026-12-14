import { useApp } from '../../context/AppContext.jsx'

const studies = [
  {
    client: 'Holiday Inn Express',
    tag: 'Hospitality & Car Park Control',
    image:
      'https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&w=1600&q=80',
    alt: 'Commercial car park at a hotel',
    challenge:
      'Guest parking needed protection from unauthorised high-sided vehicle entry without installing costly automated barriers.',
    solution:
      'Heavy-duty yellow height restriction barrier preventing unauthorised high-sided vehicle entry into guest parking.',
  },
  {
    client: 'Sulzer',
    tag: 'Industrial & Engineering',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80',
    alt: 'Industrial workshop infrastructure',
    challenge:
      'Critical workshop infrastructure required robust perimeter protection from site vehicles and loading operations.',
    solution:
      'Perimeter Armco crash protection and heavy-duty bollards safeguarding critical industrial workshop infrastructure.',
  },
  {
    client: 'Dudley Council',
    tag: 'Local Authority & Public Sector',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80',
    alt: 'Council-managed green space and car park approach',
    challenge:
      'Council-managed car parks needed consistent height control and removable access for authorised service vehicles.',
    solution:
      'Galvanised and powder-coated combination height barriers and removable access bollards across council-managed car parks.',
  },
]

export default function CaseStudiesSection() {
  const { scrollToSection } = useApp()

  return (
    <section
      id="case-studies"
      className="scroll-mt-28 border-t border-border bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <p className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            Case studies
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">UK installations</h2>
        </header>

        <div className="mt-12 space-y-6">
          {studies.map((study) => (
            <article
              key={study.client}
              className="grid overflow-hidden rounded-[3px] border border-border bg-white md:grid-cols-5"
            >
              <div className="bg-canvas md:col-span-2">
                <img
                  src={study.image}
                  alt={study.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover md:h-full"
                />
              </div>
              <div className="p-6 md:col-span-3 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {study.tag}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">{study.client}</h3>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal">
                      Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal">
                      Delivered solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">{study.solution}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <button type="button" className="btn-brand" onClick={() => scrollToSection('contact')}>
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  )
}