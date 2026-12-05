import { useEffect } from 'react'
import { BusinessProvider, useBusinessIdentity } from '@/hooks/useBusiness'
import { BookingIntentProvider } from '@/hooks/useBookingIntent'
import { SiteHeader } from '@/components/public/SiteHeader'
import { Hero } from '@/components/public/Hero'
import { Services } from '@/components/public/Services'
import { PhotoBand } from '@/components/public/PhotoBand'
import { HowItWorks } from '@/components/public/HowItWorks'
import { LocationNotice } from '@/components/public/LocationNotice'
import { Booking } from '@/components/public/Booking'
import { Footer } from '@/components/public/Footer'
import { SITE } from '@/config'

function DocumentTitle() {
  const { name } = useBusinessIdentity()
  useEffect(() => {
    document.title = `${name || SITE.fallbackName} — Request a consultation`
  }, [name])
  return null
}

export default function Home() {
  return (
    <BusinessProvider>
      <BookingIntentProvider>
        <DocumentTitle />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:shadow-lift"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Services />
          <PhotoBand />
          <HowItWorks />
          <LocationNotice />
          <Booking />
        </main>
        <Footer />
      </BookingIntentProvider>
    </BusinessProvider>
  )
}
