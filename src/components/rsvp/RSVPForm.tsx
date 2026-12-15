import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import confetti from 'canvas-confetti';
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
  Users,
  ShieldCheck,
  XCircle,
  Receipt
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
  guestCount: z.number().int().min(1).max(10).optional(),
  paymentRef: z.string().max(50).optional(),
  message: z.string().max(300, { message: 'Message cannot exceed 300 characters' }).optional(),
});

type RSVPFormValues = z.infer<typeof rsvpSchema>;

interface RSVPSubmissionResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    fullName: string;
    email: string;
    mobile: string;
    attendance: 'yes' | 'no';
    guestCount: number;
    paymentRef?: string;
    createdAt: string;
    organizerEmailStatus: 'pending' | 'sent' | 'failed';
    guestEmailStatus: 'pending' | 'sent' | 'failed' | 'not_applicable';
  };
  error?: string;
  retryAfter?: number;
}

interface RSVPFormProps {
  onSuccess?: () => void;
  standalone?: boolean;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ onSuccess, standalone = false }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<RSVPSubmissionResponse | null>(null);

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
      guestCount: 1,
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

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      setIsSubmitting(false);
      setSubmissionResult(result);

      if (result.success) {
        triggerConfetti();
        if (onSuccess) {
          setTimeout(onSuccess, 5000);
        }
      }
    } catch (error) {
      setIsSubmitting(false);
      setSubmissionResult({
        success: false,
        message: 'Network error. Please check your connection and try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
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
              {submissionResult.data?.attendance === 'yes' 
                ? "You're Locked In for GOA '26!" 
                : 'RSVP Received — Thanks for Letting Us Know'}
            </h3>
            <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
              {submissionResult.data?.attendance === 'yes'
                ? 'Confirmation email sent to your inbox! Pack your bags, the train awaits on 18 March!'
                : 'The organizer has been notified. We\'ll miss you on this one!'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left text-xs space-y-1.5 text-slate-300">
            <div className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
              Confirmation Summary:
            </div>
            <div><strong className="text-white">Name:</strong> {submissionResult.data?.fullName}</div>
            <div><strong className="text-white">Email:</strong> {submissionResult.data?.email}</div>
            <div><strong className="text-white">Phone:</strong> {submissionResult.data?.mobile}</div>
            <div><strong className="text-white">Guests:</strong> {submissionResult.data?.guestCount}</div>
            {submissionResult.data?.paymentRef && (
              <div><strong className="text-white">Payment Ref:</strong> <span className="font-mono text-amber-300">{submissionResult.data?.paymentRef}</span></div>
            )}
            <div><strong className="text-white">Status:</strong> {submissionResult.data?.attendance === 'yes' ? '✅ Attending' : '❌ Not Attending'}</div>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 mt-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Saved to database</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-amber-400">
              <Info className="w-3.5 h-3.5" />
              <span>Organizer email: {submissionResult.data?.organizerEmailStatus === 'sent' ? '✅ Sent' : '❌ Failed'}</span>
            </div>
            {submissionResult.data?.attendance === 'yes' && (
              <div className="flex items-center gap-1.5 text-[10px] text-blue-400">
                <Info className="w-3.5 h-3.5" />
                <span>Guest confirmation: {submissionResult.data?.guestEmailStatus === 'sent' ? '✅ Sent' : '❌ Failed'}</span>
              </div>
            )}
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

      {/* Rate Limited / Error State */}
      {submissionResult && !submissionResult.success && (
        <div className="p-4 mb-6 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs">
          <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
          <div>
            <div className="font-bold text-white">
              {submissionResult.retryAfter 
                ? `Rate Limited — Try again in ${submissionResult.retryAfter}s` 
                : 'Submission Failed'}
            </div>
            <div>{submissionResult.message}</div>
            {submissionResult.error && (
              <details className="mt-2">
                <summary className="cursor-pointer text-[10px] text-slate-400">Technical Details</summary>
                <pre className="mt-2 p-2 bg-black/40 text-[10px] text-slate-300 rounded overflow-auto">{submissionResult.error}</pre>
              </details>
            )}
          </div>
        </div>
      )}

      {/* Main Form */}
      {!submissionResult?.success && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          {/* API Status Tag */}
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px]">
            <span className="text-slate-400">Submission Target:</span>
            <span className="font-mono text-goa-tealLight font-semibold">
              /api/rsvp (SMTP Email)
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
                }`} />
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
                }`} />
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
                }`} />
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
                className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all ${attendanceValue === 'yes'
                    ? 'bg-gradient-to-br from-goa-orange/20 to-amber-500/20 border-goa-orange text-white shadow-glow-orange'
                    : 'bg-goa-card/60 border-white/10 text-slate-400 hover:border-white/20'}`}>
                <input type="radio" value="yes" {...register('attendance')} className="sr-only" />
                <span className="text-lg mb-1">🌴🔥</span>
                <span className="text-xs font-bold text-center">HELL YEAH, I'M IN!</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Mar 18 - 22, 2026</span>
              </label>

              <label
                className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border cursor-pointer transition-all ${attendanceValue === 'no'
                    ? 'bg-rose-500/20 border-rose-500 text-white'
                    : 'bg-goa-card/60 border-white/10 text-slate-400 hover:border-white/20'}`}>
                <input type="radio" value="no" {...register('attendance')} className="sr-only" />
                <span className="text-lg mb-1">😢💔</span>
                <span className="text-xs font-bold text-center">Sadly Gotta Skip</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Missing the legend</span>
              </label>
            </div>
            {errors.attendance && <p className="text-xs text-rose-400 mt-1">{errors.attendance.message}</p>}
          </div>

          {/* Number of People (only show if attending) */}
          {attendanceValue === 'yes' && (
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
                Number of People <span className="text-goa-orange">*</span>
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  {...register('guestCount', { valueAsNumber: true })}
                  disabled={isSubmitting}
                  className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border text-sm text-white focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all appearance-none ${errors.guestCount ? 'border-rose-500/60' : 'border-white/10 hover:border-white/20'}`}>
                  <option value={1}>Just Me (1)</option>
                  <option value={2}>Me + 1 Guest (2)</option>
                  <option value={3}>Me + 2 Guests (3)</option>
                  <option value={4}>Me + 3 Guests (4)</option>
                  <option value={5}>Me + 4 Guests (5)</option>
                </select>
              </div>
              {errors.guestCount && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.guestCount.message}</span>
                </p>
              )}
            </div>
          )}

          {/* Payment Reference (only show if attending) */}
          {attendanceValue === 'yes' && (
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-slate-300 mb-1.5">
                Payment Reference (Optional)
              </label>
              <div className="relative">
                <Receipt className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. UPI Ref: 1234567890 / Bank TXN ID"
                  {...register('paymentRef')}
                  disabled={isSubmitting}
                  className={`w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all ${errors.paymentRef ? 'border-rose-500/60' : 'border-white/10 hover:border-white/20'}`} />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Enter UPI transaction ID / Bank reference if advance paid. Leave blank if paying later.
              </p>
              {errors.paymentRef && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.paymentRef.message}</span>
                </p>
              )}
            </div>
          )}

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
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-goa-card/70 border border-white/10 hover:border-white/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-goa-orange/50 transition-all resize-none" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 sm:py-4 px-6 rounded-2xl font-display font-black text-sm uppercase tracking-wider text-white bg-gradient-to-r from-goa-orange via-amber-500 to-goa-orange bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-glow-orange active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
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

          <p className="text-center text-[11px] text-slate-400">🔒 Submitted securely via HTTPS. SMTP emails sent from server. No client-side credentials.</p>
        </form>
      )}
    </div>
  );
};