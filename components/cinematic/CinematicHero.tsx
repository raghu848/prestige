'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CinematicHero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // camera push towards the entrance while day becomes night
  const scale = useTransform(p, [0, 1], [1.02, 1.7])
  const night = useTransform(p, [0.18, 0.55], [0, 1])
  const titleY = useTransform(p, [0, 0.3], [0, -180])
  const titleOpacity = useTransform(p, [0.05, 0.28], [1, 0])
  const titleVisibility = useTransform(titleOpacity, (v) => (v < 0.05 ? 'hidden' : 'visible'))
  const captionOpacity = useTransform(p, [0.42, 0.52, 0.68, 0.76], [0, 1, 1, 0])
  const captionY = useTransform(p, [0.42, 0.76], [60, -60])
  const cloudOpacity = useTransform(p, [0.68, 0.88], [0, 1])
  const cloudScale = useTransform(p, [0.68, 1], [1, 1.9])
  const exit = useTransform(p, [0.84, 0.99], [0, 1])

  return (
    <section ref={ref} className={`relative bg-slate-950 ${reduced ? 'h-screen' : 'h-[340vh]'}`}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale: reduced ? 1 : scale, transformOrigin: '50% 68%' }}>
          <Image src="/images/portfolio_day.jpg" alt="Prestige towers and entrance by day" fill priority sizes="100vw" className="object-cover" />
          <motion.div className="absolute inset-0" style={{ opacity: reduced ? 0 : night }}>
            <Image src="/images/portfolio_night.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/10 to-slate-950/55" />

        <motion.div style={reduced ? undefined : { y: titleY, opacity: titleOpacity, visibility: titleVisibility }} className="relative z-10 flex h-full flex-col items-center px-6 pt-[18vh] text-center">
          <span className="mb-4 text-[11px] font-semibold uppercase tracking-[0.5em] text-amber-200">Prestige Realty · Chandigarh</span>
          <h1 className="font-cormorant-garamond text-[17vw] font-light leading-[0.82] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:text-[11vw]">
            <motion.span className="block md:-translate-x-[8vw]" initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>Find your</motion.span>
            <motion.span className="block italic text-amber-200 md:translate-x-[8vw]" initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}>address</motion.span>
          </h1>
          <Link href="/projects" className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white/40 bg-slate-950/45 px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white no-underline backdrop-blur-md transition-colors hover:bg-amber-300 hover:text-slate-950">
            Explore projects <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {!reduced && (
          <>
            <motion.p style={{ opacity: captionOpacity, y: captionY }} className="pointer-events-none absolute inset-x-0 top-[24vh] z-10 px-6 text-center font-cormorant-garamond text-4xl font-light italic text-white md:text-6xl">
              As the city lights up, come home.
            </motion.p>
            <motion.div style={{ opacity: cloudOpacity, scale: cloudScale }} className="pointer-events-none absolute inset-0 z-20">
              <div className="cloud-layer" />
              <div className="cloud-layer" style={{ animationDuration: '55s', top: '15%' }} />
            </motion.div>
            <motion.div style={{ opacity: exit }} className="pointer-events-none absolute inset-0 z-30 bg-slate-950" />
          </>
        )}
      </div>
    </section>
  )
}
