import { db } from '@/lib/db'

async function main() {
  await db.product.deleteMany()
  await db.testimonial.deleteMany()
  await db.stat.deleteMany()

  // ===== TOOLS (all sellable digital tools) =====
  const tools = [
    { name: 'Canva Pro Lifetime', pricePKR: 590, icon: 'Palette', tag: 'BESTSELLER', badge: 'Lifetime', rating: 4.9, category: 'tool', desc: 'Lifetime Canva Pro access with all premium templates, photos, and features.' },
    { name: 'CapCut Pro (1 Year)', pricePKR: 1450, icon: 'Video', tag: 'POPULAR', badge: '1 Year', rating: 4.8, category: 'tool', desc: 'CapCut Pro subscription with all pro effects, filters, and no watermark.' },
    { name: 'Nord VPN (1 Year)', pricePKR: 1999, icon: 'ShieldCheck', tag: 'SALE', oldPricePKR: 3499, badge: '1 Year', rating: 4.9, category: 'tool', desc: 'Secure your browsing with Nord VPN, 1 year subscription, up to 6 devices.' },
    { name: 'Netflix Premium (1 Month)', pricePKR: 799, icon: 'Tv', badge: '1 Month', rating: 4.7, category: 'tool', desc: 'Netflix Premium 4K UHD plan, 1 month subscription shared account.' },
    { name: 'Spotify Premium (3 Months)', pricePKR: 899, icon: 'Music', badge: '3 Months', rating: 4.8, category: 'tool', desc: 'Spotify Premium ad-free music streaming, 3 months subscription.' },
    { name: 'YouTube Premium (1 Month)', pricePKR: 599, icon: 'Youtube', badge: '1 Month', rating: 4.7, category: 'tool', desc: 'YouTube Premium ad-free + background play + YouTube Music.' },
    { name: 'Adobe Express Premium', pricePKR: 1290, icon: 'PenTool', badge: '1 Year', rating: 4.6, category: 'tool', desc: 'Adobe Express Premium with all premium templates and assets.' },
    { name: 'Surfshark VPN (2 Years)', pricePKR: 2499, icon: 'Globe', tag: 'TRENDING', oldPricePKR: 5999, badge: '2 Years', rating: 4.8, category: 'tool', desc: 'Surfshark VPN unlimited devices, 2 year subscription best value.' },
    { name: 'Notion Plus (1 Year)', pricePKR: 1899, icon: 'NotebookPen', badge: '1 Year', rating: 4.7, category: 'tool', desc: 'Notion Plus plan for personal and small team productivity.' },
    { name: 'Grammarly Premium (1 Year)', pricePKR: 2199, icon: 'SpellCheck', badge: '1 Year', rating: 4.8, category: 'tool', desc: 'Grammarly Premium for flawless writing, 1 year subscription.' },
    { name: 'Microsoft 365 (1 Year)', pricePKR: 3299, icon: 'FileText', tag: 'POPULAR', badge: '1 Year', rating: 4.8, category: 'tool', desc: 'Microsoft 365 Family, Word, Excel, PowerPoint + 1TB OneDrive.' },
    { name: 'Prime Video (1 Month)', pricePKR: 499, icon: 'Film', badge: '1 Month', rating: 4.6, category: 'tool', desc: 'Amazon Prime Video 1 month access, movies and originals.' },
  ]
  let order = 0
  for (const t of tools) {
    await db.product.create({
      data: {
        name: t.name,
        slug: t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        description: t.desc,
        category: t.category,
        pricePKR: t.pricePKR,
        oldPricePKR: t.oldPricePKR,
        icon: t.icon,
        tag: t.tag,
        badge: t.badge,
        rating: t.rating,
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
        'Bought Canva Pro lifetime from Mrsham — instant delivery and genuine account. Support responded within minutes when I had a question. Best tools store in Pakistan.',
      rating: 5,
    },
    {
      name: 'Hina Naqvi',
      role: 'Graphic Designer',
      city: 'Karachi',
      message:
        'I ordered CapCut Pro and Nord VPN. Both delivered within 5 minutes. No hidden charges, exactly what was shown. Smooth checkout and they followed up too.',
      rating: 5,
    },
    {
      name: 'Usman Mirza',
      role: 'E-commerce Entrepreneur',
      city: 'Islamabad',
      message:
        'Running my store, I needed quality tools without breaking the bank. Mrsham offered Nord VPN at the best price. Everything works flawlessly. Recommended to my whole network.',
      rating: 5,
    },
    {
      name: 'Fatima Rauf',
      role: 'Content Creator',
      city: 'Faisalabad',
      message:
        'Tried many platforms but Mrsham stands out for attention to detail. Every listing is accurate, the site is fast, and the buying experience feels premium. Refreshing to see in Pakistan.',
      rating: 5,
    },
  ]
  order = 0
  for (const t of testimonials) {
    await db.testimonial.create({ data: { ...t, sortOrder: order++ } })
  }

  console.log('Seed done!', {
    tools: await db.product.count(),
    testimonials: await db.testimonial.count(),
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
