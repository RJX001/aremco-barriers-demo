import { AppProvider, useApp } from './context/AppContext.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import HomeHero from './components/home/HomeHero.jsx'
import TrustStrip from './components/home/TrustStrip.jsx'
import HomeProductHighlights from './components/home/HomeProductHighlights.jsx'
import SectorsSection from './components/home/SectorsSection.jsx'
import ProcessSection from './components/home/ProcessSection.jsx'
import CaseStudiesSection from './components/home/CaseStudiesSection.jsx'
import AboutSection from './components/home/AboutSection.jsx'
import ProductsCataloguePage from './components/products/ProductsCataloguePage.jsx'
import QuoteDrawer from './components/quote/QuoteDrawer.jsx'
import ContactQuoteSection from './components/quote/ContactQuoteSection.jsx'

function AppShell() {
  const { activeView } = useApp()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {activeView === 'home' ? (
          <>
            <HomeHero />
            <TrustStrip />
            <HomeProductHighlights />
            <SectorsSection />
            <ProcessSection />
            <CaseStudiesSection />
            <AboutSection />
            <ContactQuoteSection />
          </>
        ) : (
          <ProductsCataloguePage />
        )}
      </main>
      <Footer />
      <QuoteDrawer />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}