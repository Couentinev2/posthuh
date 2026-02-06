'use client'

import { useState } from 'react'
import { SignUpModal } from './SignUpModal'
import { useReferralCode } from '../hooks/useReferralCode'

export function Landing2Variant() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const referralCode = useReferralCode()

  return (
    <main className="min-h-screen bg-stone-900">
      {/* A/B Test Indicator */}
      <div className="fixed top-4 right-4 bg-amber-500 text-stone-900 px-4 py-2 rounded-full font-bold text-sm z-50 shadow-lg">
        PAGE B (Variant)
      </div>

      {/* Sign Up Modal */}
      <SignUpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        theme="dark"
        referralCode={referralCode}
      />

      {/* Hero Section - VARIANT: Dark theme, minimalist, premium feel */}
      <section className="max-w-7xl mx-auto px-8 py-24 text-center">
        <p className="text-amber-500 uppercase tracking-widest text-sm mb-4">Est. 2009</p>
        <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
          Coffee, Elevated.
        </h1>
        <p className="mt-6 text-xl text-stone-400 max-w-xl mx-auto">
          Single-origin beans. Expert roasting. Delivered to your door.
        </p>
        <div className="mt-10">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-amber-500 text-stone-900 px-10 py-4 rounded-none font-semibold text-lg hover:bg-amber-400 transition uppercase tracking-wider"
          >
            Sign Up
          </button>
        </div>
        <div className="mt-20 flex justify-center">
          <div className="w-64 h-64 bg-gradient-to-br from-amber-700 to-amber-900 rounded-full flex items-center justify-center shadow-2xl shadow-amber-900/50">
            <span className="text-8xl">☕</span>
          </div>
        </div>
      </section>

      {/* Featured - VARIANT: Single product focus */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg h-[400px] flex items-center justify-center">
              <span className="text-9xl">🫘</span>
            </div>
            <div>
              <p className="text-amber-500 uppercase tracking-widest text-sm mb-2">Featured Blend</p>
              <h2 className="text-4xl font-serif text-white mb-4">
                Ethiopian Yirgacheffe
              </h2>
              <p className="text-stone-400 mb-6 leading-relaxed">
                Bright and complex with notes of bergamot, jasmine, and stone fruit.
                Sourced from small-holder farmers in the Gedeo Zone. Light roasted to
                preserve its delicate floral character.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-bold text-white">$24</span>
                <span className="text-stone-500">/ 12oz bag</span>
              </div>
              <button className="bg-white text-stone-900 px-8 py-4 font-semibold hover:bg-stone-200 transition uppercase tracking-wider">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process - VARIANT: Visual timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-serif text-white text-center mb-16">
            From Farm to Cup
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Source", desc: "Direct trade with farmers", icon: "🌱" },
              { step: "02", title: "Roast", desc: "Small batch, weekly", icon: "🔥" },
              { step: "03", title: "Pack", desc: "Sealed for freshness", icon: "📦" },
              { step: "04", title: "Deliver", desc: "To your doorstep", icon: "🚚" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-amber-500 text-sm mb-2">{item.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription CTA - VARIANT: Subscription focus */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-8">
          <div className="bg-gradient-to-r from-amber-900 to-amber-800 p-12 text-center">
            <h2 className="text-3xl font-serif text-white mb-4">
              Never Run Out of Coffee
            </h2>
            <p className="text-amber-200 mb-8 max-w-xl mx-auto">
              Subscribe and save 15%. Fresh beans delivered on your schedule.
              Skip or cancel anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-white text-stone-900 px-8 py-4 font-semibold hover:bg-stone-200 transition uppercase tracking-wider"
              >
                Sign Up & Subscribe
              </button>
              <button className="border border-white text-white px-8 py-4 font-semibold hover:bg-white/10 transition uppercase tracking-wider">
                Gift a Subscription
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews - VARIANT: Star rating focus */}
      <section className="bg-stone-800 py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <div className="text-amber-500 text-3xl mb-4">★★★★★</div>
          <p className="text-4xl font-serif text-white mb-2">4.9 out of 5</p>
          <p className="text-stone-500 mb-12">Based on 2,394 reviews</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "The best coffee I've ever had at home. Seriously.", name: "Alex R." },
              { text: "Subscription is so convenient. Always fresh.", name: "Jordan M." },
              { text: "Worth every penny. Can't go back to store-bought.", name: "Taylor S." },
            ].map((review, i) => (
              <div key={i} className="border border-stone-700 p-6">
                <div className="text-amber-500 mb-3">★★★★★</div>
                <p className="text-white mb-4">&ldquo;{review.text}&rdquo;</p>
                <p className="text-stone-500 text-sm">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 px-8 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif text-white">BrewCraft</div>
          <div className="flex gap-8 text-stone-500">
            <a href="#" className="hover:text-white transition">Shop</a>
            <a href="#" className="hover:text-white transition">Subscribe</a>
            <a href="#" className="hover:text-white transition">About</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
          <div className="text-stone-600">© 2024 BrewCraft</div>
        </div>
      </footer>
    </main>
  )
}
