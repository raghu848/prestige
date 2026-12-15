'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'

const categories = [
  { id: 'residential', label: 'Residential', note: 'Apartments, villas and penthouses', image: '/images/portfolio_night.jpg' },
  { id: 'commercial', label: 'Commercial', note: 'Offices and retail in prime sectors', image: '/images/9d5db6cd-62b8-4eea-8faa-37b323c7ac23.png' },
  { id: 'leasing', label: 'Leasing', note: 'Furnished spaces on flexible terms', image: '/images/construction/frame_12.png' },
]

export default function CategoryCards() {
  return (
    <section className="section-padding relative bg-prestige-cream text-slate-950">
      <div className="container-custom">
        <h2 className="mb-14 max-w-2xl font-cormorant-garamond font-light leading-none text-slate-950" style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)' }}>
          Three ways to <em className="text-amber-700">belong</em>
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 80, rotateX: 18 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1000 }}>
              <TiltCard className="relative aspect-[3/4] rounded-[2rem] bg-slate-950 shadow-2xl">
                <Link href={`/projects?category=${c.id}`} className="group absolute inset-0 overflow-hidden rounded-[2rem] no-underline">
                  <Image src={c.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <h3 className="font-cormorant-garamond text-white" style={{ fontSize: '2.5rem' }}>{c.label}</h3>
                    <p className="mt-2 text-sm font-light text-slate-300">{c.note}</p>
                  </div>
                  <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-slate-950/40 text-white backdrop-blur-md transition-colors group-hover:bg-amber-300 group-hover:text-slate-950">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
