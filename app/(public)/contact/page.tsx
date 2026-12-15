'use client'

import PageHero from '@/components/cinematic/PageHero'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react'
import toast from 'react-hot-toast'
import dynamic from 'next/dynamic'
import { createClient } from '@/lib/supabase/client'

const GoogleMap = dynamic(() => import('@/components/ui/GoogleMap'), { ssr: false })

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  inquiry_type: z.enum(['general', 'consultation', 'agent']),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
  const [formType, setFormType] = useState<'general' | 'consultation' | 'agent'>('general')
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiry_type: 'general',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true)
    try {
      const supabase = createClient()
      if (supabase) {
        let finalMessage = data.message;
        if (data.inquiry_type && data.inquiry_type !== 'general') {
          const typeStr = data.inquiry_type.charAt(0).toUpperCase() + data.inquiry_type.slice(1);
          finalMessage = `[${typeStr} Inquiry] ${data.message}`;
        }

        const { error } = await supabase
          .from('inquiries')
          .insert([
            {
              name: data.name,
              email: data.email,
              phone: data.phone,
              message: finalMessage,
            },
          ])

        if (error) throw error
      } else {
        // Fallback or placeholder mode
        console.log('Demo Form Submission:', data)
        await new Promise(resolve => setTimeout(resolve, 1000))
      }

      toast.success('Thank you for your inquiry! We will contact you soon.')
      reset()
    } catch (error: any) {
      toast.error('Failed to submit: ' + (error.message || 'Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-prestige-cream">
      <PageHero eyebrow="Visit us" title="Say hello" subtitle="Get in touch with our team." image="/images/portfolio_night.jpg" />

      <div className="container-custom py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Forms */}
          <div>
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => setFormType('general')}
                className={`rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${formType === 'general' ? 'border-slate-950 bg-slate-950 text-slate-50' : 'border-slate-950/20 text-slate-700 hover:border-slate-950'}`}
              >
                General Inquiry
              </button>
              <button
                onClick={() => setFormType('consultation')}
                className={`rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${formType === 'consultation' ? 'border-slate-950 bg-slate-950 text-slate-50' : 'border-slate-950/20 text-slate-700 hover:border-slate-950'}`}
              >
                Project Consultation
              </button>
              <button
                onClick={() => setFormType('agent')}
                className={`rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${formType === 'agent' ? 'border-slate-950 bg-slate-950 text-slate-50' : 'border-slate-950/20 text-slate-700 hover:border-slate-950'}`}
              >
                Agent Signup
              </button>
            </div>

            <motion.div
              key={formType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-4"
            >
              <h2 className="text-4xl text-slate-950 mb-6">
                {formType === 'general' && 'General Inquiry'}
                {formType === 'consultation' && 'Project Consultation'}
                {formType === 'agent' && 'Agent Signup'}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <input type="hidden" {...register('inquiry_type')} value={formType} />

                <div>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Your Name"
                    className="field"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="Your Email"
                    className="field"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="Your Phone"
                    className="field"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {formType === 'consultation' && (
                  <div>
                    <input
                      type="number"
                      placeholder="Budget Range"
                      className="field"
                    />
                  </div>
                )}

                <div>
                  <textarea
                    {...register('message')}
                    placeholder="Your Message"
                    rows={6}
                    className="field"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center rounded-full bg-slate-950 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-slate-50 transition-colors hover:bg-amber-600"
                >
                  {submitting ? (
                    'Submitting...'
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      Submit
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="py-4">
              <h2 className="text-4xl text-slate-950 mb-6">Office Details</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-prestige-gold mt-1" size={24} />
                  <div>
                    <p className="font-semibold text-prestige-navy">Head Office</p>
                    <p className="text-gray-600">
                      Sector 5, Chandigarh<br />
                      Punjab 160005, India
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="text-prestige-gold" size={24} />
                  <a href="tel:+919876543210" className="text-gray-600 hover:text-prestige-gold">
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="text-prestige-gold" size={24} />
                  <a href="mailto:info@prestigerealty.com" className="text-gray-600 hover:text-prestige-gold">
                    info@prestigerealty.com
                  </a>
                </div>
              </div>
            </div>

            <div className="h-96 overflow-hidden rounded-t-[12rem] border border-slate-950/15">
              <GoogleMap
                center={{ lat: 30.7333, lng: 76.7794 }}
                zoom={15}
              />
            </div>

            <div className="border-t border-slate-950/15 pt-8">
              <h3 className="text-xl font-bold text-prestige-navy mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                >
                  <MessageSquare className="text-green-500" size={24} />
                  <span className="font-semibold">WhatsApp Us</span>
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center space-x-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                >
                  <Phone className="text-prestige-gold" size={24} />
                  <span className="font-semibold">Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}





