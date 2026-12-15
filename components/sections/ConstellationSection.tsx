'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const SECTORS = [
  { name: 'Residential Excellence', tagline: 'Bespoke living spaces', description: 'Ultra-luxury apartments, villas and penthouses for those who seek the extraordinary in every detail.', link: '/properties?category=residential', image: '/images/construction/frame_12.png' },
  { name: 'Commercial Hubs', tagline: 'Business infrastructure', description: 'Office spaces and retail destinations in prime locations, built for modern business growth.', link: '/properties?category=commercial', image: '/images/9d5db6cd-62b8-4eea-8faa-37b323c7ac23.png' },
  { name: 'Premium Leasing', tagline: 'Elite rental solutions', description: 'An exclusive collection of high-end rentals with seamless transitions and attentive management.', link: '/properties?category=leasing', image: '/images/portfolio_night.jpg' },
  { name: 'Strategic Development', tagline: 'Envisioning tomorrow', description: 'Master-planned communities shaped around sustainability and heritage, built to stand the test of time.', link: '/services', image: '/images/portfolio_day.jpg' },
  { name: 'Portfolio Management', tagline: 'Asset excellence', description: 'Property management that maintains and grows value, with the same care we give our own.', link: '/services', image: '/images/construction/frame_11.png' },
  { name: 'Investment Advisory', tagline: 'Wealth through realty', description: 'Guidance on real estate investments, grounded in market analysis.', link: '/contact', image: '/images/construction/frame_9.png' },
]

export default function ConstellationSection() {
  const [active, setActive] = useState(0)

  return (
    <section className="section-padding bg-prestige-cream text-slate-950">
      <div className="container-custom">
        <span className="eyebrow">What we do</span>
        <h2 className="display-xl mt-4 mb-16">One house, <em className="text-amber-600">six crafts</em></h2>
        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <ul className="border-t border-slate-950/20">
            {SECTORS.map((sector, i) => (
              <li key={sector.name} className="border-b border-slate-950/20" onMouseEnter={() => setActive(i)}>
                <button type="button" onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={active === i} className="flex w-full items-baseline gap-6 py-6 text-left">
                  <span className="text-xs font-semibold text-amber-600">0{i + 1}</span>
                  <span className={`flex-1 font-cormorant-garamond text-3xl transition-all duration-500 md:text-5xl ${active === i ? 'translate-x-3 italic' : 'text-slate-950/45'}`}>{sector.name}</span>
                  <span className="hidden text-xs uppercase tracking-[0.2em] text-gray-500 md:block">{sector.tagline}</span>
                </button>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45 }} className="overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 pl-10">
                        <p className="max-w-md text-sm leading-relaxed text-gray-600">{sector.description}</p>
                        <Link href={sector.link} aria-label={`Explore ${sector.name}`} className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-50 transition-colors hover:bg-amber-600"><ArrowUpRight size={18} /></Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <div className="sticky top-28 hidden h-[70vh] self-start overflow-hidden rounded-t-full lg:block">
            <AnimatePresence>
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
                <Image src={SECTORS[active].image} alt="" fill sizes="40vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
