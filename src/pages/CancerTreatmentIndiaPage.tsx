import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  MessageCircle,
  ShieldPlus,
  Square,
} from 'lucide-react';
import {
  CANCER_TREATMENT_FAQS,
  CONTACT,
  IMAGES,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface CancerTreatmentIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    item: 'Initial report review through Stanmaxx MedGlobal',
    range: 'Free',
  },
  {
    item: 'Formal video consultation with specialist, if requested',
    range: 'USD 50 - 150',
  },
  {
    item: 'PET-CT scan',
    range: 'USD 300 - 600',
  },
  {
    item: 'Biopsy / histopathology review',
    range: 'USD 100 - 300',
  },
  {
    item: 'Chemotherapy',
    range: 'USD 400 - 1,500 per cycle, depends on drugs and cancer type',
  },
  {
    item: 'Radiotherapy (full course)',
    range: 'USD 2,500 - 5,500',
  },
  {
    item: 'Cancer surgery',
    range: 'USD 4,000 - 12,000+, depends on organ and stage',
  },
  {
    item: 'Immunotherapy / targeted therapy',
    range: 'Cost varies widely by drug, quote only after reports',
  },
  {
    item: 'Accommodation near hospital',
    range: 'USD 30 - 70 per day',
  },
];

const TREATMENT_TYPES = [
  {
    title: 'Chemotherapy',
    description:
      'Medicines given in planned cycles to shrink, slow, or control cancer cells. Exact protocols depend on pathology results, stage, and how the patient responds.',
  },
  {
    title: 'Radiotherapy',
    description:
      'Focused external or internal radiation delivered over scheduled daily sessions to treat localized tumours or manage symptoms while protecting nearby healthy tissue.',
  },
  {
    title: 'Cancer surgery',
    description:
      'Operations performed by organ-specific surgical oncologists to remove tumours, sample lymph nodes, or rebuild affected areas after imaging confirms suitability.',
  },
  {
    title: 'Immunotherapy',
    description:
      'Specialized medicines that help the immune system recognize certain cancer cells. Suitability depends strictly on molecular markers and specialist evaluation.',
  },
  {
    title: 'Targeted therapy',
    description:
      'Treatments directed at specific genetic or protein changes inside a tumour, recommended only when biomarker testing confirms an appropriate match.',
  },
  {
    title: 'PET-CT and biopsy review',
    description:
      'Updated staging scans and independent histopathology slide review help specialists confirm the exact diagnosis before finalizing any treatment plan.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Send reports on WhatsApp',
    description:
      'Message our Nairobi team to learn how to share recent biopsy reports, scans, and medical summaries securely with patient consent.',
  },
  {
    step: '02',
    title: 'Free medical opinion 24–48hrs',
    description:
      'Oncologists at partner hospitals in Delhi, Mumbai, Bangalore and Chennai review your complete records and outline possible next steps.',
  },
  {
    step: '03',
    title: 'Cost estimate and visa letter',
    description:
      'You receive an indicative hospital estimate and, once ready to proceed, an official invitation letter for your Indian medical visa application.',
  },
  {
    step: '04',
    title: 'Travel',
    description:
      'We help coordinate flights, airport transfers, and convenient family accommodation close to the hospital so arrival feels calm and organized.',
  },
  {
    step: '05',
    title: 'Treatment and follow-up plan back in Kenya',
    description:
      'After in-person assessment and agreed care, you leave with discharge notes and a written follow-up schedule to continue monitoring in Kenya.',
  },
];

const DOCUMENTS_NEEDED = [
  'Biopsy report',
  'Histopathology report (and block/slide availability if requested)',
  'CT or PET-CT scan images and written summary',
  'Recent blood tests',
  'Previous chemotherapy or treatment records',
  'Valid passport for patient and accompanying caregiver',
];

export function CancerTreatmentIndiaPage({ onNavigate }: CancerTreatmentIndiaPageProps) {
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const progress = Math.round((checkedDocs.length / DOCUMENTS_NEEDED.length) * 100);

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
            <span>Kenya to India Oncology Guide</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Free Second Opinion in 24–48 hours</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            Cancer Treatment in India for Kenyan Patients: Cost, Process &amp; Second Opinion
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Thoughtful, honest planning support for Kenyan families exploring oncology second
            opinions and care options across partner hospitals in Delhi, Mumbai, Bangalore and
            Chennai.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Send Medical Reports for Free Second Opinion</span>
            </a>
            <span className="text-xs sm:text-sm text-[#D1FAE5]">
              Free Second Opinion in 24–48 hours · {CONTACT.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* Main Guide Content + Sticky Desktop Sidebar */}
      <section className="py-12 lg:py-20 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <article className="lg:col-span-8 min-w-0 space-y-12 text-[#24473A] leading-relaxed">
            {/* 1. Cost Estimate Box at Top */}
            <div
              id="cost-estimate"
              className="bg-white border-2 border-[#047857] rounded-xl p-5 sm:p-8 space-y-6 shadow-sm shadow-[#064E3B]/5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                  Indicative Cost Guide
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Cancer Treatment Cost Estimates in India
                </h2>
              </div>

              {/* Required Highlighted Box Above Table */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Cancer cost cannot be fixed before reports review. Stage, type and previous
                treatment change the plan completely. Most families first budget for evaluation and
                first treatment cycle, then decide. This is an indicative estimate only, not a
                hospital quote.
              </div>

              {/* Single semantic table rendered as stacked cards on mobile (zero horizontal scroll) */}
              <div className="w-full">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="hidden md:table-header-group">
                    <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                      <th className="py-3 pr-4 font-semibold">Service / Expense</th>
                      <th className="py-3 pl-4 font-semibold">Indicative Cost Range</th>
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group divide-y divide-[#D7ECE2]">
                    {COST_ESTIMATES.map((row) => (
                      <tr
                        key={row.item}
                        className="block md:table-row py-3.5 md:py-0"
                      >
                        <td className="block md:table-cell md:py-3.5 md:pr-4 font-medium text-[#0B291E] align-top">
                          {row.item}
                        </td>
                        <td
                          className={`block md:table-cell md:py-3.5 md:pl-4 mt-1 md:mt-0 text-[#047857] tabular-nums align-top ${
                            row.range === 'Free' ? 'font-bold' : 'font-semibold'
                          }`}
                        >
                          {row.range}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Required Note Below Table */}
              <p className="p-4 rounded-lg bg-[#EFF7F3] border border-[#C6E2D5] text-xs sm:text-sm text-[#24473A] leading-relaxed">
                Flights, visa, food and long-term medicines are extra. Some chemotherapy drugs are
                continued in Kenya after return, ask for follow-up plan before travel.
              </p>
            </div>

            {/* Editorial Visual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationIndia}
                  alt="Modern multi-specialty medical campus courtyard in India"
                  fallbackLabel="Partner Hospitals in India"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.travelDocuments}
                  alt="Organized medical travel documents and notebook on a sunlit desk"
                  fallbackLabel="Organized Second Opinion Prep"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Types of Cancer Treatment Available */}
            <div id="treatments" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <ShieldPlus className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Types of cancer treatment available</span>
              </h2>
              <p className="text-base">
                Partner hospitals in Delhi, Mumbai, Bangalore and Chennai bring medical, surgical,
                and radiation oncology teams under one roof so families can ask questions about
                appropriate diagnostic and treatment options.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TREATMENT_TYPES.map((treatment) => (
                  <div
                    key={treatment.title}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 space-y-2"
                  >
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {treatment.title}
                    </h3>
                    <p className="text-sm text-[#24473A] leading-relaxed">
                      {treatment.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Why Kenyan Patients Seek Second Opinion in India */}
            <div id="second-opinion" className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Why Kenyan patients seek a second opinion in India
              </h2>
              <p className="text-base">
                A cancer diagnosis asks families to make difficult decisions quickly. Seeking a
                second opinion does not mean rejecting care in Kenya; it gives you extra clarity
                before committing to surgery, chemotherapy, or travel. Specialists at partner
                hospitals in Delhi, Mumbai, Bangalore and Chennai frequently review biopsy slides
                and scans from East Africa to confirm staging, compare possible protocols, and
                explain expected timelines in plain English.
              </p>
              <p className="text-base">
                Starting with a preliminary review helps families budget realistically, avoid
                rushed travel, and ask whether ongoing medicines or follow-up tests can later be
                continued closer to home in Kenya.
              </p>
            </div>

            {/* 4. Process in 5 Steps */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Your cancer care coordination process in 5 steps
              </h2>
              <div className="space-y-4">
                {FIVE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 sm:p-6 flex items-start gap-4"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#064E3B] text-[#A7F3D0] font-semibold text-sm tabular-nums shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-[#064E3B]">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Documents Needed (Interactive Checklist) */}
            <div
              id="documents"
              className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-5 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                    Documents needed for review
                  </h2>
                  <p className="text-sm text-[#24473A] mt-1">
                    Tick off the records you already have ready before contacting us.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#047857] tabular-nums shrink-0">
                  {checkedDocs.length} of {DOCUMENTS_NEEDED.length} ready
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DOCUMENTS_NEEDED.map((doc) => {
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
            </div>

            {/* 6. FAQs - 5 Questions (native details keeps every answer in prerendered HTML) */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {CANCER_TREATMENT_FAQS.map((faq, idx) => (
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

            {/* 7. Bottom WhatsApp CTA inside article */}
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-white">
                Ready for a calm, honest second opinion?
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Reach our Westlands, Nairobi team to begin a confidential review across partner
                hospitals in Delhi, Mumbai, Bangalore and Chennai.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Second Opinion</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Second Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Speak to our Nairobi team
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Message us directly from Kenya to ask what reports to prepare before sharing them
                with reviewing oncologists in India.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Second Opinion</span>
              </a>
              <p className="text-xs text-[#A7F3D0]/85 text-center">
                No obligation · Confidential handling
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
                    <span>Kidney Transplant in India Cost Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="oncology"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Oncology &amp; Cancer Care Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="destinations-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Medical Travel to India</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#4B6E60] leading-relaxed px-1">
              {CONTACT.companyName} coordinates enquiries and travel logistics only. We do not
              diagnose conditions, prescribe medicines, or promise treatment outcomes.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request an Oncology Second Opinion Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Share a short summary below to send directly to our Westlands, Nairobi team by
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm
            defaultDestination="India"
            defaultSpecialty="Oncology and cancer care"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}
