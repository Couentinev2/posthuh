'use client'

import { useState } from 'react'
import { SignUpModal } from './SignUpModal'
import { useReferralCode } from '../hooks/useReferralCode'

export function HomeVariant() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const referralCode = useReferralCode()

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900">
      {/* A/B Test Indicator */}
      <div className="fixed top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full font-bold text-sm z-50 shadow-lg">
        PAGE B (Variant)
      </div>

      {/* Sign Up Modal */}
      <SignUpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        theme="dark"
        referralCode={referralCode}
      />

      {/* Hero Section - VARIANT: Different headline, green theme, urgency-focused */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-32">
        <div className="inline-block bg-red-500/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-red-200 mb-6 animate-pulse">
          Limited Time: 50% Off First 3 Months
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white max-w-4xl leading-tight">
          Stop Wasting Time on
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Manual Tasks</span>
        </h1>
        <p className="mt-6 text-xl text-gray-300 max-w-2xl">
          Join 10,000+ companies that automated their workflow and saved 20+ hours per week.
          Start your free trial today - no credit card required.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/30"
          >
            Sign Up Free
          </button>
          <button className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition">
            See How It Works
          </button>
        </div>
        <p className="mt-4 text-sm text-gray-400">No credit card required - Setup in 2 minutes</p>
      </section>

      {/* Social Proof - VARIANT: Customer logos instead of stats */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <p className="text-center text-gray-400 mb-8">Trusted by innovative teams worldwide</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
          {["Acme Corp", "TechStart", "GlobalCo", "InnovateLabs"].map((company, i) => (
            <div key={i} className="text-2xl font-bold text-white">{company}</div>
          ))}
        </div>
      </section>

      {/* Benefits - VARIANT: Problem/Solution format */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Before vs After NovaTech
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-red-500/10 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20">
            <h3 className="text-xl font-semibold text-red-400 mb-4">Without NovaTech</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Hours spent on repetitive tasks</li>
              <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Data scattered across tools</li>
              <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Missed insights and opportunities</li>
              <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Slow decision making</li>
            </ul>
          </div>
          <div className="bg-emerald-500/10 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-emerald-400 mb-4">With NovaTech</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Automate 80% of manual work</li>
              <li className="flex items-center gap-2"><span className="text-emerald-400">✓</span> All data in one dashboard</li>
              <li className="flex items-center gap-2"><span className="text-emerald-400">✓</span> AI-powered recommendations</li>
              <li className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Real-time analytics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonial - VARIANT: Single powerful testimonial */}
      <section className="px-8 py-16">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-3xl p-12 text-center border border-white/10">
          <div className="text-5xl mb-6">&ldquo;</div>
          <p className="text-2xl text-white mb-6">
            NovaTech saved us 30 hours per week and increased our conversion rate by 47%.
            It&apos;s the best investment we&apos;ve made this year.
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">JD</div>
            <div className="text-left">
              <div className="text-white font-semibold">John Doe</div>
              <div className="text-gray-400">CEO, TechStart Inc.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - VARIANT: Urgency-focused */}
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-3xl p-12 text-center border border-white/10">
          <div className="inline-block bg-red-500/20 px-4 py-2 rounded-full text-sm text-red-200 mb-4">
            Offer ends in 48 hours
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get 50% Off Your First 3 Months
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Join now and start automating your workflow today.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-emerald-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition"
          >
            Sign Up & Claim Discount
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-bold text-white">NovaTech</div>
          <div className="flex gap-8 text-gray-400">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Support</a>
          </div>
          <div className="text-gray-500">© 2024 NovaTech. All rights reserved.</div>
        </div>
      </footer>
    </main>
  )
}
