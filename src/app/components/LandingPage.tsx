'use client'

import { usePostHog } from 'posthog-js/react'
import Image from 'next/image'

// --- Types ---

interface HeroConfig {
  badge: string
  headline: React.ReactNode
  subheadline: string
  ctaText: string
  secondaryCta?: string
  belowCta?: string
}

interface StatItem {
  value: string
  label: string
}

interface FeatureItem {
  icon: string
  title: string
  desc: string
}

interface TestimonialItem {
  quote: string
  name: string
  role: string
  initials: string
}

interface BeforeAfterConfig {
  before: string[]
  after: string[]
}

interface CtaConfig {
  badge?: string
  headline: string
  description: string
  ctaText: string
}

interface ThemeConfig {
  bg: string
  accent: string
  accentHover: string
  accentGlow: string
  gradientText: string
  cardBg: string
  ctaBg: string
  ctaText: string
}

export interface LandingPageConfig {
  variant: 'control' | 'v1' | 'v2'
  theme: ThemeConfig
  hero: HeroConfig
  stats?: StatItem[]
  features?: FeatureItem[]
  showcaseImages?: string[]
  testimonials?: TestimonialItem[]
  beforeAfter?: BeforeAfterConfig
  principles?: string[]
  cta: CtaConfig
}

// --- Component ---

export function LandingPage({ config }: { config: LandingPageConfig }) {
  const posthog = usePostHog()
  const loginUrl = `https://ads.axon.ai/auth/signup?ref=${config.variant}`

  const handleCtaClick = () => {
    const url = loginUrl
    if (posthog) {
      posthog.capture('signed_up', {
        variant: config.variant,
        ref: config.variant,
      })
      setTimeout(() => {
        window.location.href = url
      }, 300)
    } else {
      window.location.href = url
    }
  }

  const { theme, hero, stats, features, showcaseImages, testimonials, beforeAfter, principles, cta } = config

  return (
    <main className={`min-h-screen ${theme.bg}`}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-black/20 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://axon.ai/logo-axon.svg" alt="Axon" className="h-7 brightness-0 invert" />
        </div>
        <button
          onClick={handleCtaClick}
          className={`${theme.accent} px-5 py-2 rounded-full font-medium text-sm hover:opacity-90 transition cursor-pointer`}
        >
          Sign Up
        </button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-300 mb-6">
          {hero.badge}
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white max-w-4xl leading-tight">
          {hero.headline}
        </h1>
        <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
          {hero.subheadline}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleCtaClick}
            className={`${theme.accent} px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg ${theme.accentGlow} cursor-pointer`}
          >
            {hero.ctaText}
          </button>
          {hero.secondaryCta && (
            <button className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition cursor-pointer">
              {hero.secondaryCta}
            </button>
          )}
        </div>
        {hero.belowCta && (
          <p className="mt-4 text-sm text-gray-400">{hero.belowCta}</p>
        )}
      </section>

      {/* Showcase Images */}
      {showcaseImages && (
        <section className="px-8 py-8 max-w-6xl mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide justify-center">
            {showcaseImages.map((src, i) => (
              <div key={i} className="flex-shrink-0 snap-center">
                <Image
                  src={src}
                  alt={`Axon ad example ${i + 1}`}
                  width={180}
                  height={320}
                  className="rounded-2xl shadow-lg shadow-black/30"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Stats */}
      {stats && (
        <section className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 py-16 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 mt-2">{stat.label}</div>
            </div>
          ))}
        </section>
      )}

      {/* Features Grid */}
      {features && (
        <section className="px-8 py-16 max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Why Advertisers Choose Axon
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className={`${theme.cardBg} backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Before/After */}
      {beforeAfter && (
        <section className="px-8 py-16 max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Before vs After Axon
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-500/10 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20">
              <h3 className="text-xl font-semibold text-red-400 mb-4">Without Axon</h3>
              <ul className="space-y-3 text-gray-300">
                {beforeAfter.before.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-red-400">&#10007;</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-emerald-500/10 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/20">
              <h3 className="text-xl font-semibold text-emerald-400 mb-4">With Axon</h3>
              <ul className="space-y-3 text-gray-300">
                {beforeAfter.after.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-emerald-400">&#10003;</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Principles */}
      {principles && (
        <section className="px-8 py-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Our Principles
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {principles.map((p, i) => (
              <div key={i} className={`${theme.cardBg} backdrop-blur-sm rounded-xl p-5 text-center border border-white/5`}>
                <p className="text-white font-medium">{p}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials && (
        <section className="px-8 py-16 max-w-6xl mx-auto">
          <div className={`grid ${testimonials.length === 1 ? 'max-w-3xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8`}>
            {testimonials.map((t, i) => (
              <div key={i} className={`${theme.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/10`}>
                <p className="text-lg text-gray-200 mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${theme.accent} rounded-full flex items-center justify-center font-bold text-sm`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-gray-400 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="px-8 py-24">
        <div className={`max-w-4xl mx-auto ${theme.ctaBg} backdrop-blur-sm rounded-3xl p-12 text-center border border-white/10`}>
          {cta.badge && (
            <div className="inline-block bg-red-500/20 px-4 py-2 rounded-full text-sm text-red-200 mb-4">
              {cta.badge}
            </div>
          )}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {cta.headline}
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            {cta.description}
          </p>
          <button
            onClick={handleCtaClick}
            className={`${theme.ctaText} px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition cursor-pointer`}
          >
            {cta.ctaText}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://axon.ai/logo-axon.svg" alt="Axon" className="h-6 brightness-0 invert" />
          </div>
          <div className="flex gap-8 text-gray-400">
            <a href="https://axon.ai" className="hover:text-white transition">Home</a>
            <a href="https://support.axon.ai" className="hover:text-white transition">Support</a>
            <a href="https://www.applovin.com/privacy" className="hover:text-white transition">Privacy</a>
            <a href="https://www.applovin.com/terms" className="hover:text-white transition">Terms</a>
          </div>
          <div className="text-gray-500">&copy; 2025 AppLovin. All rights reserved.</div>
        </div>
      </footer>
    </main>
  )
}
