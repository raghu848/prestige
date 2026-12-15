'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'

interface ProjectCardProps {
  project: {
    id: string
    name: string
    slug: string
    category: string
    city: string
    hero_image_url: string
    price_min: number
    price_max?: number
    status: string
  }
}

const formatPrice = (price: number) => {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
  return `₹${price.toLocaleString()}`
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.category}/${project.slug}`} className="group block no-underline">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem]">
        <SafeImage src={project.hero_image_url || '/images/placeholder-project.jpg'} alt={project.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <span className="absolute bottom-4 left-4 rounded-full bg-prestige-cream px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-950">{project.category} · {project.status}</span>
        <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-50 transition-colors group-hover:bg-amber-600"><ArrowUpRight size={18} /></span>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-b border-slate-950/20 py-4">
        <h3 className="text-3xl text-slate-950">{project.name}</h3>
        <p className="whitespace-nowrap text-sm font-semibold text-amber-600">
          {formatPrice(project.price_min)}
          {project.price_max && project.price_max > project.price_min ? ` – ${formatPrice(project.price_max)}` : ''}
        </p>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gray-500">{project.city}</p>
    </Link>
  )
}
