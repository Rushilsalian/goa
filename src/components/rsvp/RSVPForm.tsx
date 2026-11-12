import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import confetti from 'canvas-confetti';
import { 
  sendRSVPEmail, 
  EMAILJS_CONFIG, 
  EmailSendResult 
} from '../../lib/emailjs';
import { RSVPFormData } from '../../types';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Send, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  Info,
  Copy,
  Check
} from 'lucide-react';

const rsvpSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: 'Full name must be at least 2 characters' })
    .max(50, { message: 'Name cannot exceed 50 characters' }),
  email: z
    .string()
    .email({ message: 'Please enter a valid email address' }),
  mobile: z
    .string()
    .min(10, { message: 'Please enter a valid 10-digit mobile number' })
    .regex(/^[0-9+\-\s()]{10,15}$/, { message: 'Invalid phone number format' }),
  attendance: z.enum(['yes', 'no'], {
    required_error: 'Please let the boys know if you are coming',
  }),
  message: z.string().max(300, { message: 'Message cannot exceed 300 characters' }).optional(),
});

type RSVPFormValues = z.infer<typeof rsvpSchema>;

interface RSVPFormProps {
  onSuccess?: () => void;
  standalone?: boolean;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ onSuccess, standalone = false }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<EmailSendResult | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<RSVPFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      attendance: 'yes',
      message: '',
    },
  });

  const attendanceValue = watch('attendance');

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B35', '#F59E0B', '#14B8A6', '#38BDF8'],
      });
    } catch {
      // Fallback if canvas is not supported
    }
  };

  const onSubmit = async (data: RSVPFormValues) => {
    setIsSubmitting(true);
    setSubmissionResult(null);

    const result = await sendRSVPEmail(data as RSVPFormData);
    setIsSubmitting(false);
    setSubmissionResult(result);

    if (result.success || (result.notConfigured && data.attendance === 'yes')) {
      triggerConfetti();
      if (onSuccess) {
        setTimeout(onSuccess, 5000);
      }
    }
  };

  const handleCopyEnv = () => {
    const envSnippet = `VITE_EMAILJS_SERVICE_ID=your_service_id\nVITE_EMAILJS_TEMPLATE_ID=your_template_id\nVITE_EMAILJS_PUBLIC_KEY=your_public_key`;
    navigator.clipboard.writeText(envSnippet);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className={`w-full ${standalone ? 'max-w-xl mx-auto' : ''}`}>
      {/* Success State */}
      {submissionResult?.success && (
        <div className="p-6 sm:p-8 rounded-3xl bg-goa-card/90 border border-emerald-500/30 text-center space-y-4 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-display text-white">
              You're Locked In for GOA '26!
            </h3>
            <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
              Confirmation email successfully dispatched to organizer at{' '}
              <span className="text-goa-orange font-semibold">{EMAILJS_CONFIG.recipientEmail}</span>.
              Pack your bags, the highway awaits on 12 December!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left text-xs space-y-1.5 text-slate-300">
            <div className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
              Confirmation Summary:
            </div>
            <div><strong className="text-white">Name:</strong> {submissionResult.data?.participant_name}</div>
            <div><strong className="text-white">Email:</strong> {submissionResult.data?.participant_email}</div>
            <div><strong className="text-white">Phone:</strong> {submissionResult.data?.participant_phone}</div>
            <div><strong className="text-white">Status:</strong> {submissionResult.data?.attendance_status}</div>
          </div>

          <button
            onClick={() => {
              setSubmissionResult(null);
              reset();
            }}
            className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white transition-colors"
          >
            Submit Another Response
          </button>
        </div>
      )}

      {/* Unconfigured EmailJS Info State (Per Prompt Requirement) */}
      {submissionResult?.notConfigured && (
        <div className="p-6 sm:p-8 rounded-3xl bg-goa-card/95 border border-amber-500/40 space-y-5 animate-fadeIn">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Response Captured (Frontend Demo Mode)
              </h3>
              <p className="text-xs text-amber-300/90 mt-1 leading-relaxed">
                Notice: EmailJS environment variables (<code className="text-amber-200">VITE_EMAILJS_*</code>) are not configured in your <code className="text-amber-200">.env</code> file. As per design requirements, we do not fake a live email send.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-goa-navy/80 border border-white/10 text-xs space-y-2 text-slate-300">
            <div className="font-semibold text-goa-tealLight flex items-center justify-between">
              <span>Submitted RSVP Payload (Ready for {EMAILJS_CONFIG.recipientEmail}):</span>
              <span className="text-[10px] text-emerald-400 font-mono">Validated by Zod ✓</span>
            </div>
            <pre className="p-3 rounded-xl bg-black/40 font-mono text-[11px] text-slate-200 overflow-x-auto whitespace-pre-wrap">
{JSON.stringify(submissionResult.data, null, 2)}
            </pre>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                How to enable live email delivery:
              </span>
              <button
                type="button"
                onClick={handleCopyEnv}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-goa-orange hover:text-amber-400"
              >
                {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey ? 'Copied' : 'Copy Variables'}</span>
              </button>
            </div>
            <ol className="text-xs text-slate-300 space-y-1 list-decimal list-inside leading-relaxed">
              <li>Sign up for a free account at <a href="https://www.emailjs.com/" target="_blank" rel="noreferrer" className="text-goa-orange underline">emailjs.com</a>.</li>
              <li>Create an Email Service connecting to Gmail or your preferred provider.</li>
              <li>Create an Email Template mapped to variables (<code className="text-goa-tealLight">participant_name</code>, <code className="text-goa-tealLight">participant_email</code>, <code className="text-goa-tealLight">participant_phone</code>, <code className="text-goa-tealLight">attendance_status</code>, <code className="text-goa-tealLight">optional_message</code>).</li>
              <li>Add <code className="text-goa-tealLight">VITE_EMAILJS_SERVICE_ID</code>, <code className="text-goa-tealLight">VITE_EMAILJS_TEMPLATE_ID</code>, and <code className="text-goa-tealLight">VITE_EMAILJS_PUBLIC_KEY</code> to your <code className="text-slate-100">.env</code> file.</li>
            </ol>
          </div>

          <button
            onClick={() => {
              setSubmissionResult(null);
              reset();
            }}
            className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white transition-colors"
          >
            Done / Submit Another Response
          </button>
        </div>
      )}

      {/* Error State */}
      {submissionResult && !submissionResult.success && !submissionResult.notConfigured && (
        <div className="p-4 mb-6 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
          <div>
            <div className="font-bold text-white">Submission Failed</div>
            <div>{submissionResult.message}</div>
          </div>
        </div>
      )}

      {/* Main Form */}
      {!submissionResult?.success && !submissionResult?.notConfigured && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          {/* EmailJS Status Tag */}
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px]">
            <span className="text-slate-400">Email Delivery Target:</span>
            <span className="font-mono text-goa-tealLight font-semibold">
              {EMAILJS_CONFIG.recipientEmail}
            </span>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
              Full Name <span className="text-goa-orange">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="e.g. Rushil Salian"
                {...register('fullName')}
                disabled={isSubmitting}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all ${
                  errors.fullName ? 'border-rose-500/60' : 'border-white/10 hover:border-white/20'
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.fullName.message}</span>
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
              Email Address <span className="text-goa-orange">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="e.g. rushil@example.com"
                {...register('email')}
                disabled={isSubmitting}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all ${
                  errors.email ? 'border-rose-500/60' : 'border-white/10 hover:border-white/20'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
              Mobile Number (WhatsApp) <span className="text-goa-orange">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                placeholder="e.g. +91 98765 43210"
                {...register('mobile')}
                disabled={isSubmitting}
                className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all ${
                  errors.mobile ? 'border-rose-500/60' : 'border-white/10 hover:border-white/20'
                }`}
              />
            </div>
            {errors.mobile && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.mobile.message}</span>
              </p>
            )}
          </div>

          {/* Attendance Radio Confirmation */}
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-2">
              Are you coming on the trip? <span className="text-goa-orange">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  attendanceValue === 'yes'
                    ? 'bg-gradient-to-br from-goa-orange/20 to-amber-500/20 border-goa-orange text-white shadow-glow-orange'
                    : 'bg-goa-card/60 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  value="yes"
                  {...register('attendance')}
                  className="sr-only"
                />
                <span className="text-lg mb-1">🌴🔥</span>
                <span className="text-xs font-bold text-center">
                  HELL YEAH, I'M IN!
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Dec 12 - 17, 2026
                </span>
              </label>

              <label
                className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  attendanceValue === 'no'
                    ? 'bg-rose-500/20 border-rose-500 text-white'
                    : 'bg-goa-card/60 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  value="no"
                  {...register('attendance')}
                  className="sr-only"
                />
                <span className="text-lg mb-1">😢💔</span>
                <span className="text-xs font-bold text-center">
                  Sadly Gotta Skip
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Missing the legend
                </span>
              </label>
            </div>
            {errors.attendance && (
              <p className="text-xs text-rose-400 mt-1">{errors.attendance.message}</p>
            )}
          </div>

          {/* Optional Message */}
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
              Optional Message / Driving Preference / Vibe Notes
            </label>
            <div className="relative">
              <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <textarea
                rows={3}
                placeholder="e.g. Can drive the expressway stretch, ready for watersports, pumped for Tito's!"
                {...register('message')}
                disabled={isSubmitting}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border border-white/10 hover:border-white/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 sm:py-4 px-6 rounded-2xl font-display font-black text-sm uppercase tracking-wider text-white bg-gradient-to-r from-goa-orange via-amber-500 to-goa-orange bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-glow-orange active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Your Spot...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Confirm My Spot For Goa</span>
                <Sparkles className="w-4 h-4 text-amber-200" />
              </>
            )}
          </button>

          <p className="text-center text-[11px] text-slate-400">
            🔒 Strictly frontend submission. No persistent browser storage or external tracking.
          </p>
        </form>
      )}
    </div>
  );
};
