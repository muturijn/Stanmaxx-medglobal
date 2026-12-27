import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckSquare,
  MessageCircle,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  IVF_TURKEY_FAQS,
  type PageId,
} from '../data/siteContent';
import { AppLink } from '../components/AppLink';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryForm } from '../components/EnquiryForm';

interface IvfTurkeyPageProps {
  onNavigate: (page: PageId) => void;
}

const WHATSAPP_DIRECT_URL = 'https://wa.me/254799638346';

const COST_ESTIMATES = [
  {
    item: 'Initial report review through Stanmaxx MedGlobal',
    range: 'Free',
  },
  {
    item: 'Formal video consultation with fertility specialist, if requested',
    range: 'USD 50 - 150',
  },
  {
    item: 'IVF cycle including ICSI',
    range: 'USD 3,500 - 5,500',
  },
  {
    item: 'Fertility medicines',
    range: 'USD 800 - 1,500, depends on dose and age',
  },
  {
    item: 'Embryo freezing and 1 year storage',
    range: 'USD 500 - 900',
  },
  {
    item: 'PGT genetic testing',
    range: 'USD 1,500 - 3,000, only if medically advised',
  },
  {
    item: 'Accommodation 15-20 days',
    range: 'USD 600 - 1,200',
  },
];

const WHO_MAY_HELP = [
  {
    title: 'Blocked or damaged tubes',
    description:
      'When fallopian tubes are blocked or affected by prior infection or surgery, IVF can be discussed as an option to bypass the tubes under specialist care.',
  },
  {
    title: 'Low sperm count or motility',
    description:
      'Where semen analysis shows reduced sperm count, movement, or shape, clinics may discuss IVF with ICSI after reviewing both partners’ health.',
  },
  {
    title: 'Unexplained infertility',
    description:
      'Some couples complete standard tests without a clear single cause. A calm specialist review can help weigh whether observation, simpler care, or IVF makes sense.',
  },
  {
    title: 'Previous failed IVF',
    description:
      'If an earlier cycle did not succeed, doctors carefully inspect past stimulation notes, embryo development, and uterine findings before suggesting next steps.',
  },
];

const PROCESS_TIMELINE = [
  {
    step: '01',
    title: 'Send previous reports',
    description:
      'Contact our Nairobi desk privately to share recent test summaries with your consent.',
  },
  {
    step: '02',
    title: 'Free fertility opinion 24–48hrs',
    description:
      'Specialists at fertility clinics in Istanbul and Ankara that we coordinate with review your records and outline possible next steps.',
  },
  {
    step: '03',
    title: 'Tests in Kenya if advised',
    description:
      'Complete any missing hormone checks, scans, or semen analysis locally before locking in flight dates.',
  },
  {
    step: '04',
    title: 'Travel to Turkey',
    description:
      'We help coordinate visa invitation letters, airport transfers, and quiet accommodation near the clinic.',
  },
  {
    step: '05',
    title: 'Stimulation 10–12 days',
    description:
      'Daily fertility medicines are monitored closely with periodic ultrasounds and blood tests to track follicle growth.',
  },
  {
    step: '06',
    title: 'Egg collection',
    description:
      'Eggs are collected in a short planned procedure while a fresh sperm sample is prepared for fertilization with ICSI.',
  },
  {
    step: '07',
    title: 'Embryo transfer',
    description:
      'Following lab monitoring, a selected embryo is gently transferred according to your doctor’s guidance. Remaining suitable embryos may be frozen if chosen.',
  },
  {
    step: '08',
    title: 'Pregnancy test after 12–14 days',
    description:
      'A blood pregnancy test is typically done 12 to 14 days after transfer—either before departure or back home in Kenya.',
  },
];

const DOCUMENTS_NEEDED = [
  'Valid passports for both partners',
  'Marriage certificate, if available',
  'Previous fertility test summaries or cycle records',
  'Recent semen analysis report',
  'Hormone test results (AMH, FSH, LH, TSH, or others advised)',
  'Pelvic ultrasound reports',
];

export function IvfTurkeyPage({ onNavigate }: IvfTurkeyPageProps) {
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
            <span>Kenya to Turkey Fertility Guide (2026)</span>
            <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
            <span>Private &amp; Respectful Support</span>
          </p>

          <h1 className="font-display text-[clamp(1.85rem,4vw,3.3rem)] leading-[1.12] font-medium text-white tracking-tight max-w-4xl">
            IVF Treatment in Turkey: Cost and Process for Kenyan Couples
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
            Discreet, realistic planning guidance for Kenyan couples considering fertility clinics
            in Istanbul and Ankara that we coordinate with.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 text-center"
            >
              <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Send Reports for Free Fertility Opinion</span>
            </a>
            <span className="text-xs sm:text-sm text-[#D1FAE5]">
              Free Fertility Opinion in 24–48 hours · {CONTACT.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* Main Editorial Content + Sticky Sidebar */}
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
                  IVF in Turkey Cost Estimate for Kenyan Couples
                </h2>
              </div>

              {/* Required Highlighted Box Above Table */}
              <div className="p-4 sm:p-5 rounded-lg bg-[#E2F1EA] border-l-4 border-[#047857] text-sm text-[#064E3B] leading-relaxed font-medium">
                Most Kenyan couples budget USD 5,000 - 8,000 total for one IVF cycle in Turkey
                including treatment, medicines and accommodation. Flights and visa are extra.
                Success depends mainly on age, egg quality, sperm quality and previous history. No
                clinic can guarantee pregnancy. This is an indicative estimate only, not a clinic
                quote.
              </div>

              {/* Single semantic table rendered as stacked rows on mobile */}
              <div className="w-full">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="hidden md:table-header-group">
                    <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                      <th className="py-3 pr-4 font-semibold">Service</th>
                      <th className="py-3 pl-4 font-semibold">Cost</th>
                    </tr>
                  </thead>
                  <tbody className="block md:table-row-group divide-y divide-[#D7ECE2]">
                    {COST_ESTIMATES.map((row) => (
                      <tr key={row.item} className="block md:table-row py-3.5 md:py-0">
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
            </div>

            {/* Editorial Visuals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.istanbulHorizon}
                  alt="Calm Bosphorus waterfront view in Istanbul, Turkey at daylight"
                  fallbackLabel="Istanbul, Turkey"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Quiet sunlit apartment living area prepared for restful recovery stays"
                  fallbackLabel="Comfortable Family Stay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. Who IVF May Help */}
            <div id="who-ivf-may-help" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B] flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <Baby className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>Who IVF may help</span>
              </h2>
              <p className="text-base">
                Every fertility journey is deeply personal. A full medical evaluation for both
                partners should always come first so a specialist can advise whether IVF—or a
                simpler step—is appropriate. Situations where doctors commonly discuss IVF include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHO_MAY_HELP.map((item) => (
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

            {/* 3. Process Timeline */}
            <div id="process" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                IVF process timeline
              </h2>
              <div className="space-y-3">
                {PROCESS_TIMELINE.map((item) => (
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

            {/* 4. How Long to Stay */}
            <div id="stay-duration" className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                How long to stay in Turkey
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Most Kenyan couples stay <strong>15 to 20 days</strong> for one IVF cycle. This
                allows time for baseline confirmation, stimulation monitoring, egg collection, and
                embryo transfer without rushing. Your treating doctor confirms exact travel dates
                based on your cycle and any baseline tests completed in Kenya.
              </p>
            </div>

            {/* 5. Documents Needed */}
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
                    Tick off what you have ready before requesting a confidential review.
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

            {/* 6. How Stanmaxx MedGlobal Earns Transparency Box */}
            <div
              id="transparency"
              className="bg-[#F5FBF8] border border-[#047857]/40 rounded-xl p-6 sm:p-7 space-y-2.5"
            >
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B]">
                How Stanmaxx MedGlobal Earns
              </h2>
              <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                Our support is free to patients. You pay the clinic directly for treatment. If you
                choose treatment with a clinic we coordinate with, the clinic may pay us a referral
                commission. This does not increase your clinic bill.
              </p>
            </div>

            {/* 7. FAQs - 5 Questions */}
            <div id="faqs" className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                Frequently asked questions
              </h2>
              <div className="divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
                {IVF_TURKEY_FAQS.map((faq, idx) => (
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

            {/* 8. WhatsApp CTA */}
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-white">
                Begin privately with our Nairobi desk
              </h2>
              <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed">
                Share your enquiry confidentially to request a preliminary review from fertility
                clinics in Istanbul and Ankara that we coordinate with.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Reports for Free Fertility Opinion</span>
              </a>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-6">
            <div className="bg-[#064E3B] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md shadow-[#064E3B]/15">
              <p className="text-xs font-medium text-[#A7F3D0]">
                Free Fertility Opinion in 24–48 hours
              </p>
              <h2 className="font-display text-2xl font-medium text-white">
                Private WhatsApp guidance
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Speak discreetly with our Westlands, Nairobi team before sharing fertility records.
              </p>
              <a
                href={WHATSAPP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>Send Reports for Free Fertility Opinion</span>
              </a>
              <p className="text-xs text-[#A7F3D0]/85 text-center">
                No obligation · Strictly confidential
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
                    page="ivf"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Fertility &amp; IVF Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    page="destinations-turkiye"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 text-[#047857] hover:text-[#064E3B] font-medium"
                  >
                    <span>Medical Travel to Türkiye</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </AppLink>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#4B6E60] leading-relaxed px-1">
              {CONTACT.companyName} coordinates enquiries and travel logistics only. We cannot
              guarantee pregnancy or clinical outcomes.
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom Enquiry Form */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request a Private Fertility Enquiry
            </h2>
            <p className="text-sm sm:text-base text-[#24473A]">
              Prepare a discreet summary below to send directly to our Westlands, Nairobi team via
              WhatsApp or email.
            </p>
          </div>
          <EnquiryForm
            defaultDestination="Türkiye"
            defaultSpecialty="Fertility and IVF"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}
