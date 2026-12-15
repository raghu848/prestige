'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'

function Card({ property, index, total, progress }: { property: any; index: number; total: number; progress: MotionValue<number> }) {
  // earlier cards shrink back as later ones slide over them
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.05])

  return (
    <div className="sticky flex h-screen items-center" style={{ top: index * 28 }}>
      <motion.article style={{ scale }} className="grid h-[78svh] w-full grid-rows-[minmax(0,1fr)_auto] lg:h-[72vh] lg:grid-rows-1 origin-top overflow-hidden rounded-[2rem] bg-prestige-cream text-slate-950 shadow-[0_-20px_60px_rgba(0,0,0,0.35)] lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-between gap-4 p-6 lg:p-12">
          <span className="font-cormorant-garamond text-7xl text-amber-600 max-lg:hidden lg:text-8xl">/{String(index + 1).padStart(2, '0')}</span>
          <div>
            <span className="eyebrow">{property.property_type} · {property.city}</span>
            <h3 className="mt-3 leading-none" style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}>{property.title}</h3>
            <dl className="mt-6 grid grid-cols-3 border-y border-slate-950/15 py-4 text-sm">
              <div><dt className="text-gray-500">Beds</dt><dd className="font-semibold">{property.bedrooms}</dd></div>
              <div><dt className="text-gray-500">Baths</dt><dd className="font-semibold">{property.bathrooms}</dd></div>
              <div><dt className="text-gray-500">Sq ft</dt><dd className="font-semibold">{property.area_sqft}</dd></div>
            </dl>
            <Link href={`/properties/${property.slug}`} className="group mt-6 inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] no-underline">
              View residence
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-50 transition-colors group-hover:bg-amber-600"><ArrowUpRight size={18} /></span>
            </Link>
          </div>
        </div>
        <div className="relative order-first min-h-0 lg:order-none">
          <SafeImage src={property.featured_image} alt={property.title} fill className="object-cover" />
        </div>
      </motion.article>
    </div>
  )
}

export default function ShowcaseStack({ properties }: { properties: any[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className="relative bg-slate-950 pt-24">
      <div className="container-custom flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow">Selected homes</span>
          <h2 className="display-xl mt-4 text-slate-50">Featured <em className="text-amber-400">residences</em></h2>
        </div>
        <Link href="/properties" className="border-b border-amber-500/60 pb-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 no-underline hover:text-amber-300">All properties</Link>
      </div>
      <div ref={ref} className="container-custom">
        {properties.map((property, i) => (
          <Card key={property.id} property={property} index={i} total={properties.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
