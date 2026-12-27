import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Droplets,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  KIDNEY_TRANSPLANT_FAQS,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface KidneyTransplantIndiaPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    item: 'Initial report review through Stanmaxx MedGlobal',
    rangeUsd: 'Free',
    notes: 'Preliminary review coordinated once complete medical reports are shared.',
  },
  {
    item: 'Formal video consultation with specialist, if requested',
    rangeUsd: 'USD 50 - 150',
    notes: 'Optional scheduled video discussion directly with a specialist.',
  },
  {
    item: 'Pre-transplant evaluation (patient & donor)',
    rangeUsd: 'USD 1,500 – 2,500',
    notes: 'Blood group, tissue typing (HLA), crossmatch, cardiac clearance, imaging & labs.',
  },
  {
    item: 'Standard living-donor kidney transplant package',
    rangeUsd: 'USD 13,000 – 19,000',
    notes: 'Typical hospital stay, surgeon/nephrologist fees, operating theatre & standard medicines.',
  },
  {
    item: 'ABO-incompatible or higher-risk transplant',
    rangeUsd: 'USD 20,000 – 28,000+',
    notes: 'Additional desensitization, specialized testing, and closer post-operative monitoring.',
  },
  {
    item: 'Dialysis prior to surgery (if required)',
    rangeUsd: 'USD 60 – 120 / session',
    notes: 'Depends on clinical status, frequency required, and hospital city.',
  },
  {
    item: 'Local accommodation & daily living (4–6 weeks)',
    rangeUsd: 'USD 1,200 – 2,800',
    notes: 'Serviced apartment or guest house near the hospital for patient, donor & caregiver.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Share reports on WhatsApp for a free medical opinion (24–48 hrs)',
    description:
      'Contact our Westlands, Nairobi desk first so we can guide you on sharing recent kidney function tests, dialysis summaries, referral letters, and donor blood group securely. Receiving specialists review complete records to provide an initial opinion and indicative cost estimate.',
  },
  {
    step: '02',
    title: 'Compare suitable hospitals and finalize your estimate',
    description:
      'Once specialist feedback is received, we help your family review available hospital options, expected stay duration, and preliminary quotations covering both recipient and donor evaluations. You remain free to ask questions before making any travel commitment.',
  },
  {
    step: '03',
    title: 'Medical visa invitation & document verification',
    description:
      'When you decide to proceed, the receiving hospital issues a formal medical visa invitation letter naming the patient, donor, and accompanying caregiver. We help you organize relationship proofs, passports, and visa application paperwork for submission to immigration authorities.',
  },
  {
    step: '04',
    title: 'Travel to India, evaluation & legal clearance',
    description:
      'Upon arrival, airport transfers and nearby family accommodation are coordinated so you can settle comfortably. The hospital conducts independent compatibility tests, medical fitness assessments, and formal legal/ethics committee verification required under Indian law before scheduling surgery.',
  },
  {
    step: '05',
    title: 'Surgery, recovery & return follow-up in Kenya',
    description:
      'After the procedure, the patient and donor remain under close hospital and outpatient supervision until cleared to fly. Before departure, you receive discharge summaries, medication schedules, and guidance to transition regular monitoring back to your nephrologist in Kenya.',
  },
];

const DOCUMENT_GROUPS = [
  {
    title: 'Medical & clinical records',
    items: [
      'Latest referral letter from your Kenyan nephrologist or physician',
      'Recent creatinine, urea, electrolyte, and viral screening reports',
      'Dialysis summary sheet (frequency, vascular access, and last session notes)',
      'Recipient and donor blood group reports and any prior imaging summaries',
    ],
  },
  {
    title: 'Identity, relationship & visa documents',
    items: [
      'Valid passports for patient, donor, and accompanying attendant (6+ months validity)',
      'Clear proof of relationship (birth certificates, marriage certificate, or national IDs)',
      'Hospital-issued medical invitation letter for Indian medical visa application',
      'Attestation/affidavit forms and supporting family documentation requested by the Authorization Committee',
    ],
  },
];

export function KidneyTransplantIndiaPage({ onNavigate }: KidneyTransplantIndiaPageProps) {
  const allDocs = DOCUMENT_GROUPS.flatMap((g) => g.items);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const progress = Math.round((checkedDocs.length / allDocs.length) * 100);

  return (
    <div className="bg-[#EFF7F3]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#053D2E] via-[#065F46] to-[#0A7258] text-white border-b border-[#064E3B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-6">
          <AppLink
            page="home"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm text-[#A7F3D0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </AppLink>

          <p className="text-sm text-[#A7F3D0] font-medium flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Kenya to India Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Renal Care &amp; Transplant Enquiries</span>
          </p>

          <h1 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.1] font-medium text-white tracking-tight max-w-4xl">
            Kidney Transplant in India: Cost, Hospitals &amp; Process for Kenyan Patients
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            A clear, honest planning guide for Kenyan families comparing indicative costs, donor
            eligibility rules, required documents, and step-by-step coordination for a living-donor
            kidney transplant evaluation in India.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Get Free Medical Opinion in 24–48 hours</span>
            </a>
            <span className="text-xs sm:text-sm text-[#D1FAE5]">
              Free Medical Opinion in 24–48 hours · {CONTACT.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* Main Editorial Guide + Sidebar Cost & Trust Overview */}
      <section className="py-14 lg:py-20 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Long-form guide article */}
          <article className="lg:col-span-8 space-y-12 text-[#24473A] leading-relaxed">
            {/* Editorial Destination Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationIndia}
                  alt="Modern specialty hospital pavilion in India with calm landscaped courtyard"
                  fallbackLabel="India Destination Pavilion"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.indiaCourtyard}
                  alt="Quiet landscaped stone courtyard and garden walkway in India"
                  fallbackLabel="Serene Courtyard Environment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Introduction */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <Droplets className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Why Kenyan families consider India for kidney transplant evaluation</span>
              </h2>
              <p className="text-base">
                When a loved one is living with chronic kidney disease or regular dialysis in
                Kenya, deciding whether to pursue a transplant locally or abroad is one of the most
                important choices a family can make. Many Kenyans explore India because several
                large multi-specialty centres handle high volumes of living-donor kidney
                evaluations, provide English-speaking clinical teams, and offer structured
                preliminary cost estimates before families buy flight tickets.
              </p>
              <p className="text-base">
                Still, international medical travel requires careful preparation. A transplant is
                not simply a surgical booking; it involves medical compatibility checks for both
                patient and donor, strict legal and ethical approvals, visa paperwork, weeks of
                stay near the hospital, and long-term follow-up once you return home to Nairobi or
                upcountry Kenya. At {CONTACT.companyName}, our role in Westlands, Nairobi is to
                help families organize those practical steps transparently so nothing catches you
                off guard.
              </p>
            </div>

            {/* Cost Estimate Box */}
            <div
              id="cost-estimate"
              className="bg-white border-2 border-[#047857] rounded-xl p-6 sm:p-8 space-y-6 shadow-sm shadow-[#064E3B]/5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#047857] uppercase tracking-wider">
                  2026 Indicative Budget Guide
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Kidney Transplant in India Cost Estimate Box
                </h2>
                <p className="text-sm text-[#4B6E60]">
                  Figures below are preliminary indicative ranges in USD to help Kenyan families
                  budget realistically. Exact quotations depend on clinical findings and are issued
                  directly by the treating hospital after reviewing your reports.
                </p>
              </div>

              <div className="w-full">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="hidden md:table-header-group">
                    <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                      <th className="py-3 pr-4 font-semibold">Cost Component</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Indicative Range</th>
                      <th className="py-3 pl-4 font-semibold">What It Usually Covers</th>
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group divide-y divide-[#D7ECE2]">
                    {COST_ESTIMATES.map((row) => (
                      <tr key={row.item} className="block md:table-row py-3.5 md:py-0">
                        <td className="block md:table-cell md:py-3.5 md:pr-4 font-medium text-[#0B291E] align-top">
                          {row.item}
                        </td>
                        <td
                          className={`block md:table-cell md:py-3.5 md:px-4 mt-1 md:mt-0 text-[#047857] tabular-nums md:whitespace-nowrap align-top ${
                            row.rangeUsd === 'Free' ? 'font-bold' : 'font-semibold'
                          }`}
                        >
                          {row.rangeUsd}
                        </td>
                        <td className="block md:table-cell md:py-3.5 md:pl-4 mt-1 md:mt-0 text-[#4B6E60] align-top">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-lg bg-[#EFF7F3] border border-[#C6E2D5] text-xs sm:text-sm text-[#24473A] leading-relaxed">
                <strong>Helpful budgeting reminder:</strong> Remember to also account for return
                flights from Nairobi (patient, donor, and caregiver), Indian medical visa fees,
                local transport, post-discharge medicines, and any extra stay days advised by the
                doctor. Final hospital bills are settled directly with the receiving facility.
              </div>
            </div>

            {/* Selecting Hospitals Responsibly */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Choosing a suitable hospital in India
              </h2>
              <p className="text-base">
                Kenyan families often search for the “best hospitals in India” for kidney
                transplants, especially across cities such as Delhi NCR, Chennai, Bengaluru, Mumbai,
                and Hyderabad. Rather than relying on advertising claims, focus on practical
                criteria: confirm the facility holds active national transplant licensing for the
                specific procedure needed, ask whether the nephrology, urology, cardiac clearance,
                and infectious-disease teams work together on site, and request a written breakdown
                of what is included—and excluded—from the hospital estimate.
              </p>
              <p className="text-base">
                We verify licensing, service availability, and current appointment timelines for
                each enquiry individually. We do not publish unverified partnership claims or
                promise clinical outcomes.
              </p>
            </div>

            {/* 5-Step Process */}
            <div id="process" className="space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  The Kidney Transplant Process in 5 Steps
                </h2>
                <p className="text-sm text-[#4B6E60]">
                  From your first WhatsApp enquiry in Kenya to follow-up recovery after returning
                  home.
                </p>
              </div>
              <div className="space-y-4">
                {FIVE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-white border border-[#C6E2D5] rounded-xl p-6 flex items-start gap-5"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#064E3B] text-[#A7F3D0] font-semibold text-sm tabular-nums shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-medium text-[#064E3B]">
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

            {/* Donor Requirements */}
            <div id="donor-requirements" className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Donor Requirements Under Indian Law
              </h2>
              <p className="text-base">
                India enforces strict rules under the Transplantation of Human Organs and Tissues
                Act to protect both patients and donors. Foreign patients—including Kenyans—must
                arrange their own living, willing, and medically compatible donor. Hospitals cannot
                supply kidneys from unrelated strangers, and commercial organ trading is strictly
                illegal.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-2">
                  <h3 className="font-display text-lg font-medium text-[#064E3B]">
                    Eligible near relatives
                  </h3>
                  <p className="text-sm text-[#24473A] leading-relaxed">
                    Generally includes a spouse, mother, father, brother, sister, adult son, adult
                    daughter, or grandparent—provided valid documentary proof confirms the family
                    relationship and independent doctors clear the donor medically.
                  </p>
                </div>
                <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-2">
                  <h3 className="font-display text-lg font-medium text-[#064E3B]">
                    Non-near-relative donors
                  </h3>
                  <p className="text-sm text-[#24473A] leading-relaxed">
                    Where a donor is not an immediate relative, cases require rigorous review by a
                    hospital and government Authorization Committee demonstrating genuine affection
                    and zero financial exchange. Approval takes longer and is never guaranteed.
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#4B6E60]">
                Blood group compatibility, HLA tissue typing, crossmatch testing, and independent
                psychological and medical evaluations are always performed on site by the receiving
                hospital before surgery can be cleared.
              </p>
            </div>

            {/* Interactive Documents Needed Checklist */}
            <div id="documents" className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                    Documents Needed Before Travel
                  </h2>
                  <p className="text-sm text-[#24473A] mt-1">
                    Tick off items your family has ready. Do not send sensitive medical files until
                    we confirm our secure submission channel.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#047857] tabular-nums whitespace-nowrap">
                  {checkedDocs.length} of {allDocs.length} ready
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {DOCUMENT_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-3">
                    <h3 className="font-display text-lg font-medium text-[#064E3B]">
                      {group.title}
                    </h3>
                    <div className="space-y-2">
                      {group.items.map((doc) => {
                        const isChecked = checkedDocs.includes(doc);
                        return (
                          <button
                            key={doc}
                            type="button"
                            onClick={() => toggleDoc(doc)}
                            aria-pressed={isChecked}
                            className={`w-full text-left p-3 rounded-lg border text-sm flex items-start gap-2.5 transition-colors ${
                              isChecked
                                ? 'bg-white border-[#047857] text-[#064E3B]'
                                : 'bg-white/70 border-[#C6E2D5] text-[#24473A] hover:bg-white'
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
                ))}
              </div>
            </div>

            {/* Frequently Asked Questions (native details keeps every answer in prerendered HTML for Google) */}
            <div id="faqs" className="space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently Asked Questions for Kenyan Families
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {KIDNEY_TRANSPLANT_FAQS.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group py-5"
                  >
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-lg sm:text-xl font-medium text-[#064E3B] group-hover:text-[#047857] transition-colors">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#047857] text-xl leading-none shrink-0 mt-0.5 group-open:rotate-45 transition-transform"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm sm:text-base text-[#24473A] leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Important Safety Disclaimer */}
            <div className="p-6 rounded-xl bg-white border border-[#C6E2D5] text-xs sm:text-sm text-[#4B6E60] leading-relaxed">
              <strong>Important notice:</strong> {CONTACT.companyName} is a medical travel
              facilitation and patient coordination company in Nairobi, Kenya. We do not provide
              diagnosis, surgery, or clinical treatment, and we cannot guarantee transplant
              eligibility, committee approval, or medical outcomes. All clinical advice, donor
              approvals, and final charges are determined solely by licensed healthcare providers
              and relevant authorities.
            </div>
          </article>

          {/* Sticky Desktop Sidebar CTA */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Medical Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Speak to our Nairobi team on WhatsApp
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Send your enquiry directly from Kenya to learn what reports are needed for a
                preliminary kidney transplant review and cost estimate in India.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Free Medical Opinion (24–48 hours)</span>
              </a>
              <p className="text-xs text-[#A7F3D0]/85 text-center">
                No obligation · Confidential handling
              </p>
            </div>

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4 text-sm">
              <h3 className="font-display text-lg font-medium text-[#064E3B]">
                Related pages
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <AppLink
                    page="renal-care"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    Renal Care &amp; Dialysis Enquiries
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="destinations-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    Medical Travel to India
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="treatment-abroad"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    Treatment Abroad from Kenya
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="disclaimers"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    Patient Safety &amp; Privacy
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl font-medium text-[#064E3B]">
              Request a Kidney Transplant Consultation Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Prepare your summary below to send directly to our Westlands, Nairobi team via
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm
            defaultDestination="India"
            defaultSpecialty="Renal care and kidney services"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}
