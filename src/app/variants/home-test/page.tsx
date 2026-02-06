'use client'

import { Suspense } from 'react'
import { HomeVariant } from '../../components/HomeVariant'

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
    </div>
  )
}

export default function HomeVariantPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HomeVariant />
    </Suspense>
  )
}
