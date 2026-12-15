'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/cinematic/PageHero'

const services = [
  {
    id: 'residential',
    title: 'Residential',
    subtitle: 'Luxury homes and apartments',
    description: 'Premium residential properties including luxury apartments, villas, and smart homes designed for modern living.',
    features: ['3-5BHK Villas', 'Smart Home Technology', 'Premium Finishes', 'World-Class Amenities'],
    idealFor: 'Families & Investors',
    image: '/images/construction/frame_12.png',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    subtitle: 'Grade-A offices and retail',
    description: 'Strategic commercial spaces including Grade-A offices, retail outlets, and business hubs in prime locations.',
    features: ['Grade-A Offices', 'Retail Spaces', 'Modern Infrastructure', 'Strategic Locations'],
    idealFor: 'Businesses & Corporates',
    image: '/images/portfolio_day.jpg',
  },
  {
    id: 'leasing',
    title: 'Leasing',
    subtitle: 'Flexible terms, fully furnished',
    description: 'Premium furnished spaces available for lease with flexible terms, perfect for short and long-term requirements.',
    features: ['Fully Furnished', 'Flexible Terms', 'Short & Long-Term', 'Premium Locations'],
    idealFor: 'Corporates & Expats',
    image: '/images/portfolio_night.jpg',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-prestige-cream text-slate-950">
      <PageHero eyebrow="What we do" title="Our services" subtitle="Real estate solutions for every need." image="/images/portfolio_night.jpg" />

      {services.map((service, index) => (
        <section key={service.id} id={service.id} className="section-padding border-b border-slate-950/15">
          <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
            {/* the wrapper is observed: a fully clipped element never counts as in view */}
            <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className={index % 2 ? 'lg:order-last' : ''}>
              <motion.div
                variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)' } }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] overflow-hidden rounded-t-full"
              >
                <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </motion.div>
            </motion.div>
            <div>
              <span className="font-cormorant-garamond text-7xl text-amber-600">/0{index + 1}</span>
              <h2 className="display-xl mt-4">{service.title}</h2>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">{service.subtitle}</p>
              <p className="mt-6 max-w-lg leading-relaxed text-gray-600">{service.description}</p>
              <ul className="mt-8 border-t border-slate-950/20">
                {service.features.map((feature) => (
                  <li key={feature} className="border-b border-slate-950/20 py-3 font-cormorant-garamond text-2xl">{feature}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-gray-600">Ideal for: <strong className="text-slate-950">{service.idealFor}</strong></p>
              <Link href="/contact" className="group mt-8 inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] no-underline">
                Get started
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-50 transition-colors group-hover:bg-amber-600"><ArrowUpRight size={18} /></span>
              </Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
