import emailjs from '@emailjs/browser';
import { RSVPFormData } from '../types';

export interface EmailSendResult {
  success: boolean;
  notConfigured?: boolean;
  message: string;
  error?: string;
  data?: Record<string, string>;
}

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  recipientEmail: 'rushilsalian13@gmail.com',
};

export const isEmailJSConfigured = (): boolean => {
  return Boolean(
    EMAILJS_CONFIG.serviceId && 
    EMAILJS_CONFIG.templateId && 
    EMAILJS_CONFIG.publicKey
  );
};

export async function sendRSVPEmail(formData: RSVPFormData): Promise<EmailSendResult> {
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  const guestCount = formData.guestCount || 1;
  const guestText = guestCount === 1 ? 'Just me' : `Me + ${guestCount - 1} guest${guestCount > 2 ? 's' : ''} (${guestCount} total)`;

  const templateParams: Record<string, string> = {
    to_email: EMAILJS_CONFIG.recipientEmail,
    participant_name: formData.fullName,
    participant_email: formData.email,
    participant_phone: formData.mobile,
    guest_count: guestText,
    attendance_status: formData.attendance === 'yes' ? "HELL YEAH! Confirmed In (Yes)" : "Cannot Make It (No)",
    optional_message: formData.message || 'No additional notes provided.',
    submission_timestamp: timestamp,
    trip_title: "GOA '26 — The Boys Trip (18-22 Mar 2026)",
  };

  // If environment variables are missing, do not fake a success!
  // Return notConfigured so the UI shows configuration steps and preview data
  if (!isEmailJSConfigured()) {
    console.warn(
      "[GOA '26 EmailJS] Missing VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, or VITE_EMAILJS_PUBLIC_KEY in .env. Submitted data:",
      templateParams
    );
    return {
      success: false,
      notConfigured: true,
      message: "EmailJS is not configured with live credentials.",
      data: templateParams,
    };
  }

  try {
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    if (response.status === 200) {
      return {
        success: true,
        message: "Your RSVP confirmation has been dispatched directly to the boys trip organizer!",
        data: templateParams,
      };
    } else {
      return {
        success: false,
        message: `Email delivery returned status ${response.status}: ${response.text}`,
      };
    }
  } catch (err: unknown) {
    console.error("[GOA '26 EmailJS Error]", err);
    const errorMessage = err instanceof Error ? err.message : "Network error connecting to email service.";
    return {
      success: false,
      message: "Failed to dispatch RSVP email. Please check your network connection or try again.",
      error: errorMessage,
    };
  }
}

