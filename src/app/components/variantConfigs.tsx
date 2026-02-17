import type { LandingPageConfig } from './LandingPage'

const SHOWCASE_IMAGES = [
  'https://cdn.sanity.io/images/0pqtth7y/production/01ee15129b28c21bafc68ba2d05e452b7e24cf79-450x800.jpg?fit=max&auto=format',
  'https://cdn.sanity.io/images/0pqtth7y/production/c2a231553d58dcc331f9a0db7f0155f71764d2d5-450x800.jpg?fit=max&auto=format',
  'https://cdn.sanity.io/images/0pqtth7y/production/fffe8c1514d20b87719f2cf01cf55b09be6d1c5a-450x800.jpg?fit=max&auto=format',
  'https://cdn.sanity.io/images/0pqtth7y/production/83958ff0eb01871d3cce6cafd4eb61252c53e1d1-450x800.jpg?fit=max&auto=format',
  'https://cdn.sanity.io/images/0pqtth7y/production/5907b9024a66e55592a51c35e3e32679d3a7f9ba-450x800.jpg?fit=max&auto=format',
]

// --- CONTROL: Baseline ---
// Feature-focused. Mirrors the standard Axon messaging: reach, AI targeting, scale.
export const controlConfig: LandingPageConfig = {
  variant: 'control',
  theme: {
    bg: 'bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950',
    accent: 'bg-blue-600 text-white',
    accentHover: 'hover:bg-blue-500',
    accentGlow: 'shadow-blue-600/30',
    gradientText: 'text-blue-400',
    cardBg: 'bg-white/5',
    ctaBg: 'bg-gradient-to-r from-blue-600/20 to-indigo-600/20',
    ctaText: 'bg-white text-slate-950',
  },
  hero: {
    badge: 'Powered by AppLovin',
    headline: (
      <>
        Advertise your business to{' '}
        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          1B+ daily active users
        </span>
      </>
    ),
    subheadline:
      'Axon helps businesses grow profitably by connecting them with ideal customers. AI-powered precision targeting, interactive ads, and continuous optimization.',
    ctaText: 'Create an Account',
    secondaryCta: 'Learn More',
  },
  stats: [
    { value: '1B+', label: 'Daily Active Users' },
    { value: '6PB', label: 'Data Processed Daily' },
    { value: '140+', label: 'Countries Reached' },
    { value: '24/7', label: 'AI Optimization' },
  ],
  showcaseImages: SHOWCASE_IMAGES,
  features: [
    { icon: '🎯', title: 'Precision Targeting', desc: 'AI finds your ideal customers across a billion mobile users worldwide.' },
    { icon: '📱', title: 'Interactive Ads', desc: 'Engage users with rich, interactive ad formats that drive action.' },
    { icon: '🤖', title: 'AI Optimization', desc: 'Continuous machine learning optimization to maximize your ROAS.' },
    { icon: '📊', title: 'Real-time Analytics', desc: 'Track performance with detailed dashboards and actionable insights.' },
    { icon: '⚡', title: 'Speed Wins', desc: 'Launch campaigns in minutes, not days. Built for velocity.' },
    { icon: '🔄', title: 'Continuous Improvement', desc: 'Our AI never stops learning, constantly improving your campaign performance.' },
  ],
  cta: {
    headline: 'Ready to Grow Your Business?',
    description: 'Join thousands of advertisers already scaling profitably with Axon.',
    ctaText: 'Sign Up Free',
  },
}

// --- VARIANT 1: Social Proof + Urgency ---
// Hypothesis: Leading with proof (before/after, results, trust signals) and urgency
// builds trust and creates a reason to act now.
export const variant1Config: LandingPageConfig = {
  variant: 'v1',
  theme: {
    bg: 'bg-gradient-to-br from-emerald-950 via-teal-950 to-cyan-950',
    accent: 'bg-emerald-500 text-white',
    accentHover: 'hover:bg-emerald-400',
    accentGlow: 'shadow-emerald-500/30',
    gradientText: 'text-emerald-400',
    cardBg: 'bg-white/5',
    ctaBg: 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20',
    ctaText: 'bg-white text-emerald-950',
  },
  hero: {
    badge: '🔥 Limited: Free ad credit for new advertisers',
    headline: (
      <>
        Stop burning budget.{' '}
        <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Start scaling profitably.
        </span>
      </>
    ),
    subheadline:
      'Axon connects your business with ideal customers across 1B+ daily active users. AI-powered targeting that actually delivers ROAS.',
    ctaText: 'Start Advertising Today',
    secondaryCta: 'See Results',
    belowCta: 'No minimum spend · Cancel anytime',
  },
  showcaseImages: SHOWCASE_IMAGES,
  beforeAfter: {
    before: [
      'Wasted ad spend on untargeted campaigns',
      'Manual optimization eating your time',
      'Poor ROAS across ad networks',
      'Limited reach to quality users',
    ],
    after: [
      'AI targets your ideal customers automatically',
      'Continuous optimization runs 24/7',
      'Profitable growth from day one',
      'Access to 1B+ daily active users',
    ],
  },
  testimonials: [
    {
      quote: 'We switched to Axon and our ROAS increased 3x in the first month. The AI targeting is genuinely next level.',
      name: 'Growth Team',
      role: 'Mobile Gaming Studio',
      initials: 'GT',
    },
    {
      quote: 'Axon processes 6PB of data daily to find our best users. No other platform comes close to that scale.',
      name: 'Performance Marketing',
      role: 'E-commerce Brand',
      initials: 'PM',
    },
    {
      quote: 'Setup took minutes, results came in hours. We scaled from test budget to six figures in weeks.',
      name: 'UA Manager',
      role: 'Subscription App',
      initials: 'UA',
    },
  ],
  cta: {
    badge: 'Limited time offer',
    headline: 'Get Free Ad Credit When You Sign Up',
    description: 'Start advertising to 1B+ users today. AI optimization included.',
    ctaText: 'Claim Your Credit',
  },
}

// --- VARIANT 2: Minimal / Single-CTA ---
// Hypothesis: Stripping to essentials — one CTA, outcome-focused stats, AppLovin
// principles as trust signals — reduces friction and increases conversion.
export const variant2Config: LandingPageConfig = {
  variant: 'v2',
  theme: {
    bg: 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950',
    accent: 'bg-white text-gray-950',
    accentHover: 'hover:bg-gray-100',
    accentGlow: 'shadow-white/10',
    gradientText: 'text-white',
    cardBg: 'bg-white/5',
    ctaBg: 'bg-white/5',
    ctaText: 'bg-white text-gray-950',
  },
  hero: {
    badge: 'By AppLovin',
    headline: (
      <>
        Profitable advertising.{' '}
        <span className="text-gray-500">Made simple.</span>
      </>
    ),
    subheadline:
      'Reach over a billion mobile users daily. AI handles the targeting, optimization, and scaling. You just set the budget.',
    ctaText: 'Sign Up Free →',
  },
  stats: [
    { value: '1B+', label: 'Daily Users' },
    { value: '6PB', label: 'Data / Day' },
    { value: '140+', label: 'Countries' },
    { value: '< 5min', label: 'Setup' },
  ],
  showcaseImages: SHOWCASE_IMAGES.slice(0, 3),
  principles: [
    'Product First',
    'Speed Wins',
    'Always Pursue Excellence',
    'Never Stop Hustling',
    'Lead by Doing',
    'Challenge the Status Quo',
  ],
  cta: {
    headline: 'Ready to scale?',
    description: 'Free to start. AI-powered. No minimum spend.',
    ctaText: 'Create Your Account →',
  },
}
