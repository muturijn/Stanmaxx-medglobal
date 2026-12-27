import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl, type PageId } from '../data/siteContent';
import { AppLink } from './AppLink';

interface EnquiryFormProps {
  defaultDestination?: string;
  defaultSpecialty?: string;
  onNavigate?: (page: PageId) => void;
}

interface FormState {
  fullName: string;
  country: string;
  phone: string;
  email: string;
  destination: string;
  specialty: string;
  description: string;
  consent: boolean;
}

const DESTINATION_OPTIONS = ['India', 'Kenya', 'Türkiye', 'Other / Not sure yet'];

const SPECIALTY_OPTIONS = [
  'Oncology and cancer care',
  'Cardiology and heart care',
  'Renal care and kidney services',
  'Fertility and IVF',
  'Second-opinion / medical report review',
  'Other specialist care',
];

export function EnquiryForm({
  defaultDestination = 'India',
  defaultSpecialty = 'Oncology and cancer care',
  onNavigate,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    country: '',
    phone: '',
    email: '',
    destination: defaultDestination,
    specialty: defaultSpecialty,
    description: '',
    consent: false,
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      destination: defaultDestination,
      specialty: defaultSpecialty,
    }));
  }, [defaultDestination, defaultSpecialty]);

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.country.trim()) next.country = 'Please enter your country of residence.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid telephone or WhatsApp number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Please provide a brief description of your enquiry (at least 10 characters).';
    }
    if (!form.consent) {
      next.consent = 'Please confirm your consent before continuing.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const formatSummary = (): string => {
    return [
      `Hello ${CONTACT.companyName},`,
      '',
      'New Patient Coordination Enquiry:',
      `Full name: ${form.fullName.trim()}`,
      `Country of residence: ${form.country.trim()}`,
      `Telephone / WhatsApp: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Preferred destination: ${form.destination}`,
      `Medical specialty / assistance: ${form.specialty}`,
      '',
      `Brief description: ${form.description.trim()}`,
      '',
      'Consent given to be contacted regarding this enquiry.',
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    const summaryText = formatSummary();
    const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Medical Travel Enquiry — ${form.fullName.trim()} (${form.destination})`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div className="bg-white border border-[#C6E2D5] rounded-lg p-8 sm:p-10 space-y-6 animate-fade-slide shadow-sm shadow-[#064E3B]/5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#047857] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#064E3B]">
              Your enquiry is ready to send
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#24473A] leading-relaxed">
              Thank you, {form.fullName.trim()}. To protect your privacy and ensure the fastest
              response, send your prepared summary directly to our Westlands coordination team via
              WhatsApp or email.
            </p>
          </div>
        </div>

        <div className="bg-[#EFF7F3] border border-[#C6E2D5] rounded-md p-5 text-sm text-[#24473A] whitespace-pre-wrap leading-relaxed">
          {summaryText}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(summaryText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#064E3B] bg-white border border-[#B5D6C7] hover:border-[#047857] hover:bg-[#F5FBF8] rounded-md transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#24473A] hover:text-[#064E3B] transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4 text-[#047857]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
        </div>

        <div className="pt-4 border-t border-[#D7ECE2]">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-sm font-medium text-[#047857] hover:underline"
          >
            Edit enquiry details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#C6E2D5] rounded-lg p-6 sm:p-10 space-y-6 shadow-sm shadow-[#064E3B]/5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="block text-sm font-medium text-[#0B291E]">
            Full name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={`w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border rounded-md text-[#0B291E] placeholder:text-[#6B8F81] focus:outline-none focus:ring-1 ${
              errors.fullName
                ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]'
                : 'border-[#B5D6C7] focus:border-[#047857] focus:ring-[#047857] focus:bg-white'
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-[#B91C1C]">{errors.fullName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="country" className="block text-sm font-medium text-[#0B291E]">
            Country of residence <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="country"
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="e.g. Kenya, South Sudan, Uganda"
            className={`w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border rounded-md text-[#0B291E] placeholder:text-[#6B8F81] focus:outline-none focus:ring-1 ${
              errors.country
                ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]'
                : 'border-[#B5D6C7] focus:border-[#047857] focus:ring-[#047857] focus:bg-white'
            }`}
          />
          {errors.country && (
            <p className="text-xs text-[#B91C1C]">{errors.country}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-sm font-medium text-[#0B291E]">
            Telephone / WhatsApp number <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+254 7XX XXX XXX"
            className={`w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border rounded-md text-[#0B291E] placeholder:text-[#6B8F81] tabular-nums focus:outline-none focus:ring-1 ${
              errors.phone
                ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]'
                : 'border-[#B5D6C7] focus:border-[#047857] focus:ring-[#047857] focus:bg-white'
            }`}
          />
          {errors.phone && <p className="text-xs text-[#B91C1C]">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-medium text-[#0B291E]">
            Email address <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className={`w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border rounded-md text-[#0B291E] placeholder:text-[#6B8F81] focus:outline-none focus:ring-1 ${
              errors.email
                ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]'
                : 'border-[#B5D6C7] focus:border-[#047857] focus:ring-[#047857] focus:bg-white'
            }`}
          />
          {errors.email && <p className="text-xs text-[#B91C1C]">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="destination" className="block text-sm font-medium text-[#0B291E]">
            Preferred destination
          </label>
          <select
            id="destination"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            className="w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border border-[#B5D6C7] rounded-md text-[#0B291E] focus:outline-none focus:border-[#047857] focus:ring-1 focus:ring-[#047857] focus:bg-white"
          >
            {DESTINATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="specialty" className="block text-sm font-medium text-[#0B291E]">
            Medical specialty or assistance required
          </label>
          <select
            id="specialty"
            value={form.specialty}
            onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            className="w-full px-4 py-2.5 text-sm bg-[#F9FCFA] border border-[#B5D6C7] rounded-md text-[#0B291E] focus:outline-none focus:border-[#047857] focus:ring-1 focus:ring-[#047857] focus:bg-white"
          >
            {SPECIALTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="description" className="block text-sm font-medium text-[#0B291E]">
          Brief description of the enquiry <span className="text-[#B91C1C]">*</span>
        </label>
        <textarea
          id="description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us how we can help coordinate your consultation or travel enquiry. Please do not include sensitive medical records here — we will explain the secure submission process once you contact us."
          className={`w-full px-4 py-3 text-sm bg-[#F9FCFA] border rounded-md text-[#0B291E] placeholder:text-[#6B8F81] focus:outline-none focus:ring-1 resize-y ${
            errors.description
              ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]'
              : 'border-[#B5D6C7] focus:border-[#047857] focus:ring-[#047857] focus:bg-white'
          }`}
        />
        {errors.description && (
          <p className="text-xs text-[#B91C1C]">{errors.description}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-1 h-4 w-4 rounded border-[#B5D6C7] text-[#047857] focus:ring-[#047857]"
          />
          <span className="text-sm leading-relaxed text-[#24473A]">
            I consent to be contacted by {CONTACT.companyName} regarding my enquiry and, where
            applicable and separately confirmed by me, to share relevant information with a
            healthcare provider. I have reviewed the{' '}
            {onNavigate ? (
              <AppLink
                page="disclaimers"
                onNavigate={onNavigate}
                className="text-[#047857] underline underline-offset-2 hover:text-[#064E3B]"
              >
                privacy and safety disclaimers
              </AppLink>
            ) : (
              'privacy and safety disclaimers'
            )}
            .
          </span>
        </label>
        {errors.consent && <p className="text-xs text-[#B91C1C] pl-7">{errors.consent}</p>}
      </div>

      <div className="pt-3 border-t border-[#D7ECE2] text-xs font-medium text-[#064E3B] flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span>Free medical opinion in 24–48 hrs</span>
        <span aria-hidden="true" className="text-[#94BFA9]">·</span>
        <span>Confidential handling</span>
        <span aria-hidden="true" className="text-[#94BFA9]">·</span>
        <span>No obligation to proceed</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-7 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors whitespace-nowrap shadow-xs"
        >
          Prepare Enquiry
        </button>
        <p className="text-xs text-[#4B6E60] max-w-sm">
          Not for medical emergencies. In an emergency, contact local emergency services or visit
          the nearest hospital immediately.
        </p>
      </div>
    </form>
  );
}
