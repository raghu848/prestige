-- Migration: Add reply columns to inquiries table
-- Run this script in your Supabase SQL Editor to enable direct email replies and tracking from the Agent Dashboard.

-- Add columns to the public.inquiries table if they do not exist
ALTER TABLE public.inquiries 
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'new' CHECK (status IN ('new', 'replied')),
ADD COLUMN IF NOT EXISTS reply_message TEXT,
ADD COLUMN IF NOT EXISTS replied_at TIMESTAMP WITH TIME ZONE;

-- Create an index for status to optimize filtering queries
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(status);

-- Optional: Comments to explain the purpose of these new columns
COMMENT ON COLUMN public.inquiries.status IS 'The current state of the inquiry: new or replied';
COMMENT ON COLUMN public.inquiries.reply_message IS 'The last email reply message sent to the client';
COMMENT ON COLUMN public.inquiries.replied_at IS 'The timestamp when the agent replied to the inquiry';
