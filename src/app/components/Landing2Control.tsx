'use client'

import { useState } from 'react'
import { SignUpModal } from './SignUpModal'
import { useReferralCode } from '../hooks/useReferralCode'

export function Landing2Control() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const referralCode = useReferralCode()

  return (
    <main className="min-h-screen bg-amber-50">
      {/* A/B Test Indicator */}
      <div className="fixed top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-full font-bold text-sm z-50 shadow-lg">
        PAGE A (Control)
      </div>

      {/* Sign Up Modal */}
      <SignUpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        theme="light"
        referralCode={referralCode}
      />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-amber-900 leading-tight">
            Artisan Coffee,
            <span className="text-amber-600"> Crafted with Love</span>
          </h1>
          <p className="mt-6 text-lg text-amber-700">
            Every cup tells a story. From ethically sourced beans to expert roasting,
            we bring you the finest coffee experience in town.
          </p>
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-amber-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-800 transition"
            >
              Sign Up
            </button>
            <button className="border-2 border-amber-900 text-amber-900 px-8 py-4 rounded-lg font-semibold hover:bg-amber-900 hover:text-white transition">
              Find a Store
            </button>
          </div>
          <div className="mt-12 flex gap-8">
            <div>
              <div className="text-3xl font-bold text-amber-900">15+</div>
              <div className="text-amber-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-900">50K+</div>
              <div className="text-amber-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-900">30+</div>
              <div className="text-amber-600">Locations</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="w-full h-[500px] bg-gradient-to-br from-amber-200 to-amber-300 rounded-3xl flex items-center justify-center">
            <span className="text-9xl">☕</span>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="text-4xl">⭐</div>
              <div>
                <div className="font-bold text-amber-900">4.9 Rating</div>
                <div className="text-amber-600 text-sm">2,394 reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 text-center mb-4">
            Our Signature Blends
          </h2>
          <p className="text-amber-700 text-center max-w-2xl mx-auto mb-12">
            Discover our most loved creations, carefully crafted by our master baristas
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Sunrise Espresso", price: "$4.50", emoji: "☀️", bg: "bg-orange-100" },
              { name: "Velvet Latte", price: "$5.50", emoji: "🥛", bg: "bg-amber-100" },
              { name: "Midnight Mocha", price: "$6.00", emoji: "🌙", bg: "bg-stone-200" },
              { name: "Caramel Dream", price: "$5.75", emoji: "🍯", bg: "bg-yellow-100" },
            ].map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className={`${product.bg} rounded-2xl p-8 flex items-center justify-center h-64 group-hover:scale-105 transition`}>
                  <span className="text-7xl">{product.emoji}</span>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold text-amber-900">{product.name}</h3>
                  <p className="text-amber-600">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-gradient-to-br from-amber-300 to-amber-400 rounded-3xl h-[400px] flex items-center justify-center">
          <span className="text-8xl">🌱</span>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">
            From Bean to Cup
          </h2>
          <p className="text-amber-700 mb-4">
            We partner directly with farmers in Colombia, Ethiopia, and Guatemala to source
            the finest arabica beans. Our commitment to fair trade ensures sustainable
            practices that benefit both communities and the environment.
          </p>
          <p className="text-amber-700 mb-6">
            Every batch is roasted in small quantities to ensure maximum freshness and
            flavor. Our expert roasters bring out the unique characteristics of each origin.
          </p>
          <button className="text-amber-900 font-semibold flex items-center gap-2 hover:gap-4 transition-all">
            Learn Our Story <span>→</span>
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-amber-900 py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Best coffee in the city! The atmosphere is perfect for working or catching up with friends.", name: "Sarah M.", role: "Regular Customer" },
              { text: "Their single-origin Ethiopian blend changed my understanding of what coffee can taste like.", name: "James K.", role: "Coffee Enthusiast" },
              { text: "The staff remembers my order every time. It feels like home here.", name: "Maria L.", role: "Daily Visitor" },
            ].map((testimonial, i) => (
              <div key={i} className="bg-amber-800/50 p-8 rounded-2xl">
                <div className="text-amber-200 mb-4">★★★★★</div>
                <p className="text-white mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-amber-300 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="bg-gradient-to-r from-amber-200 to-amber-300 rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
            Join Our Coffee Club
          </h2>
          <p className="text-amber-700 mb-8 max-w-xl mx-auto">
            Get exclusive access to new blends, special discounts, and brewing tips delivered to your inbox.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-amber-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-800 transition"
          >
            Sign Up Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white px-8 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold mb-4">BrewCraft</div>
            <p className="text-amber-300">Crafting perfect moments, one cup at a time.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-amber-300">
              <a href="#" className="block hover:text-white transition">Menu</a>
              <a href="#" className="block hover:text-white transition">Locations</a>
              <a href="#" className="block hover:text-white transition">Gift Cards</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-amber-300">
              <a href="#" className="block hover:text-white transition">About Us</a>
              <a href="#" className="block hover:text-white transition">Careers</a>
              <a href="#" className="block hover:text-white transition">Press</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-amber-300">
              <p>hello@brewcraft.com</p>
              <p>1-800-COFFEE</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-amber-800 text-center text-amber-400">
          © 2024 BrewCraft. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
