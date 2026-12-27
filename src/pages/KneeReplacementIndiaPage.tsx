import { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  KNEE_REPLACEMENT_INDIA_FAQS,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface KneeReplacementIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    service: 'Initial report review through Stanmaxx MedGlobal',
    cost: 'Free',
  },
  {
    service: 'Formal video consultation with orthopedic surgeon, if requested',
    cost: 'USD 50 - 150',
  },
  {
    service: 'One knee replacement',
    cost: 'USD 4,500 - 6,500',
  },
  {
    service: 'Both knees replacement, same admission if medically fit',
    cost: 'USD 7,500 - 11,000',
  },
  {
    service: 'Pre-surgery tests and medical fitness evaluation',
    cost: 'USD 200 - 500',
  },
  {
    service: 'Physiotherapy in India during stay',
    cost: 'Often included in package, confirm in estimate',
  },
  {
    service: 'Accommodation for caregiver 2-3 weeks',
    cost: 'USD 600 - 1,400',
  },
];

const WHO_MAY_NEED = [
  {
    title: 'Severe arthritis',
    description:
      'Advanced wear of the knee joint confirmed on a standing X-ray by an orthopedic specialist.',
  },
  {
    title: 'Pain walking or standing',
    description:
      'Ongoing knee pain that limits short walks, climbing stairs, or standing comfortably during daily tasks.',
  },
  {
    title: 'Stiffness',
    description:
      'Difficulty bending or straightening the knee fully, especially after resting or waking up.',
  },
  {
    title: 'Previous treatment not helping',
    description:
      'When medicines, physiotherapy, or injections advised by your doctor no longer give enough relief.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Send knee X-ray and reports on WhatsApp',
    description:
      'Message our Nairobi team so we can guide you on sharing standing knee X-rays and health notes safely.',
  },
  {
    step: '02',
    title: 'Free orthopedic opinion 24–48hrs',
    description:
      'Surgeons at orthopedic hospitals in Delhi, Mumbai, Bangalore and Chennai that we coordinate with review your records and outline options.',
  },
  {
    step: '03',
    title: 'Cost estimate and visa letter',
    description:
      'You receive an indicative hospital estimate and, when ready to proceed, an invitation letter for the Indian medical visa process.',
  },
  {
    step: '04',
    title: 'Travel with caregiver',
    description:
      'Many older patients travel with an adult child or relative for comfort. We help coordinate transfers and nearby accommodation.',
  },
  {
    step: '05',
    title: 'Surgery, physiotherapy, fit-to-fly check',
    description:
      'After surgery, supervised physiotherapy starts in hospital. Your surgeon confirms wound healing and fit-to-fly clearance before you return home.',
  },
];

const DOCUMENTS_NEEDED = [
  'Standing knee X-ray (both knees if possible)',
  'MRI report, if available',
  'Recent blood sugar / HbA1c test',
  'ECG or echocardiogram, if advised',
  'Current list of medicines',
  'Valid passports for patient and caregiver',
];

export function KneeReplacementIndiaPage({ onNavigate }: KneeReplacementIndiaPageProps) {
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
            <span>Kenya to India Orthopedic Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Free Orthopedic Opinion in 24–48 hours</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            Knee Replacement Surgery in India for Kenyan Patients
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Simple, clear planning support for older Kenyan patients and their adult children
            exploring orthopedic hospitals in Delhi, Mumbai, Bangalore and Chennai that we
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
              <span>Send Knee X-Ray for Free Opinion</span>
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
            {/* 1. Cost Estimate Box at Top */}
            <div
              id="cost-estimate"
              className="bg-white border-2 border-[#047857] rounded-xl p-5 sm:p-8 space-y-6 shadow-sm shadow-[#064E3B]/5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                  2026 Indicative Budget Guide
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Knee Replacement Cost Estimate Box
                </h2>
              </div>

              {/* Required Highlighted Box Above Table */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Most Kenyan families budget USD 6,000 - 8,500 total for one knee replacement in
                India including hospital package and caregiver accommodation, and USD 9,000 -
                13,000 for both knees if surgeon advises same-trip surgery. Flights, visa and
                physiotherapy after return to Kenya are extra. Final cost depends on implant,
                medical fitness and hospital. This is an indicative estimate only, not a hospital
                quote.
              </div>

              {/* Single semantic table stacked cleanly on mobile */}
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

            {/* Editorial Visuals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationIndia}
                  alt="Modern multi-specialty hospital courtyard in India"
                  fallbackLabel="Orthopedic Hospitals in India"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Comfortable quiet apartment living room suited for family caregiver stay"
                  fallbackLabel="Accessible Recovery Stay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Who May Need Knee Replacement */}
            <div id="who-may-need" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <Activity className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Who may need knee replacement</span>
              </h2>
              <p className="text-base">
                Before thinking about surgery, always get a proper orthopedic evaluation and a
                standing X-ray. A specialist may discuss knee replacement when:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHO_MAY_NEED.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-5 space-y-1.5"
                  >
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#24473A] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. One Knee vs Both Knees */}
            <div
              id="one-vs-both"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                One knee vs both knees in the same trip
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Many adult children ask whether both knees can be replaced during one trip to save
                travel costs. That decision is made strictly by the surgeon after reviewing medical
                fitness—including heart health, diabetes control, and recent blood tests. Doing
                both knees together puts more demand on the body, so for some older patients one
                knee at a time is safer. Your family will receive the surgeon&apos;s advice before
                booking flights, so you can plan the stay, budget, and caregiver support without
                rushing. If you also need cardiac clearance, you may find our{' '}
                <AppLink
                  page="heart-surgery-india"
                  onNavigate={onNavigate}
                  className="text-[#047857] underline underline-offset-2 font-medium hover:text-[#064E3B]"
                >
                  heart care in India guide
                </AppLink>{' '}
                helpful.
              </p>
            </div>

            {/* 4. Process in 5 Steps */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                The process in 5 simple steps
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
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Hospital stay and recovery
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Most patients stay <strong>4 to 6 days in hospital</strong> and plan about{' '}
                <strong>2 to 3 weeks in India</strong> in total. Early movement usually begins with
                a walker or crutches under physiotherapy guidance. Healing continues after returning
                home, and physiotherapy continues in Kenya. No hospital can promise pain-free
                movement or walking without support by a fixed date. When booking accommodation,
                choose a lift-accessible or ground-floor room close to the hospital. Ask the
                hospital team for a written exercise plan and follow-up instructions to share with
                your physiotherapist in Kenya once you return.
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
                    Tick off items you already have ready for review. Clear, well-lit photos of
                    printed X-rays help the orthopedic team review faster. For travel paperwork, see
                    our{' '}
                    <AppLink
                      page="medical-visa-india"
                      onNavigate={onNavigate}
                      className="text-[#047857] underline underline-offset-2 font-medium hover:text-[#064E3B]"
                    >
                      India medical visa guide
                    </AppLink>{' '}
                    and{' '}
                    <AppLink
                      page="treatment-abroad"
                      onNavigate={onNavigate}
                      className="text-[#047857] underline underline-offset-2 font-medium hover:text-[#064E3B]"
                    >
                      treatment abroad overview
                    </AppLink>
                    .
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
                {KNEE_REPLACEMENT_INDIA_FAQS.map((faq, idx) => (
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
                Send your knee X-ray for a free opinion
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Contact our Nairobi desk to request a free initial review from orthopedic hospitals
                in Delhi, Mumbai, Bangalore and Chennai that we coordinate with.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Knee X-Ray for Free Opinion</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Orthopedic Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Help for patients &amp; families
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Planning care for yourself or a parent? Message us directly for clear, calm
                guidance before booking flights.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Knee X-Ray for Free Opinion</span>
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
                    page="medical-visa-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>India Medical Visa Guide</span>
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
              diagnose conditions, guarantee implant brands, or promise recovery dates.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request a Knee Replacement Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Share a short summary below to send directly to our Westlands, Nairobi team via
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm defaultDestination="India" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
