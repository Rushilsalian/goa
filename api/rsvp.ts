import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

// In-memory store for demo (replace with database in production)
const rsvpStore: Array<{
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  attendance: 'yes' | 'no';
  guestCount: number;
  paymentRef?: string;
  message?: string;
  createdAt: string;
  organizerEmailStatus: 'pending' | 'sent' | 'failed';
  guestEmailStatus: 'pending' | 'sent' | 'failed' | 'not_applicable';
}> = [];

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Validate environment variables
function validateEnv(): { valid: boolean; missing: string[] } {
  const required = [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_SECURE',
    'SMTP_USER',
    'SMTP_PASSWORD',
    'SMTP_FROM_EMAIL',
    'SMTP_FROM_NAME',
    'ORGANIZER_EMAIL',
  ];
  
  const missing = required.filter(key => !process.env[key]);
  return { valid: missing.length === 0, missing };
}

// Rate limiting middleware
function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 5; // 5 requests per 15 minutes per IP
  
  const record = rateLimitStore.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true };
  }
  
  if (record.count >= maxRequests) {
    return { allowed: false, retryAfter: Math.ceil((record.resetTime - now) / 1000) };
  }
  
  record.count++;
  return { allowed: true };
}

// Create nodemailer transporter
function createTransporter() {
  const secure = process.env.SMTP_SECURE === 'true';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV === 'production',
    },
  });
}

// Send email to organizer
async function sendOrganizerEmail(data: {
  fullName: string;
  email: string;
  mobile: string;
  attendance: 'yes' | 'no';
  guestCount: number;
  paymentRef?: string;
  message?: string;
  createdAt: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = createTransporter();
    
    const attendanceLabel = data.attendance === 'yes' 
      ? '✅ CONFIRMED ATTENDING' 
      : '❌ DECLINED';
    const attendanceColor = data.attendance === 'yes' ? '#10B981' : '#EF4444';
    
    const guestText = data.guestCount === 1 
      ? 'Just themselves' 
      : `${data.guestCount} people (including guest${data.guestCount > 2 ? 's' : ''})`;
    
    const paymentRefHtml = data.paymentRef ? `
      <tr>
        <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Payment Ref</td>
        <td style="padding: 10px 0; color: #F59E0B; font-size: 14px; font-weight: 600; text-align: right; font-family: monospace;">${data.paymentRef}</td>
      </tr>
    ` : '';
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #080C14; color: #F1F5F9;">
        <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <!-- Header -->
          <div style="text-align: center; padding: 30px 0; border-bottom: 1px solid #1F2E47;">
            <div style="display: inline-block; width: 60px; height: 60px; background: linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%); border-radius: 16px; padding: 4px;">
              <div style="width: 100%; height: 100%; background: #080C14; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 24px;">🚂</span>
              </div>
            </div>
            <h1 style="color: #FFFFFF; margin: 20px 0 8px; font-size: 28px; font-weight: 800;">GOA '26</h1>
            <p style="color: #94A3B8; margin: 0; font-size: 14px;">The Boys Trip — New RSVP Received</p>
          </div>
          
          <!-- Status Badge -->
          <div style="text-align: center; margin: 30px 0;">
            <span style="display: inline-block; padding: 12px 24px; background-color: ${attendanceColor}20; border: 2px solid ${attendanceColor}; border-radius: 50px; color: ${attendanceColor}; font-weight: 700; font-size: 14px; letter-spacing: 0.5px;">
              ${attendanceLabel}
            </span>
          </div>
          
          <!-- Guest Info Card -->
          <div style="background: #0E1726; border: 1px solid #1F2E47; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
            <h2 style="color: #FFFFFF; margin: 0 0 20px; font-size: 18px; font-weight: 700;">Guest Details</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Name</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 16px; font-weight: 600; text-align: right;">${data.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Email</td>
                <td style="padding: 10px 0; color: #14B8A6; font-size: 14px; text-align: right;"><a href="mailto:${data.email}" style="color: #14B8A6; text-decoration: none;">${data.email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Phone</td>
                <td style="padding: 10px 0; color: #FFFFFF; font-size: 14px; text-align: right;">${data.mobile}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Guests</td>
                <td style="padding: 10px 0; color: #F59E0B; font-size: 14px; font-weight: 600; text-align: right;">${guestText}</td>
              </tr>
              ${paymentRefHtml}
              <tr>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Submitted</td>
                <td style="padding: 10px 0; color: #94A3B8; font-size: 14px; text-align: right;">${data.createdAt}</td>
              </tr>
            </table>
            
            ${data.message ? `
              <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #1F2E47;">
                <div style="color: #94A3B8; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Message</div>
                <div style="color: #E2E8F0; font-size: 14px; line-height: 1.6; background: #080C14; padding: 16px; border-radius: 8px; border: 1px solid #1F2E47;">${data.message.replace(/\n/g, '<br>')}</div>
              </div>
            ` : ''}
          </div>
          
          <!-- Payment Deadlines Reminder -->
          <div style="background: linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(239,68,68,0.1) 100%); border: 1px solid #F59E0B40; border-radius: 16px; padding: 20px; text-align: center; margin-bottom: 24px;">
            <div style="color: #F59E0B; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>⚠️</span> Payment Deadlines
            </div>
            <div style="color: #E2E8F0; font-size: 14px; line-height: 2;">
              <strong style="color: #F59E0B;">Advance:</strong> ₹3,000 pp by <strong style="color: #FFFFFF;">7 Jan 2026</strong><br>
              <strong style="color: #EF4444;">RSVP Confirmation:</strong> Before <strong style="color: #FFFFFF;">6 Jan 2026</strong>
            </div>
          </div>
          
          <!-- Trip Info -->
          <div style="background: linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(245,158,11,0.1) 100%); border: 1px solid #FF6B3540; border-radius: 16px; padding: 20px; text-align: center; margin-bottom: 24px;">
            <div style="color: #FF6B35; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Trip Details</div>
            <div style="color: #E2E8F0; font-size: 14px; line-height: 1.8;">
              <strong style="color: #FFFFFF;">Mumbai → Goa</strong> via Konkan Railway<br>
              <strong style="color: #FFFFFF;">18–22 March 2026</strong> • 5 Days / 4 Nights<br>
              <strong style="color: #FFFFFF;">North Goa Stay</strong> • Baga, Calangute, Candolim area
            </div>
          </div>
          
          <!-- Action Links -->
          <div style="text-align: center;">
            <a href="https://goa-rsvp.rushil-salian.com/" style="display: inline-block; padding: 14px 28px; background: linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%); color: #FFFFFF; text-decoration: none; border-radius: 12px; font-weight: 700; font-size: 14px;">View Trip Portal</a>
          </div>
          
          <!-- Footer -->
          <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #1F2E47; text-align: center;">
            <p style="color: #64748B; font-size: 12px; margin: 0;">This notification was sent from the GOA '26 RSVP System</p>
            <p style="color: #64748B; font-size: 11px; margin: 8px 0 0;">Reply directly to this email to contact ${data.fullName}</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    await transporter.sendMail({
      from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: process.env.ORGANIZER_EMAIL,
      subject: `New Goa Trip RSVP – ${data.fullName} (${attendanceLabel})`,
      html,
      replyTo: data.email,
    });
    
    return { success: true };
  } catch (error) {
    console.error('Organizer email error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Send confirmation email to guest
async function sendGuestConfirmationEmail(data: {
  fullName: string;
  email: string;
  guestCount: number;
  paymentRef?: string;
  createdAt: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = createTransporter();
    
    const guestText = data.guestCount === 1 
      ? 'just yourself' 
      : `yourself + ${data.guestCount - 1} guest${data.guestCount > 2 ? 's' : ''} (${data.guestCount} total)`;
    
    const paymentRefHtml = data.paymentRef ? `
      <tr>
        <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Payment Ref</td>
        <td style="padding: 12px 0; color: #F59E0B; font-size: 14px; font-weight: 600; text-align: right; font-family: monospace;">${data.paymentRef}</td>
      </tr>
    ` : `
      <tr>
        <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Payment Status</td>
        <td style="padding: 12px 0; color: #F59E0B; font-size: 14px; font-weight: 600; text-align: right;">Pending — Pay ₹5,000 pp by 7 Jan 2026</td>
      </tr>
    `;
    
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #080C14; color: #F1F5F9;">
        <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <!-- Header -->
          <div style="text-align: center; padding: 30px 0; border-bottom: 1px solid #1F2E47;">
            <div style="display: inline-block; width: 60px; height: 60px; background: linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%); border-radius: 16px; padding: 4px;">
              <div style="width: 100%; height: 100%; background: #080C14; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 24px;">🌴</span>
              </div>
            </div>
            <h1 style="color: #FFFFFF; margin: 20px 0 8px; font-size: 28px; font-weight: 800;">GOA '26</h1>
            <p style="color: #94A3B8; margin: 0; font-size: 14px;">The Boys Trip — RSVP Confirmed!</p>
          </div>
          
          <!-- Success Badge -->
          <div style="text-align: center; margin: 30px 0;">
            <div style="display: inline-block; width: 80px; height: 80px; background: linear-gradient(135deg, #10B981 0%, #14B8A6 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 36px; box-shadow: 0 0 30px -5px rgba(20, 184, 166, 0.5);">
              ✓
            </div>
          </div>
          
          <!-- Greeting -->
          <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color: #FFFFFF; margin: 0 0 12px; font-size: 24px; font-weight: 700;">You're In, ${data.fullName.split(' ')[0]}! 🎉</h2>
            <p style="color: #94A3B8; margin: 0; font-size: 16px; line-height: 1.6;">Your RSVP for the Goa trip has been confirmed. We're stoked to have you join the crew!</p>
          </div>
          
          <!-- Trip Details Card -->
          <div style="background: #0E1726; border: 1px solid #1F2E47; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
            <h3 style="color: #FFFFFF; margin: 0 0 20px; font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 20px;">📋</span> Your Booking Summary
            </h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Status</td>
                <td style="padding: 12px 0; color: #10B981; font-size: 14px; font-weight: 700; text-align: right;">✅ Confirmed Attending</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Guests</td>
                <td style="padding: 12px 0; color: #F59E0B; font-size: 14px; font-weight: 600; text-align: right;">${guestText}</td>
              </tr>
              ${paymentRefHtml}
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Trip Dates</td>
                <td style="padding: 12px 0; color: #FFFFFF; font-size: 14px; text-align: right;">18–22 March 2026</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Transport</td>
                <td style="padding: 12px 0; color: #FFFFFF; font-size: 14px; text-align: right;">Train (Konkan Railway)</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Stay</td>
                <td style="padding: 12px 0; color: #FFFFFF; font-size: 14px; text-align: right;">North Goa (Baga/Calangute/Candolim)</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; font-weight: 600;">Submitted</td>
                <td style="padding: 12px 0; color: #94A3B8; font-size: 13px; text-align: right;">${data.createdAt}</td>
              </tr>
            </table>
          </div>
          
          <!-- Payment Deadlines -->
          <div style="background: linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(239,68,68,0.1) 100%); border: 1px solid #F59E0B40; border-radius: 16px; padding: 20px; margin-bottom: 24px;">
            <div style="color: #F59E0B; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>💰</span> Payment Deadlines
            </div>
            <div style="color: #E2E8F0; font-size: 14px; line-height: 2; text-align: center;">
              <strong style="color: #F59E0B;">Advance:</strong> ₹3,000 per person by <strong style="color: #FFFFFF;">7 January 2026</strong><br>
              <strong style="color: #EF4444;">RSVP Confirmation:</strong> Before <strong style="color: #FFFFFF;">6 January 2026</strong>
            </div>
            <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #F59E0B30; text-align: center;">
              <p style="color: #94A3B8; font-size: 13px; margin: 0;">Payment details (UPI/Bank) will be shared via WhatsApp group.<br>Share payment screenshot for tracking.</p>
            </div>
          </div>
          
          <!-- Highlights -->
          <div style="background: linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(245,158,11,0.1) 100%); border: 1px solid #FF6B3540; border-radius: 16px; padding: 20px; margin-bottom: 24px;">
            <div style="color: #FF6B35; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>🔥</span> What's Coming Up
            </div>
            <ul style="margin: 0; padding-left: 20px; color: #E2E8F0; font-size: 14px; line-height: 2;">
              <li><strong style="color: #FFFFFF;">Scenic Konkan Railway</strong> — 92 tunnels, 2000+ bridges, coastal views</li>
              <li><strong style="color: #FFFFFF;">Baga Beach & Tito's Lane</strong> — Legendary North Goa nightlife</li>
              <li><strong style="color: #FFFFFF;">Anjuna, Vagator, Chapora Fort</strong> — Bohemian vibes & Dil Chahta Hai spots</li>
              <li><strong style="color: #FFFFFF;">Casino Night in Panaji</strong> — Floating casino, buffet & entertainment</li>
              <li><strong style="color: #FFFFFF;">South Goa Day Trip</strong> — Cabo de Rama, Agonda, Palolem beaches</li>
            </ul>
          </div>
          
          <!-- CTA Button -->
          <div style="text-align: center; margin-bottom: 30px;">
            <a href="https://goa-rsvp.rushil-salian.com/" style="display: inline-block; padding: 16px 32px; background: linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%); color: #FFFFFF; text-decoration: none; border-radius: 12px; font-weight: 700; font-size: 15px; box-shadow: 0 4px 20px rgba(255, 107, 53, 0.4);">
              View Full Itinerary & Download PDF
            </a>
          </div>
          
          <!-- Next Steps -->
          <div style="background: #0E1726; border: 1px solid #1F2E47; border-radius: 16px; padding: 20px; margin-bottom: 24px;">
            <div style="color: #14B8A6; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>📋</span> Next Steps
            </div>
            <ol style="margin: 0; padding-left: 20px; color: #94A3B8; font-size: 13px; line-height: 2.2;">
              <li><strong style="color: #E2E8F0;">Pay advance ₹3,000 pp</strong> by 7 Jan 2026 (UPI/Bank details on WhatsApp)</li>
              <li><strong style="color: #E2E8F0;">Book your train tickets</strong> via IRCTC (Mumbai CSMT → Madgaon)</li>
              <li><strong style="color: #E2E8F0;">Confirm accommodation</strong> at your preferred North Goa property</li>
              <li><strong style="color: #E2E8F0;">Join the WhatsApp group</strong> (link will be shared closer to dates)</li>
              <li><strong style="color: #E2E8F0;">Pack for 5 days</strong> of beaches, forts, parties & memories</li>
            </ol>
          </div>
          
          <!-- Footer -->
          <div style="text-align: center; padding-top: 20px; border-top: 1px solid #1F2E47;">
            <p style="color: #64748B; font-size: 13px; margin: 0 0 8px;">Can't make it anymore? <a href="https://goa-rsvp.rushil-salian.com/rsvp" style="color: #FF6B35; text-decoration: none;">Update your RSVP</a></p>
            <p style="color: #64748B; font-size: 11px; margin: 0;">GOA '26 — The Boys Trip • Organized with ❤️ for the crew</p>
            <p style="color: #64748B; font-size: 11px; margin: 4px 0 0;">https://goa-rsvp.rushil-salian.com/</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    await transporter.sendMail({
      from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: data.email,
      subject: 'Your Goa Trip RSVP is Confirmed! 🌴',
      html,
    });
    
    return { success: true };
  } catch (error) {
    console.error('Guest confirmation email error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // Rate limiting
  const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || 'unknown';
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return res.status(429).json({ 
      error: 'Too many requests. Please try again later.',
      retryAfter: rateLimit.retryAfter 
    });
  }
  
  // Validate environment
  const envValidation = validateEnv();
  if (!envValidation.valid) {
    console.error('Missing SMTP env vars:', envValidation.missing);
    return res.status(500).json({ 
      error: 'Server configuration error. Please contact the organizer.' 
    });
  }
  
  try {
    const { fullName, email, mobile, attendance, guestCount, paymentRef, message } = req.body;
    
    // Server-side validation
    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Full name must be at least 2 characters' });
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    
    if (!mobile || mobile.replace(/\D/g, '').length < 10) {
      return res.status(400).json({ error: 'Invalid mobile number' });
    }
    
    if (!['yes', 'no'].includes(attendance)) {
      return res.status(400).json({ error: 'Invalid attendance value' });
    }
    
    const count = attendance === 'yes' ? (guestCount || 1) : 0;
    if (attendance === 'yes' && (count < 1 || count > 10)) {
      return res.status(400).json({ error: 'Guest count must be between 1 and 10' });
    }
    
    // Check for duplicate (same email, recent submission)
    const recentDuplicate = rsvpStore.find(r => 
      r.email === email && 
      Date.now() - new Date(r.createdAt).getTime() < 60000 // 1 minute
    );
    
    if (recentDuplicate) {
      return res.status(409).json({ 
        error: 'Duplicate submission detected. Please wait before submitting again.' 
      });
    }
    
    // Create RSVP record
    const createdAt = new Date().toLocaleString('en-IN', { 
      timeZone: 'Asia/Kolkata', 
      dateStyle: 'full', 
      timeStyle: 'medium' 
    });
    
    const rsvpRecord = {
      id: `rsvp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      mobile: mobile.trim(),
      attendance,
      guestCount: count,
      paymentRef: paymentRef?.trim() || '',
      message: message?.trim() || '',
      createdAt,
      organizerEmailStatus: 'pending' as const,
      guestEmailStatus: 'pending' as const,
    };
    
    // Store RSVP (in production, save to database)
    rsvpStore.push(rsvpRecord);
    
    // Send organizer email
    const organizerResult = await sendOrganizerEmail({
      fullName: rsvpRecord.fullName,
      email: rsvpRecord.email,
      mobile: rsvpRecord.mobile,
      attendance: rsvpRecord.attendance,
      guestCount: rsvpRecord.guestCount,
      paymentRef: rsvpRecord.paymentRef,
      message: rsvpRecord.message,
      createdAt: rsvpRecord.createdAt,
    });
    
    rsvpRecord.organizerEmailStatus = organizerResult.success ? 'sent' : 'failed';
    
    // Send guest confirmation email (only if attending)
    if (attendance === 'yes') {
      const guestResult = await sendGuestConfirmationEmail({
        fullName: rsvpRecord.fullName,
        email: rsvpRecord.email,
        guestCount: rsvpRecord.guestCount,
        paymentRef: rsvpRecord.paymentRef,
        createdAt: rsvpRecord.createdAt,
      });
      rsvpRecord.guestEmailStatus = guestResult.success ? 'sent' : 'failed';
    } else {
      rsvpRecord.guestEmailStatus = 'not_applicable';
    }
    
    // Return success response
    return res.status(200).json({
      success: true,
      message: attendance === 'yes' 
        ? 'RSVP confirmed! Check your email for confirmation details.'
        : 'RSVP received. Thanks for letting us know.',
      data: {
        id: rsvpRecord.id,
        fullName: rsvpRecord.fullName,
        email: rsvpRecord.email,
        mobile: rsvpRecord.mobile,
        attendance: rsvpRecord.attendance,
        guestCount: rsvpRecord.guestCount,
        paymentRef: rsvpRecord.paymentRef,
        createdAt: rsvpRecord.createdAt,
        organizerEmailStatus: rsvpRecord.organizerEmailStatus,
        guestEmailStatus: rsvpRecord.guestEmailStatus,
      },
    });
    
  } catch (error) {
    console.error('RSVP API error:', error);
    return res.status(500).json({ 
      error: 'Internal server error. Your RSVP was saved but email delivery may have failed.' 
    });
  }
}