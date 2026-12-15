'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Fills its relative parent and drifts/zooms the content as it scrolls away. */
export default function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.25])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '16%'])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale, y }}>{children}</motion.div>
    </div>
  )
}
