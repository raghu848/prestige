'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'

const stats = [
  { value: 20, suffix: '+', title: 'Years', description: 'of experience in premium real estate' },
  { value: 1000, suffix: '+', title: 'Projects', description: 'delivered across premium markets' },
  { value: 10000, suffix: '+', title: 'Clients', description: 'satisfied and growing' },
  { value: 'Prime', suffix: '', title: 'Locations', description: 'strategic locations in prime sectors of Chandigarh' },
]

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) { setValue(to); return }
    const controls = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduced, to])

  return <span ref={ref}>{value.toLocaleString('en-IN')}</span>
}

export default function WhyPrestige() {
  return (
    <section className="section-padding bg-prestige-cream text-slate-950">
      <div className="container-custom">
        <span className="eyebrow">Why Prestige</span>
        <h2 className="display-xl mt-4 mb-16 max-w-3xl">Numbers we have <em className="text-amber-600">earned</em></h2>
        <div className="grid border-t border-slate-950/20 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }} className="border-b border-slate-950/20 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="font-cormorant-garamond text-6xl leading-none lg:text-7xl">{typeof stat.value === 'number' ? <CountUp to={stat.value} /> : stat.value}{stat.suffix}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">{stat.title}</p>
              <p className="mt-2 text-sm text-gray-600">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
