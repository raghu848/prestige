'use client'

import Link from 'next/link'
import { ArrowUpRight, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const columns = [
  { title: 'Navigate', links: [['Browse Projects', '/projects'], ['Our Services', '/services'], ['About Us', '/about'], ['Blog', '/blog'], ['Contact', '/contact']] },
  { title: 'Services', links: [['Residential', '/projects?category=residential'], ['Commercial', '/projects?category=commercial'], ['Leasing', '/projects?category=leasing'], ['Agent Login', '/agent/login']] },
]

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-slate-950 text-slate-200">
      <div className="container-custom pt-24">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-slate-50/15 pb-16">
          <h2 className="display-xl max-w-3xl text-slate-50">Let’s find the place you’ll <em className="text-amber-400">call home.</em></h2>
          <Link href="/contact" aria-label="Book a visit" className="group flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full bg-amber-400 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 no-underline transition-transform hover:scale-105">
            <ArrowUpRight size={24} className="transition-transform group-hover:rotate-45" />
            Book a visit
          </Link>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title}>
              <p className="eyebrow mb-6">{column.title}</p>
              <ul className="space-y-3 text-sm">
                {column.links.map(([name, href]) => (
                  <li key={name}><Link href={href} className="text-slate-300 no-underline hover:text-amber-300">{name}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="text-sm">
            <p className="eyebrow mb-6">Visit</p>
            <p className="leading-relaxed text-slate-300">Sector 5, Chandigarh<br />Punjab 160005, India</p>
          </div>
          <div className="text-sm">
            <p className="eyebrow mb-6">Talk to us</p>
            <a href="tel:+919876543210" className="block text-slate-300 hover:text-amber-300">+91 98765 43210</a>
            <a href="mailto:info@prestigerealty.com" className="mt-3 block text-slate-300 hover:text-amber-300">info@prestigerealty.com</a>
            <div className="mt-6 flex gap-3">
              {[[Facebook, 'Facebook'], [Twitter, 'Twitter'], [Instagram, 'Instagram'], [Linkedin, 'LinkedIn']].map(([Icon, label]: any) => (
                <a key={label} href="#" aria-label={label} className="rounded-full border border-slate-50/20 p-3 transition-colors hover:bg-amber-400 hover:text-slate-950"><Icon size={14} /></a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="select-none text-center font-cormorant-garamond text-[21vw] leading-[0.8] text-slate-50/10">Prestige</p>

      <div className="container-custom flex flex-wrap justify-between gap-4 border-t border-slate-50/15 py-6 text-xs text-slate-400">
        <span>© {new Date().getFullYear()} Prestige Realty. All rights reserved.</span>
        <span className="flex gap-6">
          <Link href="/privacy" className="hover:text-amber-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-amber-300">Terms of Service</Link>
        </span>
      </div>
    </footer>
  )
}
