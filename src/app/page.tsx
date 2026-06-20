'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Star,
  Quote,
  Send,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { type Currency } from '@/lib/currency'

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

// ---------- Clients data ----------
const clients = [
  {
    name: 'Ahmed Khalil',
    role: 'Freelance Web Developer',
    city: 'Lahore',
    project: 'Brand identity & web setup',
    quote:
      'Mrsham exceeded all my expectations. Product quality is outstanding, delivery is instant, and support actually responds within minutes.',
  },
  {
    name: 'Hina Naqvi',
    role: 'Graphic Designer',
    city: 'Karachi',
    project: 'Design templates & resources',
    quote:
      'Genuine, no fake promises, no hidden charges. I got exactly what was shown. The checkout was smooth and they followed up to make sure I was satisfied.',
  },
  {
    name: 'Usman Mirza',
    role: 'E-commerce Entrepreneur',
    city: 'Islamabad',
    project: 'Store setup & growth',
    quote:
      'Quality resources without breaking the bank. Their plans are worth every rupee and everything works flawlessly. Recommended to my entire network.',
  },
  {
    name: 'Fatima Rauf',
    role: 'Content Creator',
    city: 'Faisalabad',
    project: 'Creator toolkit',
    quote:
      'Stands out for its attention to detail. Every listing is accurate, the site loads fast, and the experience feels premium. Refreshing to see in Pakistan.',
  },
]

export default function Home() {
  const [currency, setCurrency] = useState<Currency>('PKR')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Clients', href: '#clients' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1EA] text-[#1A1A1A]">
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
        <Clients />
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
  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#DDD5C7] bg-[#F5F1EA]/80 backdrop-blur-xl'
          : 'border-transparent bg-[#F5F1EA]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1A1A] text-[#F5F1EA] font-serif text-sm font-semibold">
              M
            </div>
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
                className="px-3 py-2 text-sm text-[#4A453E] hover:text-[#1A1A1A] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Currency switch */}
            <div className="hidden sm:flex items-center rounded-full border border-[#DDD5C7] p-0.5 text-xs">
              <button
                onClick={() => setCurrency('PKR')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'PKR'
                    ? 'bg-[#1A1A1A] text-[#F5F1EA]'
                    : 'text-[#4A453E] hover:text-[#1A1A1A]'
                }`}
              >
                PKR
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  currency === 'USD'
                    ? 'bg-[#1A1A1A] text-[#F5F1EA]'
                    : 'text-[#4A453E] hover:text-[#1A1A1A]'
                }`}
              >
                USD
              </button>
            </div>

            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex h-8 rounded-full bg-[#1A1A1A] text-[#F5F1EA] hover:bg-[#000] px-4"
            >
              <a
                href={waLink('Hello Mrsham, I want to get in touch.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get in touch
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </a>
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#1A1A1A]"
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
            className="md:hidden overflow-hidden border-t border-[#DDD5C7] bg-[#F5F1EA]"
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-base font-serif text-[#1A1A1A] hover:bg-[#ECE6DB] rounded-lg"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-2 pt-3 border-t border-[#DDD5C7] mt-3">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`flex-1 px-3 py-2 rounded-full text-xs ${
                    currency === 'PKR'
                      ? 'bg-[#1A1A1A] text-[#F5F1EA]'
                      : 'bg-[#ECE6DB] text-[#4A453E]'
                  }`}
                >
                  PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 px-3 py-2 rounded-full text-xs ${
                    currency === 'USD'
                      ? 'bg-[#1A1A1A] text-[#F5F1EA]'
                      : 'bg-[#ECE6DB] text-[#4A453E]'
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
    <section id="home" className="relative overflow-hidden bg-[#F5F1EA]">
      <div className="absolute inset-0 dot-grid" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-[0.25em] text-[#6B655C] mb-8"
        >
          Brand &middot; Business &middot; Growth
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-[#1A1A1A]"
        >
          Upgrade your brand
          <br />
          <span className="italic text-[#4A453E]">&amp; business</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#4A453E]"
        >
          Digital tools, physical products, courses, and brand services to power
          your brand, all in one place at Mrsham.com.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            asChild
            className="h-11 rounded-full bg-[#1A1A1A] text-[#F5F1EA] hover:bg-[#000] px-6"
          >
            <a
              href="#clients"
              className="flex items-center"
            >
              See client work
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </a>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="h-11 rounded-full text-[#1A1A1A] hover:bg-[#ECE6DB] px-6"
          >
            <a
              href={waLink('Hello Mrsham, I want to start a project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 ml-1.5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

// ===================== MARQUEE STRIP =====================
function MarqueeStrip() {
  const items = [
    'Brand Setup',
    'Digital Tools',
    'Physical Goods',
    'Premium Templates',
    'Growth Resources',
    'Client Services',
    'Nationwide Delivery',
    'Secure Checkout',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="border-y border-[#DDD5C7] bg-[#ECE6DB]/50 overflow-hidden py-5">
      <div className="flex w-max animate-marquee gap-10">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-serif text-lg text-[#4A453E] italic">
              {item}
            </span>
            <span className="text-[#BDB5A5]">/</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===================== CLIENTS =====================
function Clients() {
  return (
    <section id="clients" className="py-24 sm:py-32 bg-[#F5F1EA]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-[#6B655C] mb-4">
            Clients
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#1A1A1A]">
            Work we&apos;ve done for
            <br />
            <span className="italic text-[#4A453E]">people we believe in.</span>
          </h2>
        </div>

        {/* Clients grid */}
        <div className="grid sm:grid-cols-2 gap-px bg-[#DDD5C7] border border-[#DDD5C7] rounded-2xl overflow-hidden">
          {clients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group bg-[#F5F1EA] p-8 sm:p-10 flex flex-col"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-serif text-xl text-[#1A1A1A]">
                    {c.name}
                  </div>
                  <div className="mt-1 text-sm text-[#6B655C]">
                    {c.role}
                    {c.city ? `, ${c.city}` : ''}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#BDB5A5] group-hover:text-[#1A1A1A] transition-colors shrink-0" />
              </div>

              <div className="mt-6 text-xs uppercase tracking-wider text-[#9A938A]">
                {c.project}
              </div>

              <p className="mt-3 font-serif text-lg leading-relaxed text-[#1A1A1A]">
                &ldquo;{c.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer line */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#6B655C]">
            Trusted by creators, founders, and clients across Pakistan.
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#1A1A1A] bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F1EA] px-5"
          >
            <a
              href={waLink('Hello Mrsham, I want to see more client work.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              See all clients
              <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

// ===================== STATS BAND =====================
function StatsBand() {
  const stats = [
    { value: '12,800+', label: 'Followers' },
    { value: '5,400+', label: 'Happy clients' },
    { value: '969+', label: 'Products delivered' },
    { value: '4.9/5', label: 'Average rating' },
  ]
  return (
    <section className="py-20 sm:py-24 bg-[#1A1A1A] text-[#F5F1EA]">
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
              <div className="mt-2 text-sm text-[#BDB5A5]">{s.label}</div>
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
    <section id="reviews" className="py-24 sm:py-32 bg-[#F5F1EA]">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#6B655C] mb-4">
            Reviews
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#1A1A1A]">
            What our clients say
          </h2>
        </div>

        {loading ? (
          <div className="h-48 rounded-2xl border border-[#DDD5C7] bg-[#FBF8F2] animate-pulse" />
        ) : current ? (
          <div className="relative text-center">
            <Quote className="mx-auto h-8 w-8 text-[#BDB5A5]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mt-6 font-serif text-2xl sm:text-3xl leading-snug text-[#1A1A1A]">
                  &ldquo;{current.message}&rdquo;
                </p>
                <div className="mt-8 flex items-center justify-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#1A1A1A] text-[#1A1A1A]" />
                  ))}
                </div>
                <div className="mt-4">
                  <div className="font-serif text-lg text-[#1A1A1A]">{current.name}</div>
                  <div className="text-sm text-[#6B655C]">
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
                  i === idx ? 'w-8 bg-[#1A1A1A]' : 'w-1.5 bg-[#BDB5A5]'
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
    <section className="py-24 sm:py-32 bg-[#F5F1EA]">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#DDD5C7] bg-[#FBF8F2] p-10 sm:p-16 text-center">
          <div className="absolute inset-0 dot-grid opacity-60" />
          <div className="relative">
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-[#1A1A1A]">
              Ready to upgrade
              <br />
              <span className="italic text-[#4A453E]">your brand?</span>
            </h2>
            <p className="mt-6 text-[#4A453E] max-w-md mx-auto">
              Join thousands of creators and clients who trust Mrsham.com for
              tools, products, and growth services.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 bg-[#F5F1EA] border-[#DDD5C7] text-[#1A1A1A] placeholder:text-[#9A938A] rounded-full"
              />
              <Button
                className="h-11 rounded-full bg-[#1A1A1A] text-[#F5F1EA] hover:bg-[#000] shrink-0 px-6"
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
            <p className="mt-4 text-xs text-[#9A938A]">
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
      links: ['Clients', 'Reviews', 'Brand Setup', 'Growth Resources', 'Contact'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press Kit', 'Partners', 'Contact'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Track Order', 'Refund Policy', 'Privacy Policy', 'Terms of Service'],
    },
  ]
  return (
    <footer id="contact" className="mt-auto bg-[#1A1A1A] text-[#F5F1EA]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F1EA] text-[#1A1A1A] font-serif text-sm font-semibold">
                M
              </div>
              <span className="font-serif text-lg font-medium">Mrsham</span>
            </div>
            <p className="mt-5 text-sm text-[#BDB5A5] max-w-sm leading-relaxed">
              Digital tools, physical products, courses, and brand services to
              power your brand. Trusted by creators and clients across Pakistan.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="flex items-center rounded-full border border-[#4A453E] p-0.5 text-xs">
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-2.5 py-1 rounded-full ${
                    currency === 'PKR'
                      ? 'bg-[#F5F1EA] text-[#1A1A1A] font-semibold'
                      : 'text-[#BDB5A5]'
                  }`}
                >
                  PKR
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-2.5 py-1 rounded-full ${
                    currency === 'USD'
                      ? 'bg-[#F5F1EA] text-[#1A1A1A] font-semibold'
                      : 'text-[#BDB5A5]'
                  }`}
                >
                  USD
                </button>
              </div>
            </div>
            <a
              href={waLink('Hello Mrsham, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#BDB5A5] hover:text-[#F5F1EA] transition-colors"
            >
              +92 331 5280821
            </a>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#9A938A] mb-4">
                {c.title}
              </h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-[#BDB5A5] hover:text-[#F5F1EA] transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#4A453E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9A938A]">
            © {new Date().getFullYear()} Mrsham.com — All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Instagram', 'YouTube', 'TikTok'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-[#9A938A] hover:text-[#F5F1EA] transition-colors"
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
