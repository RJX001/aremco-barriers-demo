import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const QUOTE_STORAGE_KEY = 'aremco-quote-list-v1'

/** @typedef {'home' | 'products'} AppView */
/** @typedef {'all' | string} CategoryFilter */
/** @typedef {'supply-only' | 'supply-and-install'} ServiceType */

/**
 * @typedef {Object} QuoteItem
 * @property {string} sku
 * @property {string} name
 * @property {string} categoryName
 * @property {number} qty
 * @property {string} finish
 */

const defaultQuoteState = () => ({
  items: /** @type {QuoteItem[]} */ ([]),
  serviceType: /** @type {ServiceType} */ ('supply-only'),
})

function loadQuoteFromStorage() {
  try {
    const raw = localStorage.getItem(QUOTE_STORAGE_KEY)
    if (!raw) return defaultQuoteState()
    const parsed = JSON.parse(raw)
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      serviceType: parsed.serviceType === 'supply-and-install' ? 'supply-and-install' : 'supply-only',
    }
  } catch {
    return defaultQuoteState()
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [activeView, setActiveView] = useState(/** @type {AppView} */ ('home'))
  const [categoryFilter, setCategoryFilter] = useState(/** @type {CategoryFilter} */ ('all'))
  const [quoteItems, setQuoteItems] = useState(() => loadQuoteFromStorage().items)
  const [serviceType, setServiceType] = useState(() => loadQuoteFromStorage().serviceType)
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false)
  const [contactFormProducts, setContactFormProducts] = useState('')
  const [contactServiceType, setContactServiceType] = useState(/** @type {ServiceType} */ ('supply-only'))

  useEffect(() => {
    localStorage.setItem(
      QUOTE_STORAGE_KEY,
      JSON.stringify({ items: quoteItems, serviceType }),
    )
  }, [quoteItems, serviceType])

  const navigateTo = useCallback(
    ({ view, category = 'all', sectionId = null }) => {
      setActiveView(view)
      setCategoryFilter(category)
      window.scrollTo({ top: 0, behavior: 'smooth' })

      if (view === 'home' && sectionId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(sectionId.replace(/^#/, ''))
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 80)
        })
      }
    },
    [],
  )

  const scrollToSection = useCallback((sectionId) => {
    const id = sectionId.replace(/^#/, '')
    if (activeView !== 'home') {
      navigateTo({ view: 'home', sectionId: id })
      return
    }
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activeView, navigateTo])

  const addToQuote = useCallback((item) => {
    const finish = item.finish || 'Galvanised'
    setQuoteItems((prev) => {
      const existing = prev.find((p) => p.sku === item.sku)
      if (existing) {
        return prev.map((p) =>
          p.sku === item.sku
            ? { ...p, qty: p.qty + (item.qty || 1), finish: item.finish || p.finish }
            : p,
        )
      }
      return [
        ...prev,
        {
          sku: item.sku,
          name: item.name,
          categoryName: item.categoryName,
          qty: item.qty || 1,
          finish,
        },
      ]
    })
  }, [])

  const updateQty = useCallback((sku, qty) => {
    const next = Math.max(1, Number(qty) || 1)
    setQuoteItems((prev) => prev.map((p) => (p.sku === sku ? { ...p, qty: next } : p)))
  }, [])

  const updateFinish = useCallback((sku, finish) => {
    setQuoteItems((prev) => prev.map((p) => (p.sku === sku ? { ...p, finish } : p)))
  }, [])

  const removeFromQuote = useCallback((sku) => {
    setQuoteItems((prev) => prev.filter((p) => p.sku !== sku))
  }, [])

  const clearQuote = useCallback(() => {
    setQuoteItems([])
  }, [])

  const openQuoteDrawer = useCallback(() => {
    setQuoteDrawerOpen(true)
  }, [])

  const closeQuoteDrawer = useCallback(() => {
    setQuoteDrawerOpen(false)
  }, [])

  const transferQuoteToContactForm = useCallback(() => {
    const lines = quoteItems.map(
      (p) => `${p.qty}× ${p.name} (${p.sku}) — ${p.categoryName} — Finish: ${p.finish}`,
    )
    setContactFormProducts(lines.join('\n'))
    setContactServiceType(serviceType)
    setQuoteDrawerOpen(false)
    navigateTo({ view: 'home', sectionId: 'contact' })
  }, [quoteItems, serviceType, navigateTo])

  const quoteCount = useMemo(
    () => quoteItems.reduce((sum, p) => sum + p.qty, 0),
    [quoteItems],
  )

  const value = useMemo(
    () => ({
      activeView,
      categoryFilter,
      setCategoryFilter,
      quoteItems,
      serviceType,
      setServiceType,
      quoteDrawerOpen,
      quoteCount,
      contactFormProducts,
      setContactFormProducts,
      contactServiceType,
      setContactServiceType,
      navigateTo,
      scrollToSection,
      addToQuote,
      updateQty,
      updateFinish,
      removeFromQuote,
      clearQuote,
      openQuoteDrawer,
      closeQuoteDrawer,
      transferQuoteToContactForm,
    }),
    [
      activeView,
      categoryFilter,
      quoteItems,
      serviceType,
      quoteDrawerOpen,
      quoteCount,
      contactFormProducts,
      contactServiceType,
      navigateTo,
      scrollToSection,
      addToQuote,
      updateQty,
      updateFinish,
      removeFromQuote,
      clearQuote,
      openQuoteDrawer,
      closeQuoteDrawer,
      transferQuoteToContactForm,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}