'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SplitText from './SplitText'

export default function StorySection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const { scrollYProgress: passing } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateY = useTransform(passing, [0, 1], [28, -18])
  const drift = useTransform(passing, [0, 1], [120, -120])

  return (
    <section ref={ref} className="relative h-[220vh] bg-slate-950">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.45em] text-amber-300">Our story</span>
            <h2 className="mt-6 font-cormorant-garamond text-4xl font-light leading-tight text-white md:text-6xl" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)' }}>
              <SplitText text="Every family deserves an address as distinctive as they are." progress={scrollYProgress} range={[0, 0.6]} />
            </h2>
            <p className="mt-8 max-w-md font-light leading-relaxed text-slate-400">
              For over 20 years we have shaped residential, commercial and leasing spaces across Chandigarh.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-3 border-b border-amber-300/50 pb-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200 no-underline hover:text-white">
              Our legacy <ArrowRight size={14} />
            </Link>
          </div>
          <motion.div style={{ rotateY, y: drift, transformPerspective: 1200 }} className="relative hidden aspect-[4/5] max-h-[72vh] w-full overflow-hidden rounded-t-full border border-amber-300/30 lg:block">
            <Image src="/images/construction/frame_12.png" alt="A completed Prestige residence" fill sizes="50vw" className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
