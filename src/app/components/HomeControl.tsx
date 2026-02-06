'use client'

import { useState } from 'react'
import { SignUpModal } from './SignUpModal'
import { useReferralCode } from '../hooks/useReferralCode'

export function HomeControl() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const referralCode = useReferralCode()

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* A/B Test Indicator */}
      <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-full font-bold text-sm z-50 shadow-lg">
        PAGE A (Control)
      </div>

      {/* Sign Up Modal */}
      <SignUpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        theme="dark"
        referralCode={referralCode}
      />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-32">
        <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-purple-200 mb-6">
          Introducing NovaTech 2.0
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white max-w-4xl leading-tight">
          Build the Future with
          <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"> AI-Powered </span>
          Solutions
        </h1>
        <p className="mt-6 text-xl text-gray-300 max-w-2xl">
          Transform your workflow with cutting-edge artificial intelligence.
          Automate tasks, gain insights, and scale faster than ever before.
        </p>
        <div className="mt-10 flex gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-cyan-500/30"
          >
            Sign Up Free
          </button>
          <button className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 py-16 max-w-6xl mx-auto">
        {[
          { number: "10K+", label: "Active Users" },
          { number: "99.9%", label: "Uptime" },
          { number: "50M+", label: "Tasks Automated" },
          { number: "150+", label: "Countries" },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-white">{stat.number}</div>
            <div className="text-gray-400 mt-2">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features Grid */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Everything You Need to Succeed
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Process millions of data points in seconds with our optimized engine." },
            { icon: "🔒", title: "Enterprise Security", desc: "Bank-level encryption and compliance with SOC2, GDPR, and HIPAA." },
            { icon: "🔄", title: "Seamless Integration", desc: "Connect with 500+ tools including Slack, Salesforce, and more." },
            { icon: "📊", title: "Real-time Analytics", desc: "Get instant insights with beautiful dashboards and reports." },
            { icon: "🤖", title: "AI Automation", desc: "Let our AI handle repetitive tasks while you focus on growth." },
            { icon: "🌍", title: "Global Scale", desc: "Deploy worldwide with our distributed cloud infrastructure." },
          ].map((feature, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm rounded-3xl p-12 text-center border border-white/10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Join thousands of companies already using NovaTech to accelerate their growth.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-purple-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition"
          >
            Sign Up Now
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
