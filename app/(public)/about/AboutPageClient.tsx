'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import PageHero from '@/components/cinematic/PageHero'
import SplitText from '@/components/cinematic/SplitText'

const stats = [
  { label: 'Years of Dedicated Excellence', value: '20+' },
  { label: 'Premium Projects Delivered', value: '1,000+' },
  { label: 'Happy Families & Clients', value: '10k+' },
]

const values = [
  { title: 'Excellence', image: '/images/construction/frame_12.png', description: 'We strive for perfection in every detail. Every line we draw, every structure we build, is guided by an uncompromising commitment to quality and architectural grace.' },
  { title: 'Integrity', image: '/images/construction/frame_5.png', description: 'Honest, transparent, and ethical dealings define our business. We believe in building trust that stands the test of time, ensuring our word remains our ultimate bond.' },
  { title: 'Innovation', image: '/images/9d5db6cd-62b8-4eea-8faa-37b323c7ac23.png', description: 'Embracing forward-thinking technologies, modern designs, and sustainable practices. We build not just for the present, but to inspire generations to come.' },
]

export default function AboutPageClient() {
  const manifesto = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: manifesto, offset: ['start 0.8', 'end 0.6'] })

  return (
    <div className="bg-prestige-cream text-slate-950">
      <PageHero eyebrow="Our legacy" title="The essence of space" subtitle="Twenty years of building places people are proud to call home." image="/images/9d5db6cd-62b8-4eea-8faa-37b323c7ac23.png" />

      <section ref={manifesto} className="section-padding">
        <div className="container-custom max-w-5xl">
          <span className="eyebrow">The genesis</span>
          <p className="mt-6 font-cormorant-garamond text-4xl leading-tight md:text-6xl">
            <SplitText text="Founded to redefine luxury living, Prestige Realty has spent over two decades crafting spaces that go beyond standard architecture." progress={scrollYProgress} range={[0, 1]} />
          </p>
        </div>
      </section>

      <section className="container-custom grid border-y border-slate-950/20 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border-b border-slate-950/20 py-12 text-center last:border-0 md:border-b-0 md:border-r">
            <p className="font-cormorant-garamond text-7xl text-amber-600">{stat.value}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-gray-600">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="container-custom py-24">
        {values.map((value, index) => (
          <div key={value.title} className="sticky mb-24" style={{ top: 110 + index * 28 }}>
            <article className="grid overflow-hidden rounded-[2rem] bg-slate-950 text-slate-50 shadow-2xl md:grid-cols-2">
              <div className="p-10 md:p-16">
                <span className="font-cormorant-garamond text-6xl text-amber-400">/0{index + 1}</span>
                <h2 className="display-xl mt-8">{value.title}</h2>
                <p className="mt-6 max-w-md leading-relaxed text-slate-300">{value.description}</p>
              </div>
              <div className="relative min-h-[320px]">
                <Image src={value.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </article>
          </div>
        ))}
      </section>

      <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-padding text-center">
        <h2 className="display-xl">The journey <em className="text-amber-600">continues</em></h2>
        <Link href="/contact" className="mt-10 inline-flex items-center gap-3 rounded-full bg-slate-950 px-10 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-slate-50 no-underline transition-colors hover:bg-amber-600">
          Partner with us <ArrowUpRight size={16} />
        </Link>
      </motion.section>
    </div>
  )
}
