'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'

const TESTIMONIALS = [
  { name: 'Sarah Mitchell', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop', text: 'The experience with Prestige was beyond expectations. They found us our dream penthouse in record time. Professionalism at its finest.' },
  { name: 'David Chen', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop', text: 'Searching for a luxury villa in Palm Jumeirah seemed daunting until I met the Prestige team. Their local knowledge is unmatched.' },
  { name: 'Aisha Rahman', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&auto=format&fit=crop', text: 'Investing in real estate has never been smoother. The ROI on the property they recommended has already exceeded my targets.' },
]

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0)
  const active = TESTIMONIALS[index]
  const go = (step: number) => setIndex((index + step + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section className="section-padding overflow-hidden bg-amber-700 text-slate-50">
      <div className="flex w-max whitespace-nowrap font-cormorant-garamond text-[14vw] italic leading-none text-slate-50/15 marquee" aria-hidden="true">
        <span className="pr-12">Words from home ·</span>
        <span className="pr-12">Words from home ·</span>
      </div>
      <div className="container-custom mt-10 max-w-5xl text-center">
        <h2 className="sr-only">What our clients say</h2>
        <div className="min-h-[14rem]">
          <AnimatePresence mode="wait">
            <motion.figure key={index} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
              <blockquote className="font-cormorant-garamond text-3xl leading-tight md:text-5xl">“{active.text}”</blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-4 text-sm font-semibold uppercase tracking-[0.25em]">
                <SafeImage src={active.photo} alt="" width={48} height={48} className="rounded-full" />
                {active.name}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-slate-50/40 p-4 transition-colors hover:bg-slate-50 hover:text-slate-950"><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-slate-50/40 p-4 transition-colors hover:bg-slate-50 hover:text-slate-950"><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}
