'use client'

import { useState } from 'react'
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  Clock, 
  Home, 
  Send, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Info,
  Calendar,
  Layers
} from 'lucide-react'
import toast from 'react-hot-toast'
import { sendReplyAction } from './actions'

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  created_at: string;
  status?: string;
  reply_message?: string;
  replied_at?: string;
  properties?: {
    title: string;
  };
}

interface InquiriesListProps {
  initialInquiries: Inquiry[];
  isSmtpConfigured: boolean;
}

export default function InquiriesList({ initialInquiries, isSmtpConfigured }: InquiriesListProps) {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries)
  const [activeInquiry, setActiveInquiry] = useState<Inquiry | null>(null)
  
  // Form fields
  const [subject, setSubject] = useState('')
  const [replyText, setReplyText] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState<string>('')
  const [isSending, setIsSending] = useState(false)
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null)

  // Predefined email templates
  const getTemplates = (clientName: string, propertyTitle: string) => [
    {
      id: 'general',
      name: 'General Follow-up',
      subject: `Inquiry Follow-up - Prestige Realty`,
      body: `Thank you for reaching out to Prestige Realty. I would be delighted to assist you with your inquiry regarding our real estate listings.\n\nCould you please let me know your convenient time for a brief discussion about your requirements? Alternatively, let me know if you would like me to call you on the number provided.`
    },
    {
      id: 'viewing',
      name: 'Schedule Site Visit',
      subject: `Site Viewing Schedule - ${propertyTitle || 'Property'}`,
      body: `Thank you for your interest in ${propertyTitle || 'our premium property'}. We would love to host you for a private, exclusive site viewing this week.\n\nWe have open slots on Wednesday and Saturday afternoons. Please let me know which date and time works best for you and your family so we can coordinate a private walkthrough.`
    },
    {
      id: 'brochure',
      name: 'Send Digital Brochure',
      subject: `Property Brochure & Pricing - ${propertyTitle || 'Property'}`,
      body: `Thank you for requesting information on ${propertyTitle || 'our property'}.\n\nI am pleased to share that I've compiled the detailed floor plans, amenity briefs, and payment plan guidelines for your review. Please let me know if you would like me to walk you through the pricing structure or schedule a visit.`
    }
  ]

  // Open modal and prefill default values
  const handleOpenReplyModal = (inquiry: Inquiry) => {
    setActiveInquiry(inquiry)
    const propertyTitle = inquiry.properties?.title || 'General Inquiry'
    const defaultTemplates = getTemplates(inquiry.name, propertyTitle)
    
    // Default to the first template (General Follow-up)
    setSubject(defaultTemplates[0].subject)
    setReplyText(defaultTemplates[0].body)
    setSelectedTemplate('general')
  }

  // Handle template switch
  const handleTemplateChange = (templateId: string, inquiry: Inquiry) => {
    setSelectedTemplate(templateId)
    const propertyTitle = inquiry.properties?.title || 'General Inquiry'
    const templates = getTemplates(inquiry.name, propertyTitle)
    const matched = templates.find(t => t.id === templateId)
    if (matched) {
      setSubject(matched.subject)
      setReplyText(matched.body)
    }
  }

  // Handle send reply action
  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeInquiry) return
    if (!replyText.trim()) {
      toast.error('Please write a reply message.')
      return
    }

    setIsSending(true)
    const loadingToast = toast.loading('Composing and sending reply email...')

    try {
      const result = await sendReplyAction({
        inquiryId: activeInquiry.id,
        toEmail: activeInquiry.email,
        clientName: activeInquiry.name,
        subject,
        replyText,
        propertyName: activeInquiry.properties?.title,
        originalMessage: activeInquiry.message
      })

      if (result.success) {
        // Update local state immediately
        setInquiries(prev => prev.map(inq => {
          if (inq.id === activeInquiry.id) {
            return {
              ...inq,
              status: 'replied',
              reply_message: replyText,
              replied_at: new Date().toISOString()
            }
          }
          return inq
        }))

        // Handle success notification
        toast.dismiss(loadingToast)
        if (result.warning) {
          toast(result.warning, {
            icon: '⚠️',
            duration: 8000,
            style: {
              border: '1px solid #E8C97A',
              padding: '16px',
              color: '#0A1128',
              backgroundColor: '#F9F7F2',
            }
          })
        } else {
          toast.success(
            result.simulated 
              ? 'Reply sent successfully! (Simulated & logged to console)' 
              : 'Email reply sent successfully to client\'s Gmail!',
            { duration: 5000 }
          )
        }

        setActiveInquiry(null)
      } else {
        toast.dismiss(loadingToast)
        toast.error(result.error || 'Failed to send reply.')
      }
    } catch (err: any) {
      toast.dismiss(loadingToast)
      toast.error(err.message || 'An error occurred. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  // Toggle history accordion
  const toggleHistory = (id: string) => {
    if (expandedHistoryId === id) {
      setExpandedHistoryId(null)
    } else {
      setExpandedHistoryId(id)
    }
  }

  return (
    <div className="space-y-6">
      {/* Configuration Notification Banner */}
      <div className={`p-4 rounded-2xl border flex items-start gap-3 transition-all duration-300 shadow-sm ${
        isSmtpConfigured 
          ? 'bg-emerald-50/50 border-emerald-100 text-emerald-900' 
          : 'bg-amber-50/50 border-amber-100 text-amber-900'
      }`}>
        <div className={`p-2 rounded-xl mt-0.5 flex-shrink-0 ${
          isSmtpConfigured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
        }`}>
          {isSmtpConfigured ? <CheckCircle2 size={18} /> : <Info size={18} />}
        </div>
        <div className="flex-1 space-y-1">
          <h4 className="font-bold text-sm">
            {isSmtpConfigured ? 'SMTP Mailer Configured' : 'Mailer Demo Mode Active'}
          </h4>
          <p className="text-xs leading-relaxed opacity-90">
            {isSmtpConfigured 
              ? 'Your SMTP email server is active. Client replies are sent via secure SMTP directly to their inboxes.'
              : 'SMTP configurations are currently missing from your environment variables. Emails will be simulated and fully logged in the terminal. To enable live email sending, add SMTP_HOST, SMTP_USER, and SMTP_PASS variables to your .env.local.'
            }
          </p>
        </div>
      </div>

      {/* inquiries List */}
      <div className="grid grid-cols-1 gap-6">
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 sm:p-24 text-center">
            <div className="inline-flex p-5 bg-gray-50 rounded-2xl text-gray-300 mb-6">
              <MessageSquare size={48} />
            </div>
            <h3 className="text-xl font-bold text-prestige-navy mb-2">No active leads</h3>
            <p className="text-gray-400 max-w-sm mx-auto text-sm">When clients express interest in your properties, their inquiries will materialize here.</p>
          </div>
        ) : (
          inquiries.map((inquiry) => {
            const isReplied = inquiry.status === 'replied'
            const showHistory = expandedHistoryId === inquiry.id
            
            return (
              <div key={inquiry.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                <div className="flex flex-col lg:flex-row">
                  {/* Meta Panel */}
                  <div className="lg:w-80 bg-[#fbfbfa]/60 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-prestige-navy text-prestige-gold rounded-xl flex items-center justify-center font-bold text-lg shadow-inner flex-shrink-0">
                          {inquiry.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-prestige-navy text-lg leading-tight truncate max-w-[180px] lg:max-w-none">{inquiry.name}</h3>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Potential Client</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                          <Mail size={16} className="text-prestige-gold flex-shrink-0" />
                          <span className="truncate">{inquiry.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                          <Phone size={16} className="text-prestige-gold flex-shrink-0" />
                          <span className="truncate">{inquiry.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 lg:mt-8 pt-6 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                        <Clock size={12} />
                        Received {new Date(inquiry.created_at).toLocaleDateString(undefined, {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Content Panel */}
                  <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8">
                        <div className="bg-indigo-50/50 px-4 py-2 rounded-xl border border-indigo-100 inline-flex items-center gap-2 max-w-full">
                          <Home size={16} className="text-indigo-600 flex-shrink-0" />
                          <div className="text-xs font-bold text-indigo-900 uppercase tracking-wide truncate">
                            Interest in: <span className="text-indigo-600">{inquiry.properties?.title || 'General Property Inquiry'}</span>
                          </div>
                        </div>
                        
                        <span className={`self-start sm:self-auto text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 ${
                          isReplied 
                            ? 'text-emerald-700 bg-emerald-50 border border-emerald-100' 
                            : 'text-amber-700 bg-amber-50 border border-amber-100'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isReplied ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          {isReplied ? 'Replied' : 'New Lead'}
                        </span>
                      </div>

                      <div className="relative mb-6">
                        <div className="absolute top-0 left-0 -ml-4 -mt-2 opacity-5 text-prestige-navy">
                          <MessageSquare size={64} />
                        </div>
                        <blockquote className="relative z-10 text-base text-prestige-navy/80 font-outfit leading-relaxed italic">
                          "{inquiry.message}"
                        </blockquote>
                      </div>

                      {/* Display Reply History if exists */}
                      {isReplied && inquiry.reply_message && (
                        <div className="mt-6 border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                          <button 
                            onClick={() => toggleHistory(inquiry.id)}
                            className="w-full flex items-center justify-between p-4 text-xs font-bold text-gray-500 uppercase tracking-wider hover:bg-gray-100/50 transition-all"
                          >
                            <span className="flex items-center gap-2">
                              <Calendar size={14} className="text-prestige-gold" />
                              Reply sent {inquiry.replied_at ? new Date(inquiry.replied_at).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'recently'}
                            </span>
                            {showHistory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                          
                          {showHistory && (
                            <div className="p-4 pt-0 border-t border-gray-100 text-sm text-gray-600 space-y-2 leading-relaxed whitespace-pre-line bg-white">
                              <p className="font-semibold text-xs text-prestige-navy mt-3">Last Sent Reply Message:</p>
                              <p className="italic bg-gray-50/50 p-3 rounded-xl border border-dashed border-gray-200">
                                "{inquiry.reply_message}"
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <button 
                        onClick={() => handleOpenReplyModal(inquiry)}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto ${
                          isReplied 
                            ? 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50' 
                            : 'bg-prestige-navy text-white hover:shadow-lg hover:-translate-y-0.5'
                        }`}
                      >
                        <Mail size={16} />
                        {isReplied ? 'Send Another Reply' : 'Reply from Dashboard'}
                      </button>

                      {inquiry.phone && (
                        <a 
                          href={`tel:${inquiry.phone}`} 
                          className="px-6 py-3 border border-gray-100 rounded-xl font-bold text-sm text-gray-500 hover:bg-gray-50 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
                        >
                          <Phone size={16} />
                          Contact Client
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Composition & Sending Modal */}
      {activeInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-prestige-navy text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-prestige-gold">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Draft Reply</h3>
                  <p className="text-[10px] text-gray-300 font-medium tracking-wide">Replying to {activeInquiry.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveInquiry(null)}
                className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSendReply} className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Recipient Details & Original Reference */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-semibold text-xs">RECIPIENT:</span>
                  <span className="font-bold text-prestige-navy">{activeInquiry.name} &lt;{activeInquiry.email}&gt;</span>
                </div>
                <div className="flex justify-between border-t border-gray-200/50 pt-2">
                  <span className="text-gray-400 font-semibold text-xs">PROPERTY:</span>
                  <span className="font-semibold text-indigo-700">{activeInquiry.properties?.title || 'General Property Inquiry'}</span>
                </div>
                <div className="border-t border-gray-200/50 pt-3 mt-2">
                  <span className="text-gray-400 font-semibold text-xs block mb-1">CLIENT INQUIRY MESSAGE:</span>
                  <p className="text-xs text-gray-500 italic bg-white p-2.5 rounded-lg border border-gray-100">
                    "{activeInquiry.message}"
                  </p>
                </div>
              </div>

              {/* Preset Templates Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-prestige-navy uppercase tracking-wider block">
                  Select Email Template
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {getTemplates(activeInquiry.name, activeInquiry.properties?.title || '').map((tmpl) => {
                    const isSelected = selectedTemplate === tmpl.id
                    return (
                      <button
                        key={tmpl.id}
                        type="button"
                        onClick={() => handleTemplateChange(tmpl.id, activeInquiry)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                          isSelected 
                            ? 'bg-prestige-gold/10 border-prestige-gold text-prestige-navy' 
                            : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1 text-prestige-navy">
                          <Layers size={14} className={isSelected ? 'text-prestige-gold' : 'text-gray-400'} />
                          {tmpl.name}
                        </div>
                        <p className="text-[10px] text-gray-400 font-normal line-clamp-1 truncate">{tmpl.subject}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Subject Field */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-prestige-navy uppercase tracking-wider block">
                  Email Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value)
                    setSelectedTemplate('') // Custom changes clear template selection
                  }}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-prestige-gold transition-all text-sm font-medium"
                  placeholder="Subject line..."
                />
              </div>

              {/* Reply Body TextArea */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-prestige-navy uppercase tracking-wider block">
                    Message Body
                  </label>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">
                    {replyText.length} characters
                  </span>
                </div>
                <textarea
                  required
                  rows={8}
                  value={replyText}
                  onChange={(e) => {
                    setReplyText(e.target.value)
                    setSelectedTemplate('') // Custom changes clear template selection
                  }}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-prestige-gold transition-all text-sm leading-relaxed"
                  placeholder="Write your email message here..."
                />
              </div>

              {/* Interactive Visual Email Preview Footer */}
              <div className="p-4 border border-dashed border-gray-200 rounded-2xl bg-[#fcfcfb]">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-2">
                  <Info size={14} />
                  <span>PREVIEW EMAIL FOOTER</span>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Best regards,<br />
                  <span className="font-bold text-prestige-navy">Logged-in Agent Signature</span><br />
                  Consultant | Prestige Realty &copy; {new Date().getFullYear()}
                </p>
              </div>

              {/* Send Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveInquiry(null)}
                  className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-6 py-2.5 bg-prestige-navy text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSending ? 'Sending...' : 'Send Email Reply'}
                  <Send size={14} className={isSending ? 'animate-pulse' : ''} />
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}
