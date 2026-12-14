import { useApp } from '../../context/AppContext.jsx'

const metrics = [
  { label: '40+ Years', detail: 'UK steel fabrication' },
  { label: 'ISO 9001', detail: 'Certified quality management' },
  { label: 'BS EN ISO 1461', detail: 'Hot-dip galvanising' },
  { label: 'West Midlands', detail: 'Cradley Heath workshop' },
]

const team = [
  {
    initials: 'JC',
    name: 'Julia Coley',
    role: 'Sales & Customer Support',
    bio: 'First point of contact for quotations, site dimensions, RAL colour specifications, and order scheduling.',
  },
  {
    initials: 'CR',
    name: 'Carl Rose',
    role: 'Production & Fabrication',
    bio: 'Oversees steel fabrication, welding quality, and bespoke custom metalwork at the Cradley Heath workshop.',
  },
  {
    initials: 'IJ',
    name: 'Ian Jukes',
    role: 'Technical & Operations',
    bio: 'Advises contractors and local authorities on foundation specs, site access logistics, and nationwide installation.',
  },
]

export default function AboutSection() {
  const { scrollToSection } = useApp()

  return (
    <section id="about" className="scroll-mt-28 border-t border-border bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              About us
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Over 40 years in Cradley Heath, West Midlands
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-body">
              <p>
                Aremco Barriers manufactures heavy-duty vehicle access and site protection as part
                of <strong className="font-semibold text-charcoal">Network Cable &amp; Pipe Supports Ltd</strong>
                , with fabrication, galvanising and dispatch from our West Midlands workshop.
              </p>
              <p>
                We hold ISO 9001 quality management, hot-dip galvanise to BS EN ISO 1461, and were
                recognised with Bronze Sustainability 2026. Customers buy direct from the
                manufacturer — supply only or with nationwide installation.
              </p>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-px border border-border bg-border">
              {metrics.map((m) => (
                <div key={m.label} className="bg-surface p-5">
                  <p className="text-lg font-bold text-charcoal">{m.label}</p>
                  <p className="mt-1 text-xs text-muted">{m.detail}</p>
                </div>
              ))}
            </div>
            <aside className="mt-6 rounded-[3px] border border-border bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-charcoal">
                RAF Base bespoke fabrication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Custom-engineered heavy-duty security bollards fabricated to strict defence site
                specifications — an example of the bespoke metalwork our Cradley Heath team delivers
                beyond standard catalogue spans.
              </p>
            </aside>
          </div>
        </div>

        <div
          id="meet-the-team"
          className="scroll-mt-28 mt-16 border-t border-border pt-16 md:mt-24 md:pt-20"
        >
          <header className="max-w-2xl">
            <p className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              Meet the team
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">The people behind your order</h2>
          </header>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((person) => (
              <li
                key={person.name}
                className="rounded-[3px] border border-border bg-white p-6"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-[3px] bg-charcoal text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {person.initials}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{person.name}</h3>
                <p className="mt-1 text-sm font-medium italic text-muted">{person.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-body">{person.bio}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <button
              type="button"
              className="text-sm font-semibold text-charcoal underline decoration-brand decoration-2 underline-offset-4 hover:text-body"
              onClick={() => scrollToSection('contact')}
            >
              Send drawings or ask Julia →
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}