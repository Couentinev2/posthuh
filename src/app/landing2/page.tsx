'use client'

import { Suspense } from 'react'
import { Landing2Control } from '../components/Landing2Control'

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-amber-600"></div>
    </div>
  )
}

export default function Landing2Page() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Landing2Control />
    </Suspense>
  )
}
