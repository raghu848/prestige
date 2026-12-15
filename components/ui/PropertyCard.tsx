'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'

interface PropertyCardProps {
    property: {
        id: string
        title: string
        slug: string
        price: number
        property_type: string
        bedrooms: number
        bathrooms: number
        area_sqft: number
        address: string
        city: string
        featured_image: string
        is_featured: boolean
        status: string
    }
}

export default function PropertyCard({ property }: PropertyCardProps) {
    return (
        <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <Link href={`/properties/${property.slug}`} className="group block no-underline">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem]">
                    <SafeImage src={property.featured_image} alt={property.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-prestige-cream px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-950">{property.status}</span>
                    <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-50 transition-colors group-hover:bg-amber-600"><ArrowUpRight size={18} /></span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-amber-500/40 py-4">
                    <h3 className="text-3xl text-slate-50">{property.title}</h3>
                    <p className="whitespace-nowrap text-sm font-semibold text-amber-400">₹{(property.price / 10000000).toFixed(2)} Cr</p>
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                    {property.city} · {property.bedrooms} beds · {property.bathrooms} baths · {property.area_sqft} sq ft
                </p>
            </Link>
        </motion.article>
    )
}
