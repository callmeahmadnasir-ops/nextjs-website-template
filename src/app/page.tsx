'use client'

import { useState, useEffect, createElement } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'
import {
  Menu,
  X,
  Sun,
  Moon,
  Search,
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  Star,
  Quote,
  Send,
  Check,
  ShieldCheck,
  Zap,
  Headphones,
  Globe,
  Truck,
  Palette,
  Video,
  Tv,
  Music,
  Youtube,
  ShieldCheck as Shield,
  Globe as GlobeIcon,
  PenTool,
  NotebookPen,
  SpellCheck,
  FileText,
  Film,
  Package,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { type Currency, convertPrice } from '@/lib/currency'

// ---------- Types ----------
type Tool = {
  id: string
  name: string
  slug: string
  description: string | null
  category: string
  pricePKR: number
  oldPricePKR: number | null
  icon: string | null
  tag: string | null
  badge: string | null
  rating: number
}

type Testimonial = {
  id: string
  name: string
  role: string
  city: string | null
  message: string
  rating: number
}

// ---------- WhatsApp number ----------
const WHATSAPP = '923470190568'
const EMAIL = 'Contact@mrsham.com'
const PHONE_DISPLAY = '+92 347 0190568'
const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

// ---------- Icon map ----------
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette,
  Video,
  Tv,
  Music,
  Youtube,
  ShieldCheck: Shield,
  Globe: GlobeIcon,
  PenTool,
  NotebookPen,
  SpellCheck,
  FileText,
  Film,
  Package,
}
function getIcon(name: string | null) {
  if (!name) return Package
  return iconMap[name] ?? Package
}
function IconRenderer({ name, className }: { name: string | null; className?: string }) {
  return createElement(getIcon(name), { className })
}

export default function Home() {
  const [currency, setCurrency] = useState<Currency>('PKR')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [tools, setTools] = useState<Tool[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [tRes, tmRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/testimonials'),
        ])
        setTools(await tRes.json())
        setTestimonials(await tmRes.json())
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Tools', href: '#tools' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header
        navItems={navItems}
        currency={currency}
        setCurrency={setCurrency}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        scrolled={scrolled}
      />

      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <Tools tools={tools} currency={currency} loading={loading} />
        <Features />
        <StatsBand />
        <Testimonials testimonials={testimonials} loading={loading} />
        <FinalCTA />
      </main>

      <Footer currency={currency} setCurrency={setCurrency} />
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
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-xl'
          : 'border-transparent bg-background'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <img
              src="/mrsham-logo.png"
              alt="Mrsham logo"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="font-serif text-lg font-medium tracking-tight">
              Mrsham
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Currency switch */}
            <div className="hidden sm:flex items-center rounded-full border border-border p-0.5 text-xs">
              <button
                onClick={() => setCurrency('PKR')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'PKR'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                PKR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'USD'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                USD
              </button>
            </div>

            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex h-8 rounded-full bg-primary text-primary-foreground hover:opacity-90 px-4"
            >
              <a
                href={waLink('Hello Mrsham, I want to buy a tool.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy now
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </a>
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="md:hidden overflow-hidden border-t border-border bg-background"
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-base font-serif hover:bg-muted rounded-lg"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-2 pt-3 border-t border-border mt-3">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`flex-1 px-3 py-2 rounded-full text-xs ${
                    currency === 'PKR'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 px-3 py-2 rounded-full text-xs ${
                    currency === 'USD'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  USD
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
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 dot-grid" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8"
        >
          Buy &middot; Tools &middot; Subscriptions
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight"
        >
          Premium tools,
          <br />
          <span className="italic text-muted-foreground">instant delivery.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground"
        >
          Buy Canva Pro, CapCut, Nord VPN, Netflix, Spotify and 50+ premium
          tools with instant delivery and secure checkout at Mrsham.com.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            asChild
            className="h-11 rounded-full bg-primary text-primary-foreground hover:opacity-90 px-6"
          >
            <a href="#tools" className="flex items-center">
              Browse tools
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </a>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="h-11 rounded-full hover:bg-muted px-6"
          >
            <a
              href={waLink('Hello Mrsham, I want to buy a tool.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              Order on WhatsApp
              <ArrowUpRight className="h-4 w-4 ml-1.5" />
            </a>
          </Button>
        </motion.div>

        {/* trust pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground"
        >
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5" /> Instant delivery
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout
          </span>
          <span className="flex items-center gap-1.5">
            <Headphones className="h-3.5 w-3.5" /> Real support
          </span>
          <span className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5" /> Nationwide
          </span>
        </motion.div>
      </div>
    </section>
  )
}

// ===================== MARQUEE STRIP =====================
function MarqueeStrip() {
  const items = [
    'Canva Pro',
    'CapCut Pro',
    'Nord VPN',
    'Netflix',
    'Spotify',
    'YouTube Premium',
    'Adobe Express',
    'Surfshark VPN',
    'Notion Plus',
    'Grammarly',
    'Microsoft 365',
    'Prime Video',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="border-y border-border bg-muted/40 overflow-hidden py-5">
      <div className="flex w-max animate-marquee gap-10">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-serif text-lg italic text-muted-foreground">
              {item}
            </span>
            <span className="text-chart-4">/</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===================== TOOLS =====================
function Tools({
  tools,
  currency,
  loading,
}: {
  tools: Tool[]
  currency: Currency
  loading: boolean
}) {
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | 'ALL'>('ALL')

  const tags = ['ALL', 'BESTSELLER', 'POPULAR', 'TRENDING', 'SALE']

  const filtered = tools.filter((t) => {
    const q = query.trim().toLowerCase()
    const matchesQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      (t.description || '').toLowerCase().includes(q)
    const matchesTag = activeTag === 'ALL' || t.tag === activeTag
    return matchesQ && matchesTag
  })

  return (
    <section id="tools" className="py-24 sm:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
            Tools
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight">
            Buy premium tools
            <br />
            <span className="italic text-muted-foreground">at the best price.</span>
          </h2>
        </div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools..."
              className="w-full h-11 rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none focus:border-foreground transition-colors"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-xs border transition-colors ${
                  activeTag === tag
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-muted-foreground border-border hover:border-foreground'
                }`}
              >
                {tag === 'ALL' ? 'All' : tag.charAt(0) + tag.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="h-56 rounded-2xl border border-border bg-card animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground">No tools match your search.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((t, i) => (
              <ToolCard key={t.id} tool={t} currency={currency} delay={i * 0.04} />
            ))}
          </div>
        )}

        {/* Bottom line */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {filtered.length} tool{filtered.length !== 1 ? 's' : ''} available
            &middot; instant delivery on every order.
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground px-5"
          >
            <a
              href={waLink('Hello Mrsham, I want to see all available tools.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              Request full catalog
              <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function ToolCard({
  tool,
  currency,
  delay,
}: {
  tool: Tool
  currency: Currency
  delay: number
}) {
  const onSale = tool.oldPricePKR && tool.oldPricePKR > tool.pricePKR
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="card-hover group relative rounded-2xl border border-border bg-card p-5 flex flex-col"
    >
      {tool.tag && (
        <div className="absolute top-4 right-4">
          <Badge
            className={`border-0 text-[10px] font-bold ${
              tool.tag === 'SALE'
                ? 'bg-destructive text-white'
                : tool.tag === 'BESTSELLER'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground'
            }`}
          >
            {tool.tag}
          </Badge>
        </div>
      )}

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
        <IconRenderer name={tool.icon} className="h-6 w-6" />
      </div>

      <h3 className="mt-4 font-serif text-lg leading-snug">{tool.name}</h3>

      {tool.badge && (
        <div className="mt-0.5 text-[11px] text-muted-foreground">{tool.badge}</div>
      )}

      <p className="mt-2 text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
        {tool.description}
      </p>

      <div className="mt-2 flex items-center gap-1">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${
                i < Math.round(tool.rating)
                  ? 'fill-foreground text-foreground'
                  : 'text-chart-4'
              }`}
            />
          ))}
        </div>
        <span className="text-[10px] text-muted-foreground">{tool.rating}</span>
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center gap-2 mb-3">
          {onSale && (
            <span className="text-xs text-muted-foreground line-through">
              {convertPrice(tool.oldPricePKR!, currency)}
            </span>
          )}
          <span className="text-xl font-bold">
            {convertPrice(tool.pricePKR, currency)}
          </span>
        </div>
        <Button
          asChild
          size="sm"
          className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90"
        >
          <a
            href={waLink(`Hello Mrsham, I want to buy: ${tool.name} (${convertPrice(tool.pricePKR, currency)})`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ShoppingBag className="h-3.5 w-3.5 mr-1.5" />
            Buy now
          </a>
        </Button>
      </div>
    </motion.div>
  )
}

// ===================== FEATURES =====================
function Features() {
  const items = [
    {
      icon: Zap,
      title: 'Instant delivery',
      desc: 'Get your tool credentials delivered to your inbox within minutes of payment.',
    },
    {
      icon: ShieldCheck,
      title: 'Genuine & secure',
      desc: 'Every tool is genuine. Secure checkout with multiple payment options.',
    },
    {
      icon: Headphones,
      title: 'Real human support',
      desc: 'Talk to a real person on WhatsApp anytime. We respond within minutes.',
    },
    {
      icon: Globe,
      title: 'Best prices',
      desc: 'The best prices in Pakistan on premium tools and subscriptions.',
    },
  ]
  return (
    <section className="py-20 sm:py-24 bg-muted/30 border-y border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ===================== STATS BAND =====================
function StatsBand() {
  const stats = [
    { value: '12,800+', label: 'Happy customers' },
    { value: '50+', label: 'Premium tools' },
    { value: '969+', label: 'Orders delivered' },
    { value: '4.9/5', label: 'Average rating' },
  ]
  return (
    <section className="py-20 sm:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <div className="font-serif text-4xl sm:text-5xl tracking-tight">
                {s.value}
              </div>
              <div className="mt-2 text-sm opacity-70">{s.label}</div>
            </motion.div>
          ))}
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
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 7000)
    return () => clearInterval(t)
  }, [testimonials.length])

  const current = testimonials[idx]

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
            Reviews
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight">
            What our customers say
          </h2>
        </div>

        {loading ? (
          <div className="h-48 rounded-2xl border border-border bg-card animate-pulse" />
        ) : current ? (
          <div className="relative text-center">
            <Quote className="mx-auto h-8 w-8 text-chart-4" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mt-6 font-serif text-2xl sm:text-3xl leading-snug">
                  &ldquo;{current.message}&rdquo;
                </p>
                <div className="mt-8 flex items-center justify-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />
                  ))}
                </div>
                <div className="mt-4">
                  <div className="font-serif text-lg">{current.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {current.role}
                    {current.city ? `, ${current.city}` : ''}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : null}

        {testimonials.length > 0 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === idx ? 'w-8 bg-foreground' : 'w-1.5 bg-chart-4'
                }`}
                aria-label={`Go to review ${i + 1}`}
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
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 sm:p-16 text-center">
          <div className="absolute inset-0 dot-grid opacity-60" />
          <div className="relative">
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight">
              Ready to buy
              <br />
              <span className="italic text-muted-foreground">your next tool?</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md mx-auto">
              Join thousands of customers who buy premium tools from Mrsham.com
              with instant delivery and real support.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 bg-background border-border placeholder:text-muted-foreground rounded-full"
              />
              <Button
                className="h-11 rounded-full bg-primary text-primary-foreground hover:opacity-90 shrink-0 px-6"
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
            <p className="mt-4 text-xs text-muted-foreground">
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
      title: 'Tools',
      links: ['Canva Pro', 'CapCut Pro', 'Nord VPN', 'Netflix', 'Spotify'],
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
    <footer id="contact" className="mt-auto bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <img
                src="/mrsham-logo.png"
                alt="Mrsham logo"
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="font-serif text-lg font-medium">Mrsham</span>
            </div>
            <p className="mt-5 text-sm opacity-70 max-w-sm leading-relaxed">
              Buy premium digital tools, software subscriptions, and design
              assets with instant delivery. Trusted by customers across Pakistan.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="flex items-center rounded-full border border-primary-foreground/30 p-0.5 text-xs">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-2.5 py-1 rounded-full ${
                    currency === 'PKR'
                      ? 'bg-primary-foreground text-primary font-semibold'
                      : 'opacity-70'
                  }`}
                >
                  PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2.5 py-1 rounded-full ${
                    currency === 'USD'
                      ? 'bg-primary-foreground text-primary font-semibold'
                      : 'opacity-70'
                  }`}
                >
                  USD
                </button>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={waLink('Hello Mrsham, I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-1.5 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs uppercase tracking-[0.2em] opacity-60 mb-4">
                {c.title}
              </h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-60">
            © {new Date().getFullYear()} Mrsham.com — All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Instagram', 'YouTube', 'TikTok'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs opacity-60 hover:opacity-100 transition-opacity"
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
