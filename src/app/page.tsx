'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Search,
  ShieldCheck,
  Zap,
  Truck,
  Headphones,
  Lock,
  MessageCircle,
  Package,
  ArrowRight,
  Check,
  TrendingUp,
  Globe,
  MessagesSquare,
  GraduationCap,
  Network,
  Star,
  Quote,
  Send,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import {
  type Currency,
} from '@/lib/currency'

// ---------- Types ----------
type Testimonial = {
  id: string
  name: string
  role: string
  city: string | null
  message: string
  rating: number
}

// ---------- WhatsApp number ----------
const WHATSAPP = '923315280821'
const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export default function Home() {
  const [currency, setCurrency] = useState<Currency>('PKR')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  // ---- Fetch testimonials ----
  useEffect(() => {
    async function load() {
      try {
        const tRes = await fetch('/api/testimonials')
        setTestimonials(await tRes.json())
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // ---- Scroll listener ----
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Membership', href: '#membership' },
    { label: 'Resellers', href: '#resellers' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      {/* ===== Top bar ===== */}
      <TopBar />

      {/* ===== Header ===== */}
      <Header
        navItems={navItems}
        currency={currency}
        setCurrency={setCurrency}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        scrolled={scrolled}
      />

      <main className="flex-1">
        {/* ===== Hero ===== */}
        <Hero />

        {/* ===== Marquee strip ===== */}
        <MarqueeStrip />

        {/* ===== Membership ===== */}
        <Hustlers />

        {/* ===== Resellers Portal ===== */}
        <ResellersPortal />

        {/* ===== Testimonials ===== */}
        <Testimonials testimonials={testimonials} loading={loading} />

        {/* ===== CTA ===== */}
        <FinalCTA />
      </main>

      {/* ===== Footer ===== */}
      <Footer currency={currency} setCurrency={setCurrency} />
    </div>
  )
}

// ===================== TOP BAR =====================
function TopBar() {
  return (
    <div className="hidden md:block border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-9 items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure checkout · Instant delivery
            </span>
            <span className="hidden lg:flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" />
              Fast shipping across Pakistan
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={waLink('Hello Mrsham, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp +92 331 5280821
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

// ===================== HEADER =====================
function Header({
  navItems,
  currency,
  setCurrency,
  mobileOpen,
  setMobileOpen,
  scrolled,
}: {
  navItems: { label: string; href: string }[]
  currency: Currency
  setCurrency: (c: Currency) => void
  mobileOpen: boolean
  setMobileOpen: (v: boolean) => void
  scrolled: boolean
}) {
  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-zinc-200 bg-white/80 backdrop-blur-xl'
          : 'border-transparent bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white font-extrabold">
              M
            </div>
            <span className="text-lg font-extrabold tracking-tight text-zinc-900">
              Mrsham<span className="text-zinc-400">.com</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors rounded-md hover:bg-zinc-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Currency switch */}
            <div className="hidden sm:flex items-center rounded-md border border-zinc-200 p-0.5 text-xs">
              <button
                onClick={() => setCurrency('PKR')}
                className={`px-2.5 py-1 rounded ${
                  currency === 'PKR'
                    ? 'bg-zinc-900 text-white font-semibold'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                Rs PKR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded ${
                  currency === 'USD'
                    ? 'bg-zinc-900 text-white font-semibold'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                $ USD
              </button>
            </div>

            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-zinc-900 text-white hover:bg-zinc-800"
            >
              <a
                href={waLink('Hello Mrsham, I want to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 mr-1.5" />
                WhatsApp
              </a>
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-zinc-600 hover:text-zinc-900"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-zinc-200 bg-white"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-md"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-2 pt-3 border-t border-zinc-200 mt-3">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    currency === 'PKR'
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  Rs PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    currency === 'USD'
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  $ USD
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// ===================== HERO =====================
function Hero() {
  const [query, setQuery] = useState('')
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid" />
      {/* Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-zinc-900/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-zinc-900/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs text-zinc-500 mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Trusted by creators & resellers in Pakistan
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
          >
            <span className="block text-zinc-900">Upgrade Your</span>
            <span className="block gradient-text">Brand &amp; Business</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-500"
          >
            Digital tools, physical products, courses, setup and brand
            services to power your brand, all in one place at Mrsham.com.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 w-full max-w-xl"
          >
            <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-1.5 focus-within:border-zinc-400 transition-colors shadow-sm">
              <Search className="h-5 w-5 text-zinc-400 ml-2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search our website..."
                className="flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none px-1 py-2"
              />
              <Button
                size="sm"
                className="bg-zinc-900 text-white hover:bg-zinc-800"
                onClick={() => {
                  const el = document.getElementById('membership')
                  el?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Explore
              </Button>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { label: 'Build Your Brand', href: '#membership' },
              { label: 'Reseller Program', href: '#resellers' },
              { label: 'Membership', href: '#membership' },
              { label: 'Contact Us', href: '#contact' },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:border-zinc-400 hover:text-zinc-900 transition-colors"
              >
                {l.label}
                <ArrowRight className="h-3 w-3" />
              </a>
            ))}
          </motion.div>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl"
          >
            {[
              { icon: Zap, label: 'Instant delivery' },
              { icon: ShieldCheck, label: 'Secure checkout' },
              { icon: Headphones, label: 'Real support' },
              { icon: Globe, label: 'Nationwide' },
            ].map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-600"
              >
                <f.icon className="h-4 w-4 text-zinc-900 shrink-0" />
                {f.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ===================== MARQUEE STRIP =====================
function MarqueeStrip() {
  const items = [
    'Digital Tools',
    'Physical Goods',
    'Premium Apps',
    'Instant delivery',
    'Secure checkout',
    'Canva Pro',
    'CapCut Pro',
    'Design Assets',
    'Premium Templates',
    'The Hustlers',
    'Brand Setup',
    'Reseller Portal',
    'Growth Resources',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="border-y border-zinc-200 bg-zinc-50 overflow-hidden py-4">
      <div className="flex w-max animate-marquee gap-8">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <span className="text-zinc-400">{item}</span>
            <span className="text-zinc-300">•</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===================== HUSTLERS (Membership) =====================
function Hustlers() {
  const features = [
    { icon: MessagesSquare, label: 'Private Community' },
    { icon: GraduationCap, label: 'Weekly Sessions' },
    { icon: Package, label: '100+ Resources' },
    { icon: Network, label: 'Networking' },
  ]
  const perks = [
    'Private community access',
    'Weekly session with the founder',
    '100+ asset packs and templates',
    'Networking and collaboration channels',
    'Member only live Q&A',
    'New resources added monthly',
  ]
  return (
    <section id="membership" className="py-20 lg:py-24 bg-zinc-50/60 border-y border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
              Monthly Membership
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
              The Hustlers
            </h2>
            <p className="mt-2 text-xl text-zinc-700">
              Learn, Build, Network, Grow
            </p>
            <p className="mt-4 text-zinc-500 max-w-md">
              Private community, weekly live sessions with the founder,
              and 100+ member resources for freelancers, creators, and founders.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {features.map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-700"
                >
                  <f.icon className="h-4 w-4 text-zinc-900 shrink-0" />
                  {f.label}
                </div>
              ))}
            </div>

            <Button
              asChild
              className="mt-6 bg-zinc-900 text-white hover:bg-zinc-800"
            >
              <a href="#contact">
                Explore The Hustlers
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </a>
            </Button>
          </div>

          {/* Right - pricing card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 glow-dark shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white font-extrabold">
                  M
                </div>
                <span className="font-bold text-zinc-900">The Hustlers</span>
              </div>
              <Badge className="bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-0">
                Private Community
              </Badge>
            </div>

            <p className="mt-4 text-sm text-zinc-500">
              Community, live sessions, and resources
            </p>

            <div className="mt-4 flex items-end gap-2">
              <span className="text-sm text-zinc-400 line-through">PKR 4,999</span>
              <span className="text-4xl font-extrabold text-zinc-900">PKR 2,999</span>
              <span className="text-sm text-zinc-400 mb-1">/ month</span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">Founding price</p>

            <ul className="mt-5 space-y-2.5">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-zinc-700">
                  <Check className="h-4 w-4 mt-0.5 text-zinc-900 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <Button
              asChild
              className="mt-6 w-full bg-zinc-900 text-white hover:bg-zinc-800"
            >
              <a
                href={waLink('Hello Mrsham, I want to join The Hustlers membership.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn More
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ===================== RESELLERS PORTAL =====================
function ResellersPortal() {
  const { toast } = useToast()
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [catalog, setCatalog] = useState<
    { name: string; wholesalePKR: number; moq: number }[] | null
  >(null)

  const submit = async () => {
    if (!key.trim()) {
      toast({ title: 'Please enter your access key.', variant: 'destructive' })
      return
    }
    setLoading(true)
    setCatalog(null)
    try {
      const res = await fetch('/api/reseller', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
      })
      const data = await res.json()
      if (data.valid) {
        toast({ title: 'Access granted!', description: data.message })
        setCatalog(data.catalog)
      } else {
        toast({ title: 'Access denied', description: data.message, variant: 'destructive' })
      }
    } catch {
      toast({ title: 'Server error', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="resellers" className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: info */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
              For Resellers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
              Reseller Portal
            </h2>
            <p className="mt-2 text-zinc-500">
              Enter your key to access wholesale catalog
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  icon: Lock,
                  title: 'Key-Based Access',
                  desc: 'Only verified resellers with access keys can view wholesale pricing.',
                },
                {
                  icon: TrendingUp,
                  title: 'Wholesale Pricing',
                  desc: 'Special rates not available anywhere else, built for volume buyers.',
                },
                {
                  icon: Headphones,
                  title: 'Personal Support',
                  desc: 'Our team manages every order manually for maximum satisfaction.',
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 shrink-0">
                    <f.icon className="h-4 w-4 text-zinc-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-zinc-900">{f.title}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="bg-zinc-900 text-white hover:bg-zinc-800">
                Enter Resellers Portal
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <a
                  href={waLink('Hello Mrsham, I want to become a reseller.')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 mr-1.5" />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Right: access form */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Lock className="h-4 w-4 text-zinc-900" />
              <span className="text-sm font-semibold text-zinc-900">Reseller Access</span>
            </div>
            <p className="text-xs text-zinc-400">
              Preview: Wholesale catalog unlocks after access
            </p>

            <div className="mt-5">
              <label className="text-xs text-zinc-500">Access Key</label>
              <div className="mt-1.5 flex gap-2">
                <Input
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="MRSHAM-RESELLER-••••"
                  className="bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 font-mono text-sm tracking-wide"
                  onKeyDown={(e) => e.key === 'Enter' && submit()}
                />
                <Button
                  onClick={submit}
                  disabled={loading}
                  className="bg-zinc-900 text-white hover:bg-zinc-800 shrink-0"
                >
                  {loading ? 'Checking...' : 'Unlock'}
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-zinc-400">
                Try: <code className="text-zinc-600">MRSHAM-RESELLER-2024</code>
              </p>
            </div>

            <AnimatePresence>
              {catalog && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-5"
                >
                  <div className="text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Wholesale Catalog
                  </div>
                  <div className="rounded-xl border border-zinc-200 divide-y divide-zinc-100 overflow-hidden">
                    {catalog.map((c) => (
                      <div
                        key={c.name}
                        className="flex items-center justify-between px-3 py-2.5 text-sm hover:bg-zinc-50"
                      >
                        <span className="text-zinc-800">{c.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-zinc-400 text-xs">MOQ {c.moq}</span>
                          <span className="font-bold text-zinc-900">
                            Rs {c.wholesalePKR.toLocaleString('en-PK')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className="mt-3 w-full bg-zinc-900 text-white hover:bg-zinc-800"
                  >
                    <a
                      href={waLink('Hello Mrsham, I want to place a wholesale order from the reseller catalog.')}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Place Wholesale Order
                    </a>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

// ===================== TESTIMONIALS =====================
function Testimonials({
  testimonials,
  loading,
}: {
  testimonials: Testimonial[]
  loading: boolean
}) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (testimonials.length === 0) return
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [testimonials.length])

  const current = testimonials[idx]

  return (
    <section className="py-20 lg:py-24 bg-zinc-50/60 border-y border-zinc-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            What Our Clients Say
          </h2>
        </div>

        {loading ? (
          <div className="h-48 rounded-2xl border border-zinc-200 bg-white animate-pulse" />
        ) : current ? (
          <div className="relative rounded-2xl border border-zinc-200 bg-white p-8 sm:p-10 text-center shadow-sm">
            <Quote className="mx-auto h-8 w-8 text-zinc-300" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mt-4 text-zinc-700 text-base sm:text-lg leading-relaxed">
                  {current.message}
                </p>
                <div className="mt-6 flex items-center justify-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-zinc-900 text-zinc-900" />
                  ))}
                </div>
                <div className="mt-4">
                  <div className="font-bold text-zinc-900">{current.name}</div>
                  <div className="text-xs text-zinc-400">
                    {current.role}
                    {current.city ? `, ${current.city}` : ''}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : null}

        {testimonials.length > 0 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === idx ? 'w-8 bg-zinc-900' : 'w-1.5 bg-zinc-300'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ===================== FINAL CTA =====================
function FinalCTA() {
  const [email, setEmail] = useState('')
  const { toast } = useToast()
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 p-8 sm:p-12 text-center">
          <div className="absolute inset-0 hero-grid opacity-50" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-zinc-900/5 blur-[100px] rounded-full" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
              Ready to upgrade your brand?
            </h2>
            <p className="mt-3 text-zinc-500 max-w-xl mx-auto">
              Join thousands of creators and resellers who trust Mrsham.com for
              digital tools, products, and growth services.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-white border-zinc-200 text-zinc-900 placeholder:text-zinc-400"
              />
              <Button
                className="bg-zinc-900 text-white hover:bg-zinc-800 shrink-0"
                onClick={() => {
                  if (!email.includes('@')) {
                    toast({ title: 'Please enter a valid email.', variant: 'destructive' })
                    return
                  }
                  toast({ title: 'Subscribed!', description: 'Welcome to Mrsham.com newsletter.' })
                  setEmail('')
                }}
              >
                <Send className="h-4 w-4 mr-1.5" />
                Subscribe
              </Button>
            </div>
            <p className="mt-3 text-xs text-zinc-400">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ===================== FOOTER =====================
function Footer({
  currency,
  setCurrency,
}: {
  currency: Currency
  setCurrency: (c: Currency) => void
}) {
  const cols = [
    {
      title: 'Explore',
      links: ['Membership', 'Reseller Portal', 'The Hustlers', 'Brand Setup', 'Growth Resources'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Contact', 'Careers', 'Press Kit', 'Partners'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Track Order', 'Refund Policy', 'Privacy Policy', 'Terms of Service'],
    },
  ]
  return (
    <footer id="contact" className="mt-auto bg-white border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white font-extrabold">
                M
              </div>
              <span className="text-lg font-extrabold tracking-tight text-zinc-900">
                Mrsham<span className="text-zinc-400">.com</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-zinc-500 max-w-sm">
              Digital tools, physical products, courses, setup and brand
              services to power your brand. Trusted by creators and resellers
              across Pakistan.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {/* currency */}
              <div className="flex items-center rounded-md border border-zinc-200 p-0.5 text-xs">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-2.5 py-1 rounded ${
                    currency === 'PKR'
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  Rs PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2.5 py-1 rounded ${
                    currency === 'USD'
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  $ USD
                </button>
              </div>
            </div>
            <a
              href={waLink('Hello Mrsham, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-zinc-700 hover:text-zinc-900"
            >
              <MessageCircle className="h-4 w-4" />
              +92 331 5280821
            </a>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-zinc-900">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Mrsham.com — All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {['Instagram', 'YouTube', 'TikTok'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
