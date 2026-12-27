import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  FileCheck2,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  MEDICAL_VISA_INDIA_FAQS,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface MedicalVisaIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const VISA_OPTIONS = [
  {
    feature: 'Where to apply',
    online: 'Official portal: indianvisaonline.gov.in/evisa',
    paper: 'High Commission of India, Nairobi (Gigiri)',
  },
  {
    feature: 'Best for',
    online: 'Most planned trips—Kenya is eligible for e-Medical visa',
    paper: 'Cases requiring a longer stay or paper sticker visa',
  },
  {
    feature: 'When to apply',
    online: 'Between 120 days and at least 4 days before arrival',
    paper: 'Allow extra lead time before travel; confirm current processing on official notice',
  },
  {
    feature: 'Indicative fee',
    online: 'About USD 80 per person plus card charges (confirm on official portal)',
    paper: 'Confirm current fee directly with the High Commission before paying',
  },
  {
    feature: 'Attendants allowed',
    online: 'Up to 2 medical attendants linked to patient',
    paper: 'Up to 2 medical attendants (with proof of relationship)',
  },
  {
    feature: 'Extension rule',
    online: 'Cannot be assumed extendable; ask hospital/FRRO if treatment will be long',
    paper: 'Check dates printed on granted visa and ask hospital/FRRO if needed',
  },
];

const SIX_STEPS = [
  {
    step: '01',
    title: 'Send reports to Stanmaxx',
    description:
      'Message our Nairobi team on WhatsApp to learn how to share medical records safely with patient consent.',
  },
  {
    step: '02',
    title: 'Free medical opinion',
    description:
      'Specialists review complete records and provide initial feedback on possible care options.',
  },
  {
    step: '03',
    title: 'Hospital estimate and invitation letter',
    description:
      'Once the hospital accepts the case and gives an estimate, it issues the invitation/admission letter on hospital letterhead.',
  },
  {
    step: '04',
    title: 'Apply visa online',
    description:
      'Use the official portal indianvisaonline.gov.in/evisa and pay the visa fee directly to the Government of India. Avoid unofficial agents.',
  },
  {
    step: '05',
    title: 'Receive approval by email',
    description:
      'Check the granted ETA dates, name spelling, and passport number carefully before booking travel.',
  },
  {
    step: '06',
    title: 'Travel with documents',
    description:
      'Carry printed ETA, hospital letter, passport, original yellow fever certificate, and medical reports.',
  },
];

const PATIENT_DOCUMENTS = [
  'Passport valid at least 6 months, with blank pages',
  'Hospital invitation/admission letter on letterhead (patient name, passport number, treatment, tentative date)',
  'Digital photo with white background (for online e-Medical visa)',
  'Clear passport bio page scan (for online e-Medical visa)',
  'Original yellow fever vaccination certificate (vaccinated at least 10 days before travel)',
];

const PAPER_EXTRA_DOCS = [
  'Printed and signed visa application form',
  '2 photos (51x51mm)',
  'Medical reports and Kenyan referral letter',
  'Proof of funds',
  'Proof of relationship with attendant',
  'Undertaking letter',
];

const DELAY_REASONS = [
  {
    title: 'No hospital letter',
    description:
      'Missing invitation letter on letterhead with name, passport number, treatment, and date.',
  },
  {
    title: 'Passport less than 6 months',
    description:
      'Expiring within 6 months of arrival or lacking blank pages.',
  },
  {
    title: 'Wrong photo',
    description:
      'Blurry image or colored background instead of a clear white background.',
  },
  {
    title: 'Name or passport number mismatch',
    description:
      'Details that do not match the passport bio page and letter.',
  },
  {
    title: 'Applying too late',
    description:
      'Applying fewer than 4 days before arrival or booking flights early.',
  },
];

export function MedicalVisaIndiaPage({ onNavigate }: MedicalVisaIndiaPageProps) {
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const progress = Math.round((checkedDocs.length / PATIENT_DOCUMENTS.length) * 100);

  return (
    <div className="bg-[#EFF7F3]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#053D2E] via-[#065F46] to-[#0A7258] text-white border-b border-[#064E3B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-20 space-y-6">
          <AppLink
            page="treatment-abroad"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm text-[#A7F3D0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            Back to Treatment Abroad
          </AppLink>

          <p className="text-sm text-[#A7F3D0] font-medium flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Kenya to India Visa Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Hospital Letter Coordinated Free</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            India Medical Visa for Kenyans: Step-by-Step Guide
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Simple, accurate guidance on applying for the India e-Medical visa online through the
            official portal or the paper medical visa at the High Commission of India in Nairobi.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Start With Free Report Review</span>
            </a>
            <span className="text-xs sm:text-sm text-[#D1FAE5]">
              Direct Westlands, Nairobi desk · {CONTACT.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Desktop Sidebar */}
      <section className="py-12 lg:py-20 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <article className="lg:col-span-8 min-w-0 space-y-12 text-[#24473A] leading-relaxed">
            {/* 1. Quick Answer Box at Top */}
            <div
              id="quick-answer"
              className="bg-white border-2 border-[#047857] rounded-xl p-5 sm:p-8 space-y-4 shadow-sm shadow-[#064E3B]/5"
            >
              <p className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                Quick Answer
              </p>
              <p className="text-sm sm:text-base text-[#064E3B] leading-relaxed font-medium">
                You cannot apply for India medical visa properly without hospital invitation letter.
                Send medical reports first for free review. After hospital accepts case and gives
                estimate, hospital issues visa letter, then you apply online. Stanmaxx MedGlobal
                coordinates report review and hospital letter free to patients. Visa fee is paid by
                patient directly on official portal.
              </p>
              <p className="text-xs sm:text-sm text-[#4B6E60]">
                Always check the official portal{' '}
                <strong className="text-[#0B291E]">indianvisaonline.gov.in/evisa</strong> before
                paying, because rules and fees can change.
              </p>
            </div>

            {/* 2. Two Options Table */}
            <div id="visa-options" className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Two options: e-Medical visa vs paper visa</span>
              </h2>
              <p className="text-sm sm:text-base text-[#24473A]">
                Kenya is eligible for the India e-Medical visa online. Use the official portal
                indianvisaonline.gov.in/evisa or, for a paper visa, apply through the High
                Commission of India Nairobi in Gigiri. Avoid unofficial visa agents.
              </p>
              <div className="bg-white border border-[#C6E2D5] rounded-xl p-4 sm:p-6">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="hidden md:table-header-group">
                    <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                      <th className="py-3 pr-4 font-semibold">Detail</th>
                      <th className="py-3 px-4 font-semibold">e-Medical Visa (Online)</th>
                      <th className="py-3 pl-4 font-semibold">Paper Visa (Gigiri, Nairobi)</th>
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group divide-y divide-[#D7ECE2]">
                    {VISA_OPTIONS.map((row) => (
                      <tr key={row.feature} className="block md:table-row py-3.5 md:py-0">
                        <td className="block md:table-cell md:py-3.5 md:pr-4 font-semibold text-[#064E3B] align-top">
                          {row.feature}
                        </td>
                        <td className="block md:table-cell md:py-3.5 md:px-4 mt-1 md:mt-0 text-[#24473A] align-top">
                          <span className="md:hidden text-xs font-semibold text-[#047857] uppercase tracking-wider mr-1.5">
                            Online:
                          </span>
                          {row.online}
                        </td>
                        <td className="block md:table-cell md:py-3.5 md:pl-4 mt-2 md:mt-0 text-[#24473A] align-top">
                          <span className="md:hidden text-xs font-semibold text-[#047857] uppercase tracking-wider mr-1.5">
                            Paper:
                          </span>
                          {row.paper}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs sm:text-sm text-[#4B6E60]">
                Check the exact validity dates printed on your granted visa or ETA—do not rely on
                blog posts, because rules have changed recently.
              </p>
            </div>

            {/* Editorial Visual */}
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.travelDocuments}
                alt="Organized medical travel passport folder and documents notebook on a desk"
                fallbackLabel="Medical Visa Documentation"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 3. Step-by-Step Process */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Step-by-step application process
              </h2>
              <div className="space-y-3">
                {SIX_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 flex items-start gap-4"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#064E3B] text-[#A7F3D0] font-semibold text-sm tabular-nums shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-lg font-medium text-[#064E3B]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#24473A] leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Documents for Patient (Interactive Checklist) */}
            <div
              id="patient-documents"
              className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-5 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                    Documents for the patient
                  </h2>
                  <p className="text-sm text-[#24473A] mt-1">
                    Tick off items you have ready before starting the application.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#047857] tabular-nums shrink-0">
                  {checkedDocs.length} of {PATIENT_DOCUMENTS.length} ready
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="space-y-2.5">
                {PATIENT_DOCUMENTS.map((doc) => {
                  const isChecked = checkedDocs.includes(doc);
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => toggleDoc(doc)}
                      aria-pressed={isChecked}
                      className={`w-full text-left p-3.5 rounded-lg border text-sm flex items-start gap-2.5 transition-colors ${
                        isChecked
                          ? 'bg-white border-[#047857] text-[#064E3B]'
                          : 'bg-white/75 border-[#C6E2D5] text-[#24473A] hover:bg-white'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#4B6E60] shrink-0 mt-0.5" />
                      )}
                      <span className={isChecked ? 'font-medium' : ''}>{doc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#B5D6C7] space-y-2">
                <h3 className="font-display text-lg font-medium text-[#064E3B]">
                  Extra items a paper visa in Gigiri may need
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[#24473A]">
                  {PAPER_EXTRA_DOCS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#047857] font-semibold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 5. Documents for Attendant */}
            <div
              id="attendant-documents"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                Documents for attendants (up to 2 attendants)
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Up to <strong>2 medical attendants</strong> can apply linked to the patient’s
                visa. Each needs a valid passport, white-background photo and bio page scan
                (online), the hospital letter naming them, and separate visa fee (about USD 80 plus
                card charges—confirm online). Paper visas require proof of relationship.
              </p>
            </div>

            {/* 6. Yellow Fever Certificate Warning */}
            <div
              id="yellow-fever"
              className="p-5 sm:p-6 rounded-xl bg-white border border-amber-600/50 flex items-start gap-3.5 text-sm sm:text-base text-[#0B291E]"
            >
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="font-display text-xl font-medium text-[#064E3B]">
                  Yellow fever certificate warning
                </h2>
                <p className="text-sm text-[#24473A] leading-relaxed">
                  An <strong>original yellow fever vaccination certificate</strong> is required
                  for travellers from Kenya—both the patient and each attendant. Vaccination must
                  be completed <strong>at least 10 days before travel</strong>, or travellers risk
                  boarding refusal or quarantine upon arrival.
                </p>
              </div>
            </div>

            {/* 7. Common Reasons for Delay / Rejection */}
            <div id="delays" className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Common reasons for delay or rejection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DELAY_REASONS.map((reason) => (
                  <div
                    key={reason.title}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 space-y-1.5"
                  >
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-[#24473A] leading-relaxed">{reason.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. How Stanmaxx Helps Free + Transparency Box */}
            <div
              id="how-stanmaxx-helps"
              className="bg-[#F5FBF8] border border-[#047857]/40 rounded-xl p-6 sm:p-7 space-y-3"
            >
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                How Stanmaxx MedGlobal helps free
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Our support is free to patients for report review and coordinating hospital
                invitation letter. Visa fee is paid directly to Government of India. We cannot
                guarantee visa approval.
              </p>
            </div>

            {/* 9. FAQs - 5 Questions */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {MEDICAL_VISA_INDIA_FAQS.map((faq, idx) => (
                  <details key={faq.question} open={idx === 0} className="group py-5">
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-lg sm:text-xl font-medium text-[#064E3B] group-hover:text-[#047857] transition-colors">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#047857] text-xl leading-none shrink-0 mt-0.5 group-open:rotate-45 transition-transform"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm sm:text-base text-[#24473A] leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* 10. WhatsApp CTA */}
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-white">
                Need the hospital invitation letter first?
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Start with a free report review through our Nairobi desk so the hospital can issue
                your invitation letter before you apply online.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Start With Free Report Review</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Report Review &amp; Letter Coordination
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Get guidance before applying
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Message us directly from Kenya so we can help coordinate your hospital invitation
                letter before you visit indianvisaonline.gov.in/evisa.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Start With Free Report Review</span>
              </a>
              <p className="text-xs text-[#A7F3D0]/85 text-center">
                No visa guarantees · Official portal only
              </p>
            </div>

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4 text-sm">
              <h3 className="font-display text-lg font-medium text-[#064E3B]">
                Helpful related pages
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <AppLink
                    page="treatment-abroad"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Treatment Abroad from Kenya</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="kidney-transplant-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Kidney Transplant in India Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="cancer-treatment-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Cancer Treatment in India Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="heart-surgery-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Heart Surgery in India Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#4B6E60] leading-relaxed px-1">
              {CONTACT.companyName} does not issue visas and cannot guarantee approval. All visa
              decisions belong solely to the Government of India.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request Hospital Invitation Letter Support
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Share a short summary below to start your free report review through our Westlands,
              Nairobi team.
            </p>
          </div>
          <EnquiryForm defaultDestination="India" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
