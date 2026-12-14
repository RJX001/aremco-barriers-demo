import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'

const FINISH_PREFERENCES = [
  'Galvanised Only (BS EN ISO 1461)',
  'Galvanised & Powder Coated (RAL)',
  'Not Sure — Advise Me',
]

const SERVICE_OPTIONS = [
  { value: 'supply-only', label: 'Supply Only' },
  { value: 'supply-and-install', label: 'Supply & Nationwide Installation' },
]

const inputClass =
  'w-full rounded-[3px] border border-border bg-white px-3 py-2.5 text-sm text-charcoal outline-none transition-colors placeholder:text-muted focus:border-charcoal'

function serviceLabel(value) {
  return SERVICE_OPTIONS.find((option) => option.value === value)?.label ?? 'Supply Only'
}

function makeReference() {
  const digits = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
  return `ARM-2026-${digits}`
}

function Field({ id, label, required = false, className = '', children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted"
      >
        {label}
        {required ? <span className="text-charcoal"> *</span> : null}
      </label>
      {children}
    </div>
  )
}

export default function ContactQuoteSection() {
  const {
    contactFormProducts,
    setContactFormProducts,
    contactServiceType,
    setContactServiceType,
  } = useApp()

  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [postcode, setPostcode] = useState('')
  const [finishPreference, setFinishPreference] = useState(FINISH_PREFERENCES[0])
  const [projectDetails, setProjectDetails] = useState('')
  const [drawingName, setDrawingName] = useState('')
  const [fileKey, setFileKey] = useState(0)
  const [confirmation, setConfirmation] = useState(null)

  useEffect(() => {
    setConfirmation((current) => (current ? null : current))
  }, [contactFormProducts, contactServiceType])

  function handleSubmit(event) {
    event.preventDefault()
    setConfirmation({
      reference: makeReference(),
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      postcode: postcode.trim(),
      serviceType: contactServiceType,
      finishPreference,
      products: contactFormProducts.trim(),
      projectDetails: projectDetails.trim(),
      drawingName,
    })
  }

  function startAnother() {
    setConfirmation(null)
    setFullName('')
    setCompany('')
    setEmail('')
    setTelephone('')
    setPostcode('')
    setFinishPreference(FINISH_PREFERENCES[0])
    setProjectDetails('')
    setDrawingName('')
    setFileKey((key) => key + 1)
  }

  const submittedLines = confirmation
    ? confirmation.products
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : []

  return (
    <section id="contact" className="scroll-mt-28 bg-surface py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
        <div className="h-fit rounded-[3px] border border-border bg-white p-6 sm:p-8">
          <p className="section-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            Direct contact
          </p>
          <h2 className="mt-3 text-3xl font-bold">Request a Quote</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">
            Quotations, site dimensions, and installation enquiries are handled from our
            Cradley Heath workshop.
          </p>

          <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Telephone
              </dt>
              <dd className="mt-1">
                <a
                  href="tel:+441384566222"
                  className="font-semibold text-charcoal underline-offset-2 hover:underline"
                >
                  01384 566222 (Ext. 2)
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:sales@aremcobarriers.co.uk"
                  className="font-semibold text-charcoal underline-offset-2 hover:underline"
                >
                  sales@aremcobarriers.co.uk
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Factory
              </dt>
              <dd className="mt-1 font-semibold text-charcoal">
                Cradley Heath, West Midlands, UK
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Hours
              </dt>
              <dd className="mt-1 text-charcoal">Monday – Friday, 08:00 – 17:00</dd>
            </div>
          </dl>

          <p className="mt-6 border-t border-border pt-6 text-xs leading-relaxed text-muted">
            Aremco Barriers is a division of Network Cable &amp; Pipe Supports Ltd
          </p>
        </div>

        <div className="rounded-[3px] border border-border bg-white p-6 sm:p-8">
          {confirmation ? (
            <div>
              <p className="section-eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                Quote request received
              </p>
              <h3 className="mt-3 text-2xl font-bold">Reference {confirmation.reference}</h3>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Thank you, {confirmation.fullName}. The Cradley Heath team will review this
                request during office hours, Monday – Friday, 08:00 – 17:00.
              </p>

              <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Company</dt>
                  <dd className="text-charcoal">{confirmation.company || '—'}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Email</dt>
                  <dd className="text-charcoal">{confirmation.email}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Telephone</dt>
                  <dd className="text-charcoal">{confirmation.telephone}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Site postcode</dt>
                  <dd className="text-charcoal">{confirmation.postcode || '—'}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Service</dt>
                  <dd className="text-charcoal">{serviceLabel(confirmation.serviceType)}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">Finish</dt>
                  <dd className="text-charcoal">{confirmation.finishPreference}</dd>
                </div>
                {confirmation.drawingName ? (
                  <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-muted">Drawing</dt>
                    <dd className="text-charcoal">{confirmation.drawingName}</dd>
                  </div>
                ) : null}
              </dl>

              <div className="mt-6 border-t border-border pt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Submitted items
                </h4>
                {submittedLines.length === 0 ? (
                  <p className="mt-2 text-sm text-body">No products were listed with this request.</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {submittedLines.map((line) => (
                      <li
                        key={line}
                        className="rounded-[3px] border border-border bg-surface px-3 py-2 font-mono text-xs leading-relaxed text-charcoal"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
                {confirmation.projectDetails ? (
                  <p className="mt-4 text-sm leading-relaxed text-body">
                    {confirmation.projectDetails}
                  </p>
                ) : null}
              </div>

              <button type="button" onClick={startAnother} className="btn-outline-dark mt-6">
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p className="section-eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                Quote request
              </p>
              <h3 className="mt-3 text-2xl font-bold">Tell us about the site</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Items transferred from your quote list appear in the products field below.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field id="quote-full-name" label="Full Name" required>
                  <input
                    id="quote-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="quote-company" label="Company / Organisation">
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="quote-email" label="Email Address" required>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="quote-telephone" label="Telephone Number" required>
                  <input
                    id="quote-telephone"
                    name="telephone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={telephone}
                    onChange={(event) => setTelephone(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="quote-postcode" label="Site Postcode" className="sm:col-span-2">
                  <input
                    id="quote-postcode"
                    name="postcode"
                    type="text"
                    autoComplete="postal-code"
                    value={postcode}
                    onChange={(event) => setPostcode(event.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>

              <fieldset className="mt-4">
                <legend className="mb-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Service Type
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const selected = contactServiceType === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setContactServiceType(option.value)}
                        className={`rounded-[3px] border px-3 py-2.5 text-left text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                          selected
                            ? 'border-charcoal bg-charcoal text-white'
                            : 'border-border bg-white text-charcoal hover:bg-surface'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <Field id="quote-finish" label="Finish Preference" className="mt-4">
                <select
                  id="quote-finish"
                  name="finishPreference"
                  value={finishPreference}
                  onChange={(event) => setFinishPreference(event.target.value)}
                  className={inputClass}
                >
                  {FINISH_PREFERENCES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="quote-products" label="Selected Products / Quote Items" className="mt-4">
                <textarea
                  id="quote-products"
                  name="products"
                  rows={5}
                  value={contactFormProducts}
                  onChange={(event) => setContactFormProducts(event.target.value)}
                  placeholder="Products added from your quote list will appear here."
                  className={`${inputClass} font-mono text-xs leading-relaxed`}
                />
              </Field>

              <Field
                id="quote-details"
                label="Project Details, Spans & Dimensions"
                className="mt-4"
              >
                <textarea
                  id="quote-details"
                  name="projectDetails"
                  rows={4}
                  value={projectDetails}
                  onChange={(event) => setProjectDetails(event.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field id="quote-drawing" label="File / Site Drawing" className="mt-4">
                <input
                  key={fileKey}
                  id="quote-drawing"
                  name="drawing"
                  type="file"
                  accept=".pdf,.dwg,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(event) => setDrawingName(event.target.files?.[0]?.name ?? '')}
                  className="block w-full text-sm text-body file:mr-3 file:rounded-[3px] file:border file:border-border file:bg-surface file:px-3 file:py-2 file:text-sm file:font-semibold file:text-charcoal"
                />
                <span className="mt-1.5 block text-xs text-muted">
                  Optional. PDF, DWG, JPG or PNG.
                </span>
              </Field>

              <button type="submit" className="btn-brand mt-6 w-full sm:w-auto">
                Submit Quote Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
