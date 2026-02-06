'use client'

import { usePostHog } from 'posthog-js/react'
import { useState, useEffect } from 'react'

interface SignUpModalProps {
  isOpen: boolean
  onClose: () => void
  theme?: 'dark' | 'light'
  referralCode?: string
}

export function SignUpModal({ isOpen, onClose, theme = 'dark', referralCode = '' }: SignUpModalProps) {
  const posthog = usePostHog()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    code: referralCode,
  })

  // Update code when referralCode prop changes
  useEffect(() => {
    if (referralCode) {
      setFormData(prev => ({ ...prev, code: referralCode }))
    }
  }, [referralCode])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Track sign up in PostHog
    posthog.capture('user_signed_up', {
      referral_code: formData.code,
      has_referral: !!formData.code,
    })

    console.log('Form submitted:', formData)
    onClose()
  }

  const isDark = theme === 'dark'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative w-full max-w-md mx-4 p-8 rounded-2xl shadow-2xl ${
        isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      }`}>
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 text-2xl ${
            isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-2">Sign Up</h2>
        <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Create your account to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className={`block text-sm font-medium mb-1 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border ${
                isDark
                  ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                  : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500'
              } outline-none transition`}
              placeholder="John Doe"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className={`block text-sm font-medium mb-1 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border ${
                isDark
                  ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                  : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500'
              } outline-none transition`}
              placeholder="john@example.com"
              required
            />
          </div>

          {/* Code */}
          <div>
            <label className={`block text-sm font-medium mb-1 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Referral Code (optional)
            </label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border font-mono ${
                isDark
                  ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                  : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500'
              } outline-none transition`}
              placeholder="XXXX-XXXX"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-semibold text-lg transition ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
