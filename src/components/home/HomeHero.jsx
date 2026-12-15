import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'

export const DEFAULT_HERO = '/images/hero-height-barrier.jpg'

const SCRIM_STOPS =
  'linear-gradient(90deg, rgba(20, 22, 25, 0.88) 0%, rgba(20, 22, 25, 0.68) 52%, rgba(20, 22, 25, 0.28) 100%)'

function heroBackgroundImage(src) {
  const safe = src.replace(/"/g, '%22')
  return `${SCRIM_STOPS}, url("${safe}")`
}

export default function HomeHero() {
  const { navigateTo, scrollToSection } = useApp()
  const [heroSrc, setHeroSrc] = useState(DEFAULT_HERO)
  const [imageFailed, setImageFailed] = useState(false)
  const [panelOpen, setPanelOpen] = useState(true)
  const [urlDraft, setUrlDraft] = useState('')
  const [urlError, setUrlError] = useState('')
  const blobRef = useRef(null)
  const fileRef = useRef(null)
  const probeRef = useRef(null)

  useEffect(() => {
    return () => {
      if (blobRef.current) URL.revokeObjectURL(blobRef.current)
    }
  }, [])

  useEffect(() => {
    if (heroSrc.startsWith('blob:') || /^https?:\/\//i.test(heroSrc)) {
      const img = new Image()
      img.onload = () => setImageFailed(false)
      img.onerror = () => setImageFailed(true)
      img.src = heroSrc
      probeRef.current = img
      return () => {
        img.onload = null
        img.onerror = null
      }
    }
    setImageFailed(false)
  }, [heroSrc])

  function clearBlob() {
    if (blobRef.current) {
      URL.revokeObjectURL(blobRef.current)
      blobRef.current = null
    }
  }

  function resetHero() {
    clearBlob()
    setUrlDraft('')
    setUrlError('')
    setHeroSrc(DEFAULT_HERO)
    setImageFailed(false)
  }

  function showHero(next) {
    setImageFailed(false)
    setHeroSrc(next)
  }

  function onFileChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    clearBlob()
    blobRef.current = objectUrl
    setUrlError('')
    showHero(objectUrl)
  }

  function onUrlSubmit(event) {
    event.preventDefault()
    const next = urlDraft.trim()
    if (!/^https?:\/\//i.test(next)) {
      setUrlError('Enter a full image URL starting with http:// or https://.')
      return
    }
    clearBlob()
    setUrlError('')
    showHero(next)
  }

  const bgImage = imageFailed
    ? SCRIM_STOPS
    : heroBackgroundImage(heroSrc)

  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-[center_right] max-md:bg-[72%_center]"
        style={{ backgroundImage: bgImage }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[32rem] max-w-7xl flex-col justify-center px-6 py-16 lg:min-h-[calc(100svh-7.25rem)] lg:px-8 lg:py-20">
        <p className="section-eyebrow text-white/80">
          <span className="eyebrow-bar" aria-hidden="true" />
          OVER 40 YEARS OF BRITISH STEEL MANUFACTURING
        </p>
        <h1 className="mt-5 max-w-xl text-[2.35rem] font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.35rem]">
          Commercial Barriers,
          <br />
          Bollards &amp; Access Control.
          <br />
          Built Direct in the UK.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-[1.05rem]">
          Aremco Barriers manufactures heavy-duty height restriction barriers, manual swing gates,
          security bollards, and Armco crash systems in Cradley Heath, West Midlands—supplied direct
          to contractors, councils, and commercial sites nationwide.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn-brand" onClick={() => scrollToSection('contact')}>
            Request a Quote
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-[3px] border border-white/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            onClick={() => navigateTo({ view: 'products', category: 'all' })}
          >
            Browse Full Product Range →
          </button>
        </div>
      </div>

      {panelOpen && (
        <div className="relative z-10 mx-4 mb-4 border border-white/25 bg-charcoal/92 p-3 lg:absolute lg:right-4 lg:bottom-4 lg:left-auto lg:mx-0 lg:mb-0 lg:w-[320px]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold tracking-[0.08em] text-white/90 uppercase">
              Swap Hero Photo
            </p>
            <button
              type="button"
              aria-label="Dismiss swap hero photo"
              className="px-1 text-lg leading-none text-white/70 hover:text-white"
              onClick={() => setPanelOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="border border-white/35 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase hover:bg-white/10"
              onClick={() => fileRef.current?.click()}
            >
              Upload
            </button>
            <button
              type="button"
              className="border border-white/35 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase hover:bg-white/10"
              onClick={resetHero}
            >
              Reset
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
              onChange={onFileChange}
            />
            <span className="text-[11px] text-white/55">or paste a URL</span>
          </div>
          <form className="mt-2 flex gap-2" noValidate onSubmit={onUrlSubmit}>
            <input
              type="text"
              inputMode="url"
              autoComplete="off"
              value={urlDraft}
              onChange={(event) => {
                setUrlDraft(event.target.value)
                if (urlError) setUrlError('')
              }}
              placeholder="https://"
              aria-label="Hero image URL"
              className="min-w-0 flex-1 rounded-[3px] border border-white/25 bg-white/10 px-2 py-1.5 text-xs text-white outline-none placeholder:text-white/40 focus:border-brand"
            />
            <button type="submit" className="btn-brand px-3 py-1.5 text-xs">
              Apply
            </button>
          </form>
          {urlError && <p className="mt-1.5 text-[11px] text-brand">{urlError}</p>}
        </div>
      )}
    </section>
  )
}