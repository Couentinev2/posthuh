'use client'

import { Suspense } from 'react'
import { Landing2Variant } from '../../components/Landing2Variant'

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-900">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-amber-500"></div>
    </div>
  )
}

export default function Landing2VariantPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Landing2Variant />
    </Suspense>
  )
}
