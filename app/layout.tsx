import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'

const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const display = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Prestige Realty - Premium Real Estate in Chandigarh',
  description: 'Discover luxury residential, commercial, and leasing projects across premium markets. Expert real estate solutions with world-class amenities.',
  keywords: 'real estate, luxury homes, commercial property, Chandigarh, Prestige Realty',
  openGraph: {
    title: 'Prestige Realty - Premium Real Estate',
    description: 'Discover luxury residential, commercial, and leasing projects',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  )
}





