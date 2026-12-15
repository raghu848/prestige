'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle?: string
  image: string
  /** colour of the content that follows */
  tone?: 'light' | 'dark'
}

export default function PageHero({ eyebrow, title, subtitle, image, tone = 'light' }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reduced ? 1.05 : 1.3])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} className="relative h-[82svh] min-h-[520px] w-full overflow-hidden bg-slate-950">
      <motion.div className="absolute inset-0" style={{ scale, y: imageY }}>
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/35 to-slate-950/70" />
      <div className="cloud-layer opacity-30" />
      <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-20 text-center">
        <motion.span initial={{ opacity: 0, letterSpacing: '0.2em' }} animate={{ opacity: 1, letterSpacing: '0.5em' }} transition={{ duration: 1.2 }} className="mb-5 text-[11px] font-semibold uppercase text-amber-300">
          {eyebrow}
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 50, rotateX: -35 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 900 }} className="max-w-5xl font-cormorant-garamond text-6xl font-light leading-[0.95] text-white md:text-8xl lg:text-9xl">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="mt-7 max-w-xl text-base font-light leading-relaxed text-slate-200 md:text-lg">
            {subtitle}
          </motion.p>
        )}
      </motion.div>
      <div className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent ${tone === 'light' ? 'from-prestige-cream' : 'from-slate-950'}`} />
    </section>
  )
}
