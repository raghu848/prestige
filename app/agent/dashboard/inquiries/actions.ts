'use server'

import { createClient } from '@/lib/supabase/server'
import { sendEmail } from '@/lib/mail'

interface SendReplyParams {
  inquiryId: string;
  toEmail: string;
  clientName: string;
  subject: string;
  replyText: string;
  propertyName?: string;
  originalMessage?: string;
}

export interface SendReplyResult {
  success: boolean;
  simulated?: boolean;
  dbUpdated?: boolean;
  error?: string;
  warning?: string;
}

export async function sendReplyAction({
  inquiryId,
  toEmail,
  clientName,
  subject,
  replyText,
  propertyName,
  originalMessage,
}: SendReplyParams): Promise<SendReplyResult> {
  try {
    const supabase = await createClient()
    if (!supabase) {
      return {
        success: false,
        error: 'Database configuration missing or Supabase client could not be initialized.',
      }
    }

    // 1. Authenticate agent
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return {
        success: false,
        error: 'Unauthorized. Please login to reply to inquiries.',
      }
    }

    // 2. Fetch agent profile details for custom email signature
    let agentName = 'Prestige Realty Team'
    let agentEmail = user.email

    try {
      const { data: adminProfile } = await supabase
        .from('admins')
        .select('name, email')
        .eq('id', user.id)
        .single()

      if (adminProfile) {
        agentName = adminProfile.name
        agentEmail = adminProfile.email || user.email
      }
    } catch (profileError) {
      console.warn('Could not load admin profile details, using defaults:', profileError)
    }

    // 3. Send the email using the mail utility
    const mailResult = await sendEmail({
      to: toEmail,
      subject,
      replyText,
      clientName,
      propertyName,
      originalMessage,
      agentName,
      agentEmail,
    })

    if (!mailResult.success) {
      return {
        success: false,
        error: mailResult.error || 'Failed to send the email reply via SMTP.',
      }
    }

    // 4. Update inquiry status and reply log in the database
    const { error: dbError } = await supabase
      .from('inquiries')
      .update({
        status: 'replied',
        reply_message: replyText,
        replied_at: new Date().toISOString(),
      })
      .eq('id', inquiryId)

    if (dbError) {
      console.warn('Database update failed after sending email:', dbError.message || dbError)

      // Gracefully handle missing database columns
      const isMissingColumns = 
        dbError.message?.includes('column') || 
        dbError.code === 'P0002' || 
        String(dbError.code).startsWith('42');

      if (isMissingColumns) {
        return {
          success: true,
          simulated: mailResult.simulated,
          dbUpdated: false,
          warning: 'Reply email was sent successfully, but reply details could not be logged in the database. Run the SQL migration script (database/add_reply_columns.sql) in the Supabase SQL Editor to enable tracking.',
        }
      }

      return {
        success: true,
        simulated: mailResult.simulated,
        dbUpdated: false,
        warning: `Reply email was sent successfully, but database tracking update failed: ${dbError.message}`,
      }
    }

    return {
      success: true,
      simulated: mailResult.simulated,
      dbUpdated: true,
    }
  } catch (err: any) {
    console.error('Server Action Error:', err)
    return {
      success: false,
      error: err.message || 'An unexpected server error occurred.',
    }
  }
}
