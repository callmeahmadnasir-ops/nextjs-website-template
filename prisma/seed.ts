import { db } from '@/lib/db'

async function main() {
  // Clean
  await db.product.deleteMany()
  await db.testimonial.deleteMany()
  await db.stat.deleteMany()

  // ===== STATS =====
  await db.stat.createMany({
    data: [
      { label: 'Followers', value: 12800, suffix: '+', icon: 'Users' },
      { label: 'Happy Clients', value: 5400, suffix: '+', icon: 'Smile' },
      { label: 'Digital Products', value: 969, suffix: '+', icon: 'Package' },
      { label: 'Resources Shared', value: 3200, suffix: '+', icon: 'Share2' },
    ],
  })

  // ===== FREEBIES =====
  const freebies = [
    { name: 'Prompt Engineering Mastery', oldPricePKR: 6999, icon: 'Sparkles', tag: 'FREE' },
    { name: 'Mohsin Ali TikTok Course', oldPricePKR: 45000, icon: 'Video', tag: 'FREE' },
    { name: 'YouTube Automation Niches', oldPricePKR: 3999, icon: 'Youtube', tag: 'FREE' },
    { name: '1 TB+ Editing Assets', oldPricePKR: 12500, icon: 'HardDrive', tag: 'FREE' },
    { name: '675GB Graphic Bundle', oldPricePKR: 28000, icon: 'Palette', tag: 'FREE' },
    { name: '1000+ ChatGPT Prompts', oldPricePKR: 7000, icon: 'MessageSquare', tag: 'FREE' },
    { name: 'Umair TikTok Wala Course', oldPricePKR: 5999, icon: 'Clapperboard', tag: 'FREE' },
    { name: '76,000 Digital Product Pack', oldPricePKR: 48000, icon: 'Archive', tag: 'FREE' },
  ]
  let order = 0
  for (const f of freebies) {
    await db.product.create({
      data: {
        name: f.name,
        slug: f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        description: 'Free downloadable resource from Mrsham.com',
        category: 'freebie',
        pricePKR: 0,
        oldPricePKR: f.oldPricePKR,
        icon: f.icon,
        tag: f.tag,
        rating: 4.9,
        sortOrder: order++,
      },
    })
  }

  // ===== DIGITAL PRODUCTS =====
  const digital = [
    { name: 'ChatGPT Subscription', pricePKR: 2399, icon: 'Bot', tag: 'Trending', badge: '1 Month' },
    { name: 'Netflix Subscription', pricePKR: 459, icon: 'Tv', badge: '1 Month' },
    { name: 'SuperGrok Subscription', pricePKR: 3350, icon: 'Zap', badge: '1 Month' },
    { name: 'HBA Services Business Kit', pricePKR: 599, icon: 'Briefcase' },
    { name: 'Canva Pro Lifetime', pricePKR: 590, icon: 'Palette', tag: 'BESTSELLER' },
    { name: 'Cursor AI Subscription', pricePKR: 4900, icon: 'Code', badge: '1 Month' },
    { name: 'Nord VPN', pricePKR: 499, icon: 'ShieldCheck', badge: '1 Year' },
    { name: 'LinkedIn Career Premium', pricePKR: 2199, icon: 'Linkedin', badge: '1 Month' },
  ]
  order = 0
  for (const d of digital) {
    await db.product.create({
      data: {
        name: d.name,
        slug: d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        description: 'Premium digital subscription with instant delivery.',
        category: 'digital',
        pricePKR: d.pricePKR,
        icon: d.icon,
        tag: d.tag,
        badge: d.badge,
        rating: 4.8,
        sortOrder: order++,
      },
    })
  }

  // ===== PHYSICAL PRODUCTS =====
  const physical = [
    { name: '20000mAh Power Bank', pricePKR: 3299, icon: 'BatteryCharging', tag: 'NEW' },
    { name: 'Nexora Air Buds', pricePKR: 2239, oldPricePKR: 3199, icon: 'Headphones', tag: 'SALE' },
    { name: 'Onyx Smartwatch', pricePKR: 2099, icon: 'Watch', badge: 'From' },
    { name: 'Logitech ASTRO A10', pricePKR: 2513, icon: 'Headset', badge: 'From' },
  ]
  order = 0
  for (const p of physical) {
    await db.product.create({
      data: {
        name: p.name,
        slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        description: 'Quality tech product with warranty and fast delivery across Pakistan.',
        category: 'physical',
        pricePKR: p.pricePKR,
        oldPricePKR: p.oldPricePKR,
        icon: p.icon,
        tag: p.tag,
        badge: p.badge,
        rating: 4.7,
        sortOrder: order++,
      },
    })
  }

  // ===== TESTIMONIALS =====
  const testimonials = [
    {
      name: 'Ahmed Khalil',
      role: 'Freelance Web Developer',
      city: 'Lahore',
      message:
        'I was searching for a reliable platform to buy premium digital tools and Mrsham exceeded all my expectations. The product quality is outstanding, delivery is instant, and their customer support actually responds within minutes. Easily the best digital store I have used in Pakistan.',
      rating: 5,
    },
    {
      name: 'Hina Naqvi',
      role: 'Graphic Designer',
      city: 'Karachi',
      message:
        'What I love about Mrsham is how genuine everything feels. No fake promises, no hidden charges. I ordered design templates and got exactly what was shown. The whole checkout process was smooth and they even followed up to make sure I was satisfied. Highly recommended for creatives.',
      rating: 5,
    },
    {
      name: 'Usman Mirza',
      role: 'E-commerce Entrepreneur',
      city: 'Islamabad',
      message:
        'Running my own online store, I needed quality resources without breaking the bank. Mrsham offered exactly that. Their subscription plans are worth every rupee and the digital downloads work flawlessly. I have recommended them to my entire business network already.',
      rating: 5,
    },
    {
      name: 'Fatima Rauf',
      role: 'Content Creator',
      city: 'Faisalabad',
      message:
        'As someone who has tried dozens of digital product platforms, I can say Mrsham stands out for its attention to detail. Every product listing is accurate, the website loads fast, and the overall shopping experience feels premium. It is refreshing to see a Pakistani brand deliver at this level.',
      rating: 5,
    },
  ]
  order = 0
  for (const t of testimonials) {
    await db.testimonial.create({
      data: { ...t, sortOrder: order++ },
    })
  }

  console.log('Seed completed!')
  const counts = {
    products: await db.product.count(),
    testimonials: await db.testimonial.count(),
    stats: await db.stat.count(),
  }
  console.log(counts)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
