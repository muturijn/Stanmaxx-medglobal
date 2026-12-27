import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Dna,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  BONE_MARROW_TRANSPLANT_INDIA_FAQS,
  CONTACT,
  IMAGES,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface BoneMarrowTransplantIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    service: 'Initial report review through Stanmaxx MedGlobal',
    cost: 'Free',
  },
  {
    service: 'Formal video consultation with haematologist, if requested',
    cost: 'USD 50 - 150',
  },
  {
    service: 'HLA typing',
    cost: 'USD 300 - 800 per person, depends on test type',
  },
  {
    service: 'Autologous bone marrow transplant',
    cost: 'USD 15,000 - 22,000',
  },
  {
    service: 'Allogeneic matched donor transplant',
    cost: 'USD 25,000 - 40,000',
  },
  {
    service: 'Haploidentical transplant',
    cost: 'USD 28,000 - 45,000',
  },
  {
    service: 'Accommodation 6-10 weeks',
    cost: 'USD 1,800 - 4,000',
  },
];

const TRANSPLANT_TYPES = [
  {
    title: 'Autologous transplant',
    description:
      'Uses the patient’s own stem cells, collected and stored before high-dose chemotherapy and returned afterward to help rebuild blood counts.',
  },
  {
    title: 'Allogeneic transplant',
    description:
      'Uses stem cells from a matched sibling, matched family member, or unrelated registry donor whose tissue type aligns closely.',
  },
  {
    title: 'Haploidentical transplant',
    description:
      'A half-matched family donor—often a parent, sibling, or adult child—may be considered if a full match is unavailable and the specialist advises it.',
  },
];

const CONDITIONS_CONSIDERED = [
  'Leukaemia',
  'Lymphoma',
  'Multiple myeloma',
  'Aplastic anaemia',
  'Thalassemia',
  'Other serious blood disorders',
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Send reports on WhatsApp',
    description:
      'Message our Nairobi desk for safe instructions on sharing bone marrow, biopsy, and blood test records.',
  },
  {
    step: '02',
    title: 'Free haematologist opinion 24-48hrs',
    description:
      'Specialists at transplant centres in Delhi, Mumbai, Bangalore and Chennai that we coordinate with review your records first.',
  },
  {
    step: '03',
    title: 'HLA typing and donor plan',
    description:
      'If a donor transplant is discussed, HLA typing for patient and eligible family members guides the next step.',
  },
  {
    step: '04',
    title: 'Cost estimate and medical visa letter',
    description:
      'Once reviewed, the centre shares an indicative estimate and invitation letter to support your visa application.',
  },
  {
    step: '05',
    title: 'Travel, chemotherapy conditioning, transplant, recovery and follow-up',
    description:
      'Caregivers stay close during inpatient isolation, early recovery checks, and fit-to-fly clearance.',
  },
];

const DOCUMENTS_NEEDED = [
  'Bone marrow aspiration report',
  'Biopsy and pathology report',
  'Recent full blood tests',
  'Previous chemotherapy records',
  'Imaging scans and summaries',
  'HLA typing report, if done',
  'Current medicine list',
  'Passports for patient and caregiver/donor',
];

export function BoneMarrowTransplantIndiaPage({
  onNavigate,
}: BoneMarrowTransplantIndiaPageProps) {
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
            <span>Kenya to India Haematology Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Free Medical Opinion in 24–48 hours</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            Bone Marrow Transplant in India: Cost and Process for Kenyan Patients
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Caring, clear planning guidance for Kenyan patients and families exploring transplant
            centres in Delhi, Mumbai, Bangalore and Chennai that we coordinate with.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Send Medical Reports for Free Opinion</span>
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
                  2026 Indicative Cost Guide
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Bone Marrow Transplant Cost Estimate
                </h2>
              </div>

              {/* Exact Required Highlighted Box Above Table */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Bone marrow transplant cost and stay vary widely by diagnosis, donor type and
                complications. Many families budget USD 18,000 - 25,000 total for autologous
                transplant and USD 30,000 - 48,000 for donor transplant including accommodation.
                Flights, visa, donor search fees and long-term medicines may be extra. Final plan
                is only after haematologist reviews reports and HLA results. This is an indicative
                estimate only, not a hospital quote.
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
                  src={IMAGES.indiaCourtyard}
                  alt="Calm modern hospital courtyard in India"
                  fallbackLabel="Transplant Centres in India"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Clean serviced apartment suited for extended caregiver stays"
                  fallbackLabel="Caregiver Accommodation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Types Explained Simply */}
            <div id="types" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <Dna className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Types of bone marrow transplant</span>
              </h2>
              <p className="text-base">
                The transplant team recommends the safest option based on your diagnosis, age, and
                previous treatment response.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {TRANSPLANT_TYPES.map((item) => (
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

            {/* 3. Conditions Where Transplant May Be Considered */}
            <div
              id="conditions"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Conditions where transplant may be considered
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                A specialist decides after reviewing full reports—not every patient needs a
                transplant. Common diagnoses reviewed include:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#0B291E]">
                {CONDITIONS_CONSIDERED.map((condition) => (
                  <li key={condition} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#047857] shrink-0" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-[#4B6E60] pt-1">
                For broader oncology care options, see our{' '}
                <AppLink
                  page="cancer-treatment-india"
                  onNavigate={onNavigate}
                  className="text-[#047857] underline underline-offset-2 font-medium hover:text-[#064E3B]"
                >
                  cancer treatment in India guide
                </AppLink>
                .
              </p>
            </div>

            {/* 4. Donor Matching */}
            <div
              id="donor-matching"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Donor matching and HLA typing
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Donor transplants start with HLA typing for the patient and siblings or close
                relatives to check tissue compatibility. Finding a matched donor takes time,
                especially if a registry search is required. Do not book flights or travel before
                the transplant centre reviews your reports and confirms the donor plan. In many
                cases, initial HLA testing can be arranged before departure so your family knows
                whether a sibling matches closely or if another donor option should be explored.
                Keep passports ready for both the patient and any proposed family donor so medical
                visa letters can be prepared smoothly.
              </p>
            </div>

            {/* 5. Process in 5 Steps */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Process in 5 steps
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

            {/* 6. Stay Duration */}
            <div
              id="stay-duration"
              className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Stay duration and caregiver planning
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Families should often plan <strong>6 to 10 weeks in India</strong>, depending on
                transplant type, donor needs, and recovery progress. A dedicated caregiver must stay
                throughout treatment. Clean, quiet accommodation close to the hospital helps manage
                frequent outpatient visits safely. Part of the stay is spent inside a protected
                hospital room while blood counts are low, followed by regular clinic checks once
                discharged. Many families choose a clean serviced apartment with a private kitchen
                and easy access to the hospital, plus a modest contingency buffer in case recovery
                takes extra days.
              </p>
            </div>

            {/* 7. Documents Needed */}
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
                    Tick what is ready. For visa paperwork, read our{' '}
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

            {/* 8. Risks and Follow-Up */}
            <div
              id="risks-followup"
              className="bg-[#FFF9F2] border border-[#E6C7A3] rounded-xl p-6 space-y-3"
            >
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#7C3F0E] flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Risks and follow-up after return</span>
              </h2>
              <p className="text-sm sm:text-base text-[#5C3A1E] leading-relaxed">
                Bone marrow transplant carries serious risks, including infection while immunity is
                low. Patients often need long-term medicines and regular monitoring back in Kenya.
                Always ask for a written discharge summary and follow-up plan to share with your
                local haematologist before flying home. Good hand hygiene, limiting crowded spaces
                early on, and following your doctor&apos;s instructions on medicines and urgent
                warning signs such as fever are essential parts of aftercare. Keep copies of all lab
                trends, infusion dates, and future blood test schedules together in one folder for
                your care team in Kenya.
              </p>
            </div>

            {/* 9. Transparency Box */}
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

            {/* 10. FAQs - 5 Questions */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {BONE_MARROW_TRANSPLANT_INDIA_FAQS.map((faq, idx) => (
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

            {/* 11. WhatsApp CTA */}
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-white">
                Send medical reports for a free opinion
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Reach our Nairobi team to request a free initial review from transplant centres in
                Delhi, Mumbai, Bangalore and Chennai that we coordinate with.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Opinion</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Medical Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Quiet, caring coordination
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Speak with our Westlands, Nairobi desk before booking travel or arranging donor
                tests abroad.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Medical Reports for Free Opinion</span>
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
              diagnose conditions, provide treatment, or promise transplant outcomes.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request a Bone Marrow Transplant Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Share a brief summary below to send directly to our Westlands, Nairobi team via
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm defaultDestination="India" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
