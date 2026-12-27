import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  HeartPulse,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  HEART_SURGERY_INDIA_FAQS,
  IMAGES,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface HeartSurgeryIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    service: 'Initial report review through Stanmaxx MedGlobal',
    cost: 'Free',
  },
  {
    service: 'Formal video consultation with cardiologist/cardiac surgeon, if requested',
    cost: 'USD 50 - 150',
  },
  {
    service: 'Coronary angiogram in India',
    cost: 'USD 300 - 600',
  },
  {
    service: 'Angioplasty with 1 stent',
    cost: 'USD 3,500 - 5,500, extra stent costs more',
  },
  {
    service: 'CABG heart bypass surgery',
    cost: 'USD 6,500 - 10,500',
  },
  {
    service: 'Heart valve replacement',
    cost: 'USD 7,000 - 11,000, depends on valve type',
  },
  {
    service: 'Accommodation for caregiver 2-3 weeks',
    cost: 'USD 600 - 1,400',
  },
];

const CARDIAC_TREATMENTS = [
  {
    title: 'Coronary angiogram review',
    description:
      'Independent review of existing angiogram reports and CD images to help specialists see vessel narrowing clearly before recommending any procedure.',
  },
  {
    title: 'Angioplasty with stent',
    description:
      'A catheter-based procedure used to open narrowed coronary arteries with a stent when a cardiologist confirms it is medically suitable.',
  },
  {
    title: 'CABG heart bypass surgery',
    description:
      'Open-heart surgery that reroutes blood around severely blocked arteries, considered after specialist evaluation of multiple vessels and heart function.',
  },
  {
    title: 'Heart valve replacement or repair',
    description:
      'Surgery to repair or replace narrowed or leaking valves using options recommended by the cardiac surgeon based on age and health.',
  },
  {
    title: 'Congenital heart defect surgery for children',
    description:
      'Evaluation of structural heart conditions in babies and children by paediatric cardiology and surgical teams before planning any travel.',
  },
];

const WHY_TRAVEL = [
  {
    title: 'Clear cost comparison',
    description:
      'Cardiac hospitals in Delhi, Mumbai, Bangalore and Chennai that we coordinate with provide itemized preliminary estimates so families can plan realistically before flying.',
  },
  {
    title: 'Reduced waiting time',
    description:
      'When planned procedures face long queues locally, having confirmed appointment dates helps families organize leave, funds, and caregiver support smoothly.',
  },
  {
    title: 'Specialist cardiac surgery availability',
    description:
      'Multi-disciplinary heart teams—adult cardiologists, cardiac surgeons, anaesthetists, and paediatric specialists—review complex cases together under one roof.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Send ECG, echo, angiogram CD/report on WhatsApp',
    description:
      'Reach our Nairobi desk first so we can explain how to share heart reports safely with patient consent.',
  },
  {
    step: '02',
    title: 'Free cardiologist opinion 24–48hrs',
    description:
      'Specialists at cardiac hospitals in Delhi, Mumbai, Bangalore and Chennai that we coordinate with review complete records and outline possible options.',
  },
  {
    step: '03',
    title: 'Cost estimate and visa letter',
    description:
      'Receive an indicative hospital estimate and, once you choose to proceed, an official invitation letter for the Indian medical visa process.',
  },
  {
    step: '04',
    title: 'Travel with caregiver',
    description:
      'Obtain fit-to-fly clearance from your Kenyan doctor before flying. We assist with airport transfers and nearby caregiver accommodation.',
  },
  {
    step: '05',
    title: 'Surgery, ICU, ward recovery and fit-to-fly check',
    description:
      'Following hospital evaluation, procedure, ICU monitoring, and ward recovery, your surgeon performs a fit-to-fly check and provides discharge notes for follow-up in Kenya.',
  },
];

const DOCUMENTS_NEEDED = [
  'Recent ECG tracing and report',
  'Echocardiogram (Echo) report',
  'Coronary angiogram report (and CD/images if available)',
  'Recent blood tests (kidney, liver, blood count, sugar)',
  'Current list of medicines and doses',
  'Valid passports for patient and caregiver',
];

export function HeartSurgeryIndiaPage({ onNavigate }: HeartSurgeryIndiaPageProps) {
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
            <span>Kenya to India Cardiac Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Free Cardiologist Opinion in 24–48 hours</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            Heart Surgery in India: Cost and Process for Kenyan Patients
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Clear, caring planning guidance for Kenyan families exploring bypass, valve, or stent
            evaluations across cardiac hospitals in Delhi, Mumbai, Bangalore and Chennai that we
            coordinate with.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Send Heart Reports for Free Opinion</span>
            </a>
            <span className="text-xs sm:text-sm text-[#D1FAE5]">
              Direct Westlands, Nairobi desk · {CONTACT.phoneDisplay}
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
                  2026 Indicative Cardiac Budget
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Heart Surgery in India Cost Estimate Box
                </h2>
              </div>

              {/* Required Highlighted Box Above Table (with emergency warning) */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Most Kenyan families budget USD 8,000 - 13,000 total for bypass surgery in India
                including hospital package and caregiver accommodation. Flights, visa and long-term
                medicines are extra. Final plan, stent or bypass, is decided by cardiologist after
                angiogram review. This is an indicative estimate only, not a hospital quote. If you
                have chest pain or emergency symptoms, seek nearest emergency care immediately, do
                not wait for travel.
              </div>

              {/* Single semantic table rendered as stacked cards on mobile */}
              <div className="w-full">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="hidden md:table-header-group">
                    <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                      <th className="py-3 pr-4 font-semibold">Service</th>
                      <th className="py-3 pl-4 font-semibold">Indicative Cost</th>
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group divide-y divide-[#D7ECE2]">
                    {COST_ESTIMATES.map((row) => (
                      <tr key={row.service} className="block md:table-row py-3.5 md:py-0">
                        <td className="block md:table-cell md:py-3.5 md:pr-4 font-medium text-[#0B291E] align-top">
                          {row.service}
                        </td>
                        <td
                          className={`block md:table-cell md:py-3.5 md:pl-4 mt-1 md:mt-0 text-[#047857] tabular-nums align-top ${
                            row.cost === 'Free' ? 'font-bold' : 'font-semibold'
                          }`}
                        >
                          {row.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Emergency Warning Callout */}
            <div className="p-5 rounded-xl bg-white border border-amber-600/50 flex items-start gap-3.5 text-sm text-[#0B291E]">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Emergency warning:</strong> This guide covers planned travel only. For
                chest pain, breathlessness, dizziness, or fainting, visit the nearest emergency
                hospital immediately. Do not delay urgent care to travel.
              </p>
            </div>

            {/* Editorial Visuals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationIndia}
                  alt="Modern multi-specialty hospital courtyard in India"
                  fallbackLabel="Cardiac Hospitals in India"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.indiaCourtyard}
                  alt="Quiet landscaped stone walkway and courtyard garden in India"
                  fallbackLabel="Calm Family Environment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Treatments */}
            <div id="treatments" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <HeartPulse className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Cardiac treatments we help coordinate enquiries for</span>
              </h2>
              <p className="text-base">
                Every heart condition requires careful specialist evaluation before choosing a
                procedure. Families commonly enquire about:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CARDIAC_TREATMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 space-y-2"
                  >
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#24473A] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Why Patients Travel */}
            <div id="why-india" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Why Kenyan families explore heart surgery in India
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {WHY_TRAVEL.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 space-y-2"
                  >
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#24473A] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Process in 5 Steps */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Your heart care process in 5 steps
              </h2>
              <div className="space-y-3">
                {FIVE_STEPS.map((item) => (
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

            {/* 5. Hospital Stay and Recovery */}
            <div
              id="recovery"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                Hospital stay and recovery time
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                For bypass surgery, hospital stay is usually <strong>7 to 10 days</strong> (ICU and
                ward care). Plan <strong>2 to 3 weeks in India</strong> total for checks before
                flying home. Nearby stays allow your caregiver to remain close.
              </p>
            </div>

            {/* 6. Documents Needed */}
            <div
              id="documents"
              className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-5 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                    Documents needed
                  </h2>
                  <p className="text-sm text-[#24473A] mt-1">
                    Tick off the items ready before requesting a preliminary cardiac review.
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

            {/* 7. How Stanmaxx MedGlobal Earns Transparency Box */}
            <div
              id="transparency"
              className="bg-[#F5FBF8] border border-[#047857]/40 rounded-xl p-6 sm:p-7 space-y-2.5"
            >
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                How Stanmaxx MedGlobal Earns
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Our support is free to patients. You pay the hospital directly for treatment. If you
                choose treatment with a hospital we coordinate with, the hospital may pay us a
                referral commission. This does not increase your hospital bill.
              </p>
            </div>

            {/* 8. FAQs - 5 Questions */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {HEART_SURGERY_INDIA_FAQS.map((faq, idx) => (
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

            {/* 9. WhatsApp CTA */}
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-white">
                Request a free cardiologist report review
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Contact our Nairobi desk to share your heart reports with cardiac hospitals in
                Delhi, Mumbai, Bangalore and Chennai that we coordinate with.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Heart Reports for Free Opinion</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Cardiologist Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Speak to our Nairobi team
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Message us directly from Kenya for calm, practical guidance before planning heart
                surgery travel.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Heart Reports for Free Opinion</span>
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
                    page="cardiology"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Cardiology &amp; Heart Care Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#4B6E60] leading-relaxed px-1">
              {CONTACT.companyName} coordinates enquiries and travel logistics only. We do not
              diagnose conditions, promise outcomes, or replace emergency medical care.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request a Cardiac Consultation Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Share a short summary below to send directly to our Westlands, Nairobi team via
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm
            defaultDestination="India"
            defaultSpecialty="Cardiology and heart care"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}
