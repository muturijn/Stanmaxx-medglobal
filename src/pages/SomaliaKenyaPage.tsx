import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  MapPin,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  SOMALIA_KENYA_FAQS,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface SomaliaKenyaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    service: 'Initial report review through Stanmaxx MedGlobal',
    cost: 'Free',
  },
  {
    service: 'Specialist consultation in Nairobi',
    cost: 'KES 3,000 - 8,000',
  },
  {
    service: 'Advanced scan e.g. CT / MRI',
    cost: 'KES 15,000 - 45,000, depends on body part and contrast',
  },
  {
    service: 'Hospital admission deposit',
    cost: 'Varies by hospital and treatment, confirmed before travel',
  },
  {
    service: 'Accommodation near hospital',
    cost: 'KES 3,500 - 8,000 per night',
  },
  {
    service: 'Airport pickup coordination',
    cost: 'Confirm availability and cost before travel, do not promise free',
  },
  {
    service: 'Somali interpreter',
    cost: 'Confirm availability and cost before travel',
  },
];

const COMMON_TREATMENTS = [
  'Specialist consultation',
  'General and orthopedic surgery',
  'Cancer care and oncology reviews',
  'Kidney dialysis',
  'Heart care and cardiology checks',
  'Maternity and gynaecology',
  'Children’s treatment (pediatrics)',
  'Eye treatment and ophthalmology',
  'Advanced scans and laboratory tests',
];

const WHY_NAIROBI = [
  {
    title: 'Direct flights Mogadishu to Nairobi',
    description:
      'Regular regional flights make Nairobi easier to reach for patients and elders compared with long journeys to Asia or Europe.',
  },
  {
    title: 'Specialist availability',
    description:
      'Families can enquire about planned consultations, scans, and procedures across private hospitals and specialist clinics in Nairobi that we coordinate with.',
  },
  {
    title: 'Large Somali community in Nairobi',
    description:
      'Many families have relatives or friends nearby and can find familiar food, welcoming accommodation, and steady community support.',
  },
  {
    title: 'Easier follow-up visits',
    description:
      'Returning to Nairobi for review visits or repeat tests is usually quicker and less costly than travelling back to India or Turkey.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Send medical reports on WhatsApp',
    description:
      'Message our Nairobi team from Mogadishu, Garowe, Hargeisa, or abroad to share reports safely.',
  },
  {
    step: '02',
    title: 'Free report review 24–48hrs',
    description:
      'Specialists at private hospitals and specialist clinics in Nairobi that we coordinate with review complete records and outline possible next steps.',
  },
  {
    step: '03',
    title: 'Hospital appointment and cost estimate before travel',
    description:
      'You receive confirmation of the doctor, proposed appointment date, and indicative cost or likely admission deposit before buying tickets.',
  },
  {
    step: '04',
    title: 'Kenya eTA approval and travel to Nairobi',
    description:
      'Apply for Kenya eTA first and wait for approval before booking non-refundable flights. We can also help coordinate airport pickup and stay options.',
  },
  {
    step: '05',
    title: 'Treatment, discharge summary and follow-up plan',
    description:
      'Before returning home, request written discharge summaries, medicine lists, and a clear follow-up schedule for your local doctor.',
  },
];

const TRAVEL_DOCUMENTS = [
  'Valid passport for patient and caregiver',
  'Kenya eTA approval before travel',
  'Invitation or appointment letter, if hospital provides one',
  'Medical referral letter, if available',
  'Previous reports and scan results',
  'List of current medicines',
];

export function SomaliaKenyaPage({ onNavigate }: SomaliaKenyaPageProps) {
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const progress = Math.round((checkedDocs.length / TRAVEL_DOCUMENTS.length) * 100);

  return (
    <div className="bg-[#EFF7F3]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#053D2E] via-[#065F46] to-[#0A7258] text-white border-b border-[#064E3B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-20 space-y-6">
          <AppLink
            page="treatment-in-kenya"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm text-[#A7F3D0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            Back to In Kenya
          </AppLink>

          <p className="text-sm text-[#A7F3D0] font-medium flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Mogadishu, Garowe &amp; Hargeisa to Nairobi</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Free Report Review in 24–48 hours</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            Treatment in Kenya for Patients from Somalia
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Warm, respectful coordination for families in Mogadishu, Garowe, Hargeisa, and the
            Somali diaspora arranging planned care at private hospitals and specialist clinics in
            Nairobi that we coordinate with.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Send Medical Reports for Free Review</span>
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
            {/* 1. Cost and Support Estimate Box at Top */}
            <div
              id="cost-estimate"
              className="bg-white border-2 border-[#047857] rounded-xl p-5 sm:p-8 space-y-6 shadow-sm shadow-[#064E3B]/5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                  Indicative Nairobi Guide
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Cost &amp; Support Estimate Box
                </h2>
              </div>

              {/* Required Highlighted Box Above Table */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Do not travel without appointment, cost estimate and Kenya eTA approval if
                condition is not emergency. Send reports first so hospital can confirm doctor, date
                and likely deposit. Emergency patients should seek nearest emergency care and
                inform hospital before transfer. This page gives indicative guidance only, not a
                hospital quote.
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

              <p className="text-xs sm:text-sm text-[#4B6E60] leading-relaxed">
                Tell us if you need a Somali interpreter. We will confirm availability and any cost
                before you travel.
              </p>
            </div>

            {/* Editorial Visuals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationKenya}
                  alt="Modern healthcare campus exterior in Nairobi, Kenya"
                  fallbackLabel="Nairobi Healthcare Campus"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Quiet furnished apartment suitable for patient and family caregiver stay"
                  fallbackLabel="Comfortable Family Stay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Treatments Commonly Sought */}
            <div id="treatments" className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Treatments patients commonly seek in Nairobi</span>
              </h2>
              <p className="text-base">
                Patients from Mogadishu, Garowe, Hargeisa, and relatives abroad often enquire about
                planned care across private hospitals and specialist clinics in Nairobi that we
                coordinate with:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base">
                {COMMON_TREATMENTS.map((item) => (
                  <li
                    key={item}
                    className="bg-white border border-[#C6E2D5] rounded-lg px-4 py-3 flex items-start gap-2.5 text-[#0B291E]"
                  >
                    <span className="text-[#047857] font-semibold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Why Families Choose Nairobi */}
            <div id="why-nairobi" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Why Somali families choose Nairobi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_NAIROBI.map((item) => (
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
                Process in 5 clear steps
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

            {/* 5. Travel Documents */}
            <div
              id="documents"
              className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-5 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                    Travel documents to prepare
                  </h2>
                  <p className="text-sm text-[#24473A] mt-1">
                    Do not book a non-refundable flight before eTA approval. Always check current
                    Kenya entry rules.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#047857] tabular-nums shrink-0">
                  {checkedDocs.length} of {TRAVEL_DOCUMENTS.length} ready
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TRAVEL_DOCUMENTS.map((doc) => {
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

            {/* 6. Accommodation & Caregiver + 7. Payment Guidance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                id="accommodation"
                className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
              >
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                  Accommodation &amp; caregiver support
                </h2>
                <p className="text-sm text-[#24473A] leading-relaxed">
                  We help families explore clean hotels or apartments near the hospital and in
                  areas where familiar food is easy to find. One caregiver can usually accompany
                  the patient. Plan separately for daily meals and local transport between your
                  accommodation and clinic appointments.
                </p>
              </div>
              <div
                id="payment-guidance"
                className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
              >
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                  Payment guidance
                </h2>
                <p className="text-sm text-[#24473A] leading-relaxed">
                  A hospital deposit may be required before admission or surgery. Always pay the
                  hospital directly and keep receipts. Confirm accepted payment methods and
                  insurance acceptance before travel. Family members abroad can also ask the
                  hospital directly about approved payment options.
                </p>
              </div>
            </div>

            {/* 8. How Stanmaxx MedGlobal Earns Transparency Box */}
            <div
              id="transparency"
              className="bg-[#F5FBF8] border border-[#047857]/40 rounded-xl p-6 sm:p-7 space-y-2.5"
            >
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                How Stanmaxx MedGlobal Earns
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Our support is free to patients for initial report review and appointment
                coordination. You pay the hospital directly for treatment. If you choose treatment
                with a hospital we coordinate with, the hospital may pay us a referral commission.
                This does not increase your hospital bill. Any optional service with a fee will be
                told to you in writing before you agree.
              </p>
            </div>

            {/* 9. FAQs - 5 Questions */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {SOMALIA_KENYA_FAQS.map((faq, idx) => (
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
                Send reports before planning travel
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Contact our Westlands, Nairobi team for a free initial review with private
                hospitals and specialist clinics in Nairobi that we coordinate with.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Review</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Report Review in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Support for Somalia families &amp; diaspora
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Message us before booking flights so the right doctor, date, and likely deposit can
                be confirmed first.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Review</span>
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
                    page="treatment-in-kenya"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>International Patients in Kenya</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="south-sudan-kenya"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>South Sudan Patients in Nairobi</span>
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
                    page="destinations-kenya"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Kenya Destination Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#4B6E60] leading-relaxed px-1">
              {CONTACT.companyName} coordinates enquiries and travel logistics only. We do not
              promise cure, hospital admission, or Kenya eTA approval.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request Nairobi Appointment Support
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Whether you are in Somalia or supporting a relative from abroad, prepare your summary
              below for our Westlands, Nairobi team.
            </p>
          </div>
          <EnquiryForm defaultDestination="Kenya" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
