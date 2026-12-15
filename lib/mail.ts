import nodemailer from 'nodemailer'

interface SendEmailParams {
  to: string;
  subject: string;
  replyText: string;
  clientName: string;
  propertyName?: string;
  originalMessage?: string;
  agentName?: string;
  agentEmail?: string;
}

export interface SendEmailResult {
  success: boolean;
  simulated: boolean;
  messageId?: string;
  error?: string;
  html?: string;
}

/**
 * Sends an email using SMTP if configured, otherwise falls back to a simulated send.
 */
export async function sendEmail({
  to,
  subject,
  replyText,
  clientName,
  propertyName,
  originalMessage,
  agentName = 'Prestige Realty Team',
  agentEmail,
}: SendEmailParams): Promise<SendEmailResult> {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user || 'info@prestigerealty.com';

  const isConfigured = !!(host && user && pass);

  // Generate a premium HTML email template with Prestige Navy and Gold branding
  const formattedReplyText = replyText.replace(/\n/g, '<br />');
  
  const emailHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${subject}</title>
        <style>
          body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            background-color: #F8F9FA;
            margin: 0;
            padding: 0;
            -webkit-font-smoothing: antialiased;
          }
          .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #FFFFFF;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
            border: 1px border #EAEAEA;
          }
          .header {
            background-color: #1A2B4A; /* Prestige Navy */
            padding: 40px 30px;
            text-align: center;
          }
          .logo {
            color: #D4AF37; /* Prestige Gold */
            font-size: 26px;
            font-weight: 700;
            letter-spacing: 4px;
            margin: 0;
            text-transform: uppercase;
          }
          .sub-logo {
            color: #FFFFFF;
            font-size: 10px;
            letter-spacing: 3px;
            margin-top: 5px;
            text-transform: uppercase;
            opacity: 0.8;
          }
          .content {
            padding: 40px 30px;
            color: #333333;
            line-height: 1.6;
          }
          h2 {
            font-size: 20px;
            color: #1A2B4A;
            margin-top: 0;
            margin-bottom: 20px;
            font-weight: 600;
          }
          .message-body {
            font-size: 16px;
            color: #4A5568;
            margin-bottom: 30px;
          }
          .original-inquiry {
            background-color: #F7FAFC;
            border-left: 4px solid #D4AF37;
            padding: 18px;
            border-radius: 0 8px 8px 0;
            margin: 25px 0;
            font-size: 14px;
            color: #718096;
            font-style: italic;
          }
          .original-label {
            font-weight: bold;
            color: #1A2B4A;
            font-style: normal;
            margin-bottom: 5px;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .footer {
            background-color: #F7FAFC;
            padding: 30px;
            text-align: center;
            font-size: 12px;
            color: #A0AEC0;
            border-top: 1px solid #EDF2F7;
          }
          .footer p {
            margin: 5px 0;
          }
          .footer a {
            color: #D4AF37;
            text-decoration: none;
            font-weight: 600;
          }
          .signature {
            margin-top: 30px;
            border-top: 1px solid #EDF2F7;
            padding-top: 20px;
            font-size: 14px;
            color: #4A5568;
          }
          .signature-name {
            font-weight: bold;
            color: #1A2B4A;
          }
          .signature-title {
            color: #A0AEC0;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 class="logo">Prestige Realty</h1>
            <div class="sub-logo">Premium Estates</div>
          </div>
          <div class="content">
            <h2>Hello ${clientName},</h2>
            
            <div class="message-body">
              ${formattedReplyText}
            </div>

            ${originalMessage ? `
              <div class="original-inquiry">
                <div class="original-label">Inquiry Details${propertyName ? ` for ${propertyName}` : ''}:</div>
                "${originalMessage}"
              </div>
            ` : ''}

            <div class="signature">
              Best regards,<br />
              <span class="signature-name">${agentName}</span><br />
              <span class="signature-title">Consultant | Prestige Realty</span>
            </div>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Prestige Realty. All rights reserved.</p>
            <p>Sector 5, Chandigarh, Punjab 160005, India</p>
            <p>
              <a href="https://prestigerealty.com">Visit Website</a> | 
              <a href="tel:+919876543210">Contact Support</a>
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  if (!isConfigured) {
    // Simulation Mode
    console.log('--- EMAIL SENDING SIMULATED ---');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('From:', from);
    console.log('Reply-To:', agentEmail || from);
    console.log('Content (HTML Outline Generated)');
    console.log('-------------------------------');
    
    // Artificial delay to simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1200));

    return {
      success: true,
      simulated: true,
      messageId: `simulated-msg-${Math.random().toString(36).substr(2, 9)}@prestigerealty.com`,
      html: emailHtml,
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for other ports
      auth: {
        user,
        pass,
      },
    });

    const info = await transporter.sendMail({
      from: `"${agentName} via Prestige Realty" <${from}>`,
      to,
      subject,
      replyTo: agentEmail || from,
      html: emailHtml,
    });

    return {
      success: true,
      simulated: false,
      messageId: info.messageId,
      html: emailHtml,
    };
  } catch (err: any) {
    console.error('Nodemailer Error:', err);
    return {
      success: false,
      simulated: false,
      error: err.message || 'Unknown SMTP Error',
    };
  }
}
