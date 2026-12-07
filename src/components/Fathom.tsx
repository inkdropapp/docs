'use client'

import { load, trackPageview } from 'fathom-client'
import { useEffect, Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function TrackPageView() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const FATHOM_ID = process.env.NEXT_PUBLIC_FATHOM_ID
    if (!FATHOM_ID) return
    load(FATHOM_ID, { auto: false })
  }, [])

  // Record a pageview when route changes
  useEffect(() => {
    if (!pathname) return

    const query = searchParams.toString()
    trackPageview({
      url: query ? `${pathname}?${query}` : pathname,
      referrer: document.referrer,
    })
  }, [pathname, searchParams])

  return null
}

export default function Fathom() {
  return (
    <Suspense fallback={null}>
      <TrackPageView />
    </Suspense>
  )
}
