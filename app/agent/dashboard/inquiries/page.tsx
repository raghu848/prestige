import { createClient } from '@/lib/supabase/server'
import { MessageSquare, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import InquiriesList from './InquiriesList'

export const dynamic = 'force-dynamic'

export default async function InquiriesPage() {
    const supabase = await createClient()
    let inquiries = []

    const isSmtpConfigured = !!(
        process.env.SMTP_HOST && 
        process.env.SMTP_USER && 
        process.env.SMTP_PASS
    )

    if (!supabase) {
        console.warn('Supabase not configured. Using fallback inquiries.')
        inquiries = [
            {
                id: '1',
                name: 'John Doe',
                email: 'john@example.com',
                phone: '+1 234 567 8901',
                created_at: new Date().toISOString(),
                message: 'I am interested in the penthouse. Can we schedule a viewing?',
                status: 'new',
                properties: { title: 'Modern Sky Penthouse' }
            },
            {
                id: '2',
                name: 'Jane Smith',
                email: 'jane@example.com',
                phone: '+1 987 654 3210',
                created_at: new Date(Date.now() - 86400000).toISOString(),
                message: 'Looking for a villa in Chandigarh. Do you have any other options?',
                status: 'replied',
                reply_message: 'Hi Jane, we have several beautiful villas available in Chandigarh. I\'ve sent a detailed options sheet to your email address.',
                replied_at: new Date(Date.now() - 43200000).toISOString(),
                properties: { title: 'The Golden Residence' }
            }
        ]
    } else {
        try {
            const { data, error } = await supabase
                .from('inquiries')
                .select('*, properties(title)')
                .order('created_at', { ascending: false })

            if (error) throw error;
            inquiries = data || []
        } catch (err: any) {
            console.error('Error fetching inquiries:', err.message || err);
            return (
                <div className="max-w-4xl mx-auto py-20 text-center">
                    <div className="inline-flex p-6 bg-rose-50 text-rose-500 rounded-3xl mb-8">
                        <MessageSquare size={48} />
                    </div>
                    <h2 className="text-2xl font-bold text-prestige-navy mb-4">Inquiries Load Failed</h2>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        We couldn\'t retrieve the inquiries. This might be due to a paused Supabase project or a database connection error.
                    </p>
                    <div className="p-4 bg-gray-50 rounded-xl text-xs font-mono text-gray-500 border border-gray-100 inline-block text-left mb-8 max-w-full overflow-auto">
                        {err.message || 'Unknown database error'}
                    </div>
                    <div className="flex justify-center">
                        <Link href="/agent/dashboard" className="px-8 py-3 bg-prestige-navy text-white rounded-xl font-bold">
                            Return to Dashboard
                        </Link>
                    </div>
                </div>
            )
        }
    }

    return (
        <div className="max-w-6xl mx-auto space-y-10 pb-20">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold text-prestige-navy">
                        Client Inquiries
                    </h1>
                    <p className="text-gray-500 mt-2 font-[family-name:var(--font-outfit)] text-sm sm:text-base">
                        Manage your leads and respond directly to their inquiries via email.
                    </p>
                </div>
                <Link
                    href="/agent/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 border border-gray-100 bg-white text-gray-500 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm text-sm"
                >
                    <ArrowLeft size={18} />
                    Back to Insight
                </Link>
            </div>

            {/* Inquiries Client List Component */}
            <InquiriesList initialInquiries={inquiries} isSmtpConfigured={isSmtpConfigured} />
        </div>
    )
}
