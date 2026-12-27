import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckSquare,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Square,
} from 'lucide-react';
import {
  CONTACT,
  CORE_VALUES,
  DESTINATIONS,
  DISCLAIMERS,
  HOW_IT_WORKS,
  IMAGES,
  KENYA_SUPPORT_STEPS,
  REGIONAL_MARKETS,
  SPECIALTIES,
  TRUST_SIGNALS,
  WHY_KENYA,
  buildWhatsAppUrl,
  type DestinationItem,
  type PageId,
  type SpecialtyItem,
} from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { EnquiryForm } from '../components/EnquiryForm';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { AppLink } from '../components/AppLink';

interface PageProps {
  onNavigate: (page: PageId) => void;
}

function PageHeader({
  kicker,
  title,
  description,
  onNavigate,
}: {
  kicker: string;
  title: string;
  description: string;
  onNavigate: (page: PageId) => void;
}) {
  return (
    <section className="bg-gradient-to-br from-[#053D2E] via-[#065F46] to-[#0A7258] text-white border-b border-[#064E3B]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-5">
        <AppLink
          page="home"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-sm text-[#A7F3D0] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </AppLink>
        <p className="text-sm text-[#A7F3D0] font-medium">{kicker}</p>
        <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] font-medium text-white tracking-tight max-w-4xl">
          {title}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#ECFDF5]/90 max-w-3xl">
          {description}
        </p>
        <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D1FAE5]">
          <span className="font-semibold text-white">Free Medical Opinion in 24–48 hours</span>
          <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
          <span>Confidential report handling</span>
          <span aria-hidden="true" className="text-[#6EE7B7]/60">·</span>
          <span>Direct Nairobi coordination desk</span>
        </div>
      </div>
    </section>
  );
}

const VALUE_IN_PRACTICE: Record<string, string> = {
  Compassion:
    'We listen carefully without rushing families, recognizing that medical travel often happens during emotional moments.',
  Integrity:
    'We remain transparent about our facilitation role, never guarantee clinical outcomes, and verify provider details responsibly.',
  Professionalism:
    'From structured appointment enquiries to organized travel checklists, every step is communicated clearly and respectfully.',
  Reliability:
    'Patients and accompanying caregivers have a consistent point of contact from the first enquiry through follow-up support.',
  'Patient-centred service':
    'Options are explored around the patient’s individual medical needs, preferred destination, language comfort, and family circumstances.',
};

const SPECIALTY_PHOTOS: Record<SpecialtyItem['id'], { src: string; alt: string; label: string }> = {
  oncology: {
    src: IMAGES.indiaCourtyard,
    alt: 'Tranquil modern stone courtyard and landscaped garden pavilion in India',
    label: 'International Destination Courtyard',
  },
  cardiology: {
    src: IMAGES.istanbulHorizon,
    alt: 'Calm morning view over the Bosphorus water and modern limestone terrace in Istanbul',
    label: 'Istanbul Waterfront Destination',
  },
  'renal-care': {
    src: IMAGES.destinationKenya,
    alt: 'Contemporary glass and limestone medical center exterior surrounded by greenery in Nairobi',
    label: 'Nairobi Regional Hub Exterior',
  },
  ivf: {
    src: IMAGES.hospitalitySuite,
    alt: 'Calm sunlit serviced apartment living room with sage linen sofa for visiting couples',
    label: 'Restful Travel & Stay Coordination',
  },
  'bone-marrow-transplant-india': {
    src: IMAGES.indiaCourtyard,
    alt: 'Calm modern hospital courtyard in India suited for extended transplant stays',
    label: 'Transplant Centres in India',
  },
};

export function AboutPage({ onNavigate }: PageProps) {
  const [selectedValueIndex, setSelectedValueIndex] = useState(0);
  const activeValue = CORE_VALUES[selectedValueIndex];

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="About Us · Westlands, Nairobi"
        title="Who We Are"
        description="STANMAXX MEDGLOBAL LTD is a private limited company incorporated in Nairobi, Kenya, to facilitate medical tourism, international patient coordination, medical travel management and patient referral services."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <h2 className="font-display text-3xl font-medium text-[#064E3B]">
              Simplifying cross-border healthcare logistics with human clarity.
            </h2>
            <p className="text-base leading-relaxed text-[#24473A]">
              We understand that seeking medical treatment in another country can be stressful for
              patients and their families. Our role is to simplify the process by helping patients
              connect with suitable healthcare facilities and specialists, while coordinating
              practical arrangements around their journey.
            </p>
            <p className="text-base leading-relaxed text-[#24473A]">
              We serve patients from Kenya seeking treatment abroad and international patients
              seeking healthcare in Kenya.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="border border-[#C6E2D5] bg-white rounded-xl p-6 space-y-2 shadow-xs">
                <h3 className="font-display text-xl font-medium text-[#064E3B]">Our Vision</h3>
                <p className="text-sm leading-relaxed text-[#24473A]">
                  To become a trusted medical tourism and international healthcare coordination
                  company connecting Africa to healthcare opportunities worldwide.
                </p>
              </div>
              <div className="border border-[#C6E2D5] bg-white rounded-xl p-6 space-y-2 shadow-xs">
                <h3 className="font-display text-xl font-medium text-[#064E3B]">Our Mission</h3>
                <p className="text-sm leading-relaxed text-[#24473A]">
                  To simplify access to specialized healthcare by connecting patients with suitable
                  medical facilities and providing professional, compassionate and reliable medical
                  travel coordination.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.westlandsOffice}
                alt="Sunlit coordination office lounge overlooking greenery in Westlands, Nairobi"
                fallbackLabel="Westlands, Nairobi Office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Calm serviced apartment suite for accompanying family members"
                  fallbackLabel="Family Accommodation Coordination"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.travelDocuments}
                  alt="Organized travel wallet and notebook on a sunlit wooden desk"
                  fallbackLabel="Structured Travel Coordination"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Core Values Explorer */}
      <section className="py-16 lg:py-24 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B]">
              Our Values
            </h2>
            <p className="text-base text-[#24473A]">
              Select a value below to see how it guides our daily coordination with families.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              {CORE_VALUES.map((val, idx) => {
                const active = idx === selectedValueIndex;
                return (
                  <button
                    key={val.title}
                    type="button"
                    onClick={() => setSelectedValueIndex(idx)}
                    aria-pressed={active}
                    className={`w-full text-left px-6 py-4 rounded-lg border transition-all flex items-center justify-between gap-4 ${
                      active
                        ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-sm'
                        : 'bg-white text-[#064E3B] border-[#C6E2D5] hover:border-[#047857]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          active ? 'text-[#A7F3D0]' : 'text-[#047857]'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      <span className="font-display text-xl font-medium">{val.title}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        active ? 'text-[#A7F3D0] translate-x-0.5' : 'text-[#4B6E60]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              key={activeValue.title}
              className="lg:col-span-6 animate-fade-slide bg-white border border-[#C6E2D5] rounded-xl p-8 sm:p-10 space-y-5 shadow-sm shadow-[#064E3B]/5"
            >
              <span className="text-xs font-medium text-[#047857] tabular-nums">
                Core Value 0{selectedValueIndex + 1} of 05
              </span>
              <h3 className="font-display text-3xl font-medium text-[#064E3B]">
                {activeValue.title}
              </h3>
              <p className="text-base sm:text-lg text-[#0B291E] leading-relaxed">
                {activeValue.description}
              </p>
              <div className="pt-4 border-t border-[#D7ECE2] space-y-1.5">
                <span className="block text-xs font-medium text-[#047857]">In practice</span>
                <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                  {VALUE_IN_PRACTICE[activeValue.title]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals Row */}
      <section className="py-14 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRUST_SIGNALS.slice(0, 3).map((signal, idx) => (
            <div key={signal.title} className="space-y-1.5">
              <span className="text-xs font-semibold text-[#047857] tabular-nums">0{idx + 1}</span>
              <h3 className="font-display text-xl font-medium text-[#064E3B]">{signal.title}</h3>
              <p className="text-sm text-[#4B6E60] leading-relaxed">{signal.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
              Speak with our coordination team
            </h2>
            <p className="text-sm sm:text-base text-[#D1FAE5]">
              Reach us in Westlands, Nairobi by WhatsApp, phone or email.
            </p>
          </div>
          <AppLink
            page="contact"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-colors whitespace-nowrap"
          >
            Start an Enquiry
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>
      </section>
    </div>
  );
}

export function TreatmentAbroadPage({ onNavigate }: PageProps) {
  const [chosenDest, setChosenDest] = useState<'India' | 'Türkiye' | 'Other / Not sure yet'>('India');
  const [chosenSpec, setChosenSpec] = useState(SPECIALTIES[0].id);

  const selectedSpecialtyObj = SPECIALTIES.find((s) => s.id === chosenSpec) || SPECIALTIES[0];

  const matcherMessage = `Hello Stanmaxx Medglobal, I am enquiring from Kenya about ${selectedSpecialtyObj.title} options in ${chosenDest}. I would like to request a free medical opinion in 24–48 hrs.`;

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="Medical Treatment Abroad · From Kenya"
        title="Seeking Medical Treatment Abroad from Kenya?"
        description="You do not have to navigate international healthcare alone. STANMAXX MEDGLOBAL LTD helps Kenyan patients explore specialist treatment options in India, Türkiye and other destinations. We coordinate hospital enquiries, specialist consultations, medical report submissions, preliminary treatment estimates and travel arrangements."
        onNavigate={onNavigate}
      />

      {/* Dual Destination Horizon Photo Strip */}
      <section className="py-10 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.indiaCourtyard}
                alt="Landscaped stone courtyard garden and glass pavilion in India"
                fallbackLabel="India Destination Architecture"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-[#4B6E60]">India · Architectural courtyard &amp; campus environment</p>
          </div>
          <div className="space-y-2.5">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.istanbulHorizon}
                alt="Golden morning view over calm Bosphorus water and limestone terraces in Istanbul, Türkiye"
                fallbackLabel="Istanbul Destination Horizon"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-[#4B6E60]">Türkiye · Istanbul waterfront destination horizon</p>
          </div>
        </div>
      </section>

      {/* Interactive Destination & Specialty Matcher */}
      <section className="py-14 lg:py-20 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-sm shadow-[#064E3B]/5">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Plan your enquiry
                </h2>
                <p className="text-sm text-[#24473A]">
                  Choose a preferred destination and specialty to prepare a tailored WhatsApp
                  message and request a free medical opinion in 24–48 hrs.
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#047857]">
                  1. Preferred destination
                </span>
                <div className="flex flex-wrap gap-2">
                  {(['India', 'Türkiye', 'Other / Not sure yet'] as const).map((dest) => (
                    <button
                      key={dest}
                      type="button"
                      onClick={() => setChosenDest(dest)}
                      className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                        chosenDest === dest
                          ? 'bg-[#047857] text-white border-[#047857]'
                          : 'bg-[#EFF7F3] text-[#064E3B] border-[#C6E2D5] hover:border-[#047857]'
                      }`}
                    >
                      {dest}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#047857]">
                  2. Medical specialty
                </span>
                <div className="flex flex-wrap gap-2">
                  {SPECIALTIES.map((spec) => (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => setChosenSpec(spec.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                        chosenSpec === spec.id
                          ? 'bg-[#047857] text-white border-[#047857]'
                          : 'bg-[#EFF7F3] text-[#064E3B] border-[#C6E2D5] hover:border-[#047857]'
                      }`}
                    >
                      <SpecialtyIcon id={spec.id} className="w-4 h-4 shrink-0" />
                      <span>{spec.shortTitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#EFF7F3] border border-[#C6E2D5] rounded-lg p-6 sm:p-7 space-y-4">
              <p className="text-xs font-medium text-[#047857]">
                Free medical opinion in 24–48 hrs · {chosenDest}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#064E3B] flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#C6E2D5] text-[#047857] shrink-0">
                  <SpecialtyIcon id={selectedSpecialtyObj.id} className="w-5 h-5" />
                </span>
                <span>{selectedSpecialtyObj.shortTitle} · {chosenDest}</span>
              </h3>
              <p className="text-sm text-[#24473A] leading-relaxed">
                {selectedSpecialtyObj.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(matcherMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Free Medical Opinion in 24–48 hours</span>
                </a>
                <AppLink
                  page={selectedSpecialtyObj.id}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#064E3B] bg-white border border-[#C6E2D5] hover:border-[#047857] rounded-md transition-colors whitespace-nowrap"
                >
                  Open checklist
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B]">
              Medical specialties we can help coordinate
            </h2>
            <p className="text-base text-[#24473A] leading-relaxed">
              Other specialties may be explored according to the patient’s needs and the
              availability of suitable healthcare providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPECIALTIES.map((spec, idx) => {
              const isFullRow = SPECIALTIES.length % 2 === 1 && idx === SPECIALTIES.length - 1;
              return (
                <article
                  key={spec.id}
                  className={`bg-white border border-[#C6E2D5] rounded-xl p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#047857] ${
                    isFullRow ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <span className="text-xs font-medium text-[#047857] tabular-nums">
                      {spec.index}.
                    </span>
                    <h3 className="font-display text-2xl font-medium text-[#064E3B] flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                        <SpecialtyIcon id={spec.id} className="w-5 h-5" />
                      </span>
                      <span>{spec.title}</span>
                    </h3>
                    <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                      {spec.summary}
                    </p>
                  </div>
                  <AppLink
                    page={spec.id}
                    onNavigate={onNavigate}
                    className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] hover:text-[#064E3B] group"
                  >
                    View {spec.shortTitle} coordination details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </AppLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-medium text-[#064E3B]">
              How your enquiry progresses
            </h2>
            <p className="text-base text-[#24473A] leading-relaxed">
              Every step is transparent, with final clinical recommendations and charges issued
              directly by the receiving hospital.
            </p>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.medicalTravel}
                alt="Bright sunlit international airport concourse symbolizing organized cross-border travel"
                fallbackLabel="Coordinated International Travel"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <AppLink
                page="contact"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors"
              >
                Discuss Your Preferred Destination
              </AppLink>
            </div>
          </div>
          <div className="lg:col-span-7 divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.number} className="py-5 flex gap-5">
                <span className="text-sm font-medium text-[#047857] tabular-nums shrink-0 mt-0.5">
                  {step.number}
                </span>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-medium text-[#064E3B]">{step.title}</h3>
                  <p className="text-sm text-[#24473A] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function TreatmentInKenyaPage({ onNavigate }: PageProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>(REGIONAL_MARKETS[0]);

  const countryMessage = `Hello Stanmaxx Medglobal, I am enquiring from ${selectedCountry} about coordinating medical consultations in Kenya and would appreciate a free medical opinion in 24–48 hrs.`;

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="International Patient Services · Nairobi, Kenya"
        title="Seeking Medical Treatment in Kenya from Another Country?"
        description="Welcome to Kenya. Nairobi is a regional centre for healthcare services and specialist consultations. STANMAXX MEDGLOBAL LTD helps international patients coordinate access to suitable healthcare facilities in Nairobi and other parts of Kenya."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-medium text-[#064E3B]">
                Select your country for tailored support
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                We welcome enquiries from patients and families travelling from across East Africa,
                Central Africa and the Horn of Africa:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {[...REGIONAL_MARKETS, 'Other African Country'].map((country) => {
                  const active = selectedCountry === country;
                  return (
                    <button
                      key={country}
                      type="button"
                      onClick={() => setSelectedCountry(country)}
                      aria-pressed={active}
                      className={`text-left py-3 px-4 border rounded-lg text-sm font-medium transition-all ${
                        active
                          ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-xs'
                          : 'bg-white text-[#064E3B] border-[#C6E2D5] hover:border-[#047857]'
                      }`}
                    >
                      {country}
                    </button>
                  );
                })}
              </div>

              <div
                key={selectedCountry}
                className="animate-fade-slide bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4"
              >
                <p className="text-xs font-medium text-[#047857]">
                  Free medical opinion in 24–48 hrs · {selectedCountry} to Nairobi
                </p>
                <p className="text-sm text-[#24473A] leading-relaxed">
                  Travelling from <strong className="text-[#064E3B]">{selectedCountry}</strong>?
                  Our Westlands team can help coordinate hospital enquiries, appointment booking,
                  preliminary estimates, airport transfers, accommodation and interpretation where
                  available.
                </p>
                <a
                  href={buildWhatsAppUrl(countryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp from {selectedCountry}</span>
                </a>
                {selectedCountry === 'South Sudan' && (
                  <div className="pt-3 border-t border-[#D7ECE2]">
                    <AppLink
                      page="south-sudan-kenya"
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] hover:text-[#064E3B]"
                    >
                      <span>Read the full South Sudan to Nairobi patient guide</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </AppLink>
                  </div>
                )}
                {selectedCountry === 'Somalia' && (
                  <div className="pt-3 border-t border-[#D7ECE2]">
                    <AppLink
                      page="somalia-kenya"
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] hover:text-[#064E3B]"
                    >
                      <span>Read the full Somalia to Nairobi patient guide</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </AppLink>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#C6E2D5]">
              <h3 className="font-display text-2xl font-medium text-[#064E3B]">
                Why explore treatment in Kenya?
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#24473A]">
                {WHY_KENYA.map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5">
                    <span className="text-[#047857] font-semibold mt-0.5">—</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.kenyaCorridor}
                alt="Aerial morning view of tree-lined Westlands boulevards and modern skyline in Nairobi, Kenya"
                fallbackLabel="Westlands, Nairobi Regional Hub"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.destinationKenya}
                  alt="Modern stone and glass campus exterior surrounded by greenery in Nairobi"
                  fallbackLabel="Nairobi Campus Architecture"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.hospitalitySuite}
                  alt="Bright serviced apartment living room for visiting international families"
                  fallbackLabel="Accommodation Coordination"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B]">
              International patient support in Kenya
            </h2>
            <p className="text-base text-[#24473A]">
              Coming to Kenya for medical treatment? Let us help you organize your healthcare
              journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {KENYA_SUPPORT_STEPS.map((step, idx) => (
              <div
                key={step}
                className="border border-[#C6E2D5] rounded-xl p-6 bg-white space-y-2 transition-transform hover:-translate-y-0.5"
              >
                <span className="block text-xs font-semibold text-[#047857] tabular-nums">
                  0{idx + 1}.
                </span>
                <p className="text-sm sm:text-base text-[#0B291E] leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#EFF7F3]">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 space-y-6">
          <h2 className="font-display text-3xl font-medium text-[#064E3B] text-center">
            Request Kenya patient coordination
          </h2>
          <EnquiryForm defaultDestination="Kenya" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}

export function DestinationsPage({ onNavigate }: PageProps) {
  const [filter, setFilter] = useState<'all' | 'kenya' | 'india' | 'turkiye'>('all');
  const shown = filter === 'all' ? DESTINATIONS : DESTINATIONS.filter((d) => d.id === filter);

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="Highlighted Medical Travel Destinations"
        title="Kenya, India & Türkiye"
        description="We help patients explore suitable facilities and healthcare providers based on their individual medical requirements."
        onNavigate={onNavigate}
      />

      {/* Wide panoramic destination strip */}
      <section className="py-10 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
            <ResilientImage
              src={IMAGES.kenyaCorridor}
              alt="Morning aerial view of Westlands, Nairobi, Kenya"
              fallbackLabel="Nairobi, Kenya"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
            <ResilientImage
              src={IMAGES.indiaCourtyard}
              alt="Tranquil landscaped stone courtyard garden in India"
              fallbackLabel="India"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
            <ResilientImage
              src={IMAGES.istanbulHorizon}
              alt="Golden morning view over the Bosphorus in Istanbul, Türkiye"
              fallbackLabel="Istanbul, Türkiye"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
          <div
            role="tablist"
            aria-label="Filter destinations"
            className="inline-flex p-1 bg-[#DCEEE5] rounded-lg"
          >
            {(['all', 'kenya', 'india', 'turkiye'] as const).map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  filter === id
                    ? 'bg-[#047857] text-white shadow-xs'
                    : 'text-[#064E3B] hover:bg-white/60'
                }`}
              >
                {id === 'all' ? 'All Destinations' : id === 'turkiye' ? 'Türkiye' : id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {shown.map((dest, idx) => (
              <article
                key={dest.id}
                className="animate-fade-slide grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch bg-white border border-[#C6E2D5] rounded-xl overflow-hidden shadow-sm shadow-[#064E3B]/5"
              >
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  } min-h-[280px] bg-[#D7ECE2]`}
                >
                  <ResilientImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    fallbackLabel={dest.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-5">
                  <span className="text-xs font-medium text-[#047857]">{dest.subtitle}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B]">
                    {dest.name}
                  </h2>
                  <p className="text-base text-[#24473A] leading-relaxed">{dest.summary}</p>
                  <ul className="space-y-2 text-sm text-[#24473A]">
                    {dest.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#047857] font-semibold">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <AppLink
                      page={dest.targetPage}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors"
                    >
                      Learn more about {dest.name}
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                    <AppLink
                      page="contact"
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#047857] hover:underline"
                    >
                      Enquire now
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-sm leading-relaxed text-[#4B6E60] max-w-4xl">
            Hospital accreditation, clinical services, availability and partnership status must be
            verified for each facility before being represented on the website or confirmed to a
            patient.
          </p>
        </div>
      </section>
    </div>
  );
}

export function DestinationDetailPage({
  destination,
  onNavigate,
}: {
  destination: DestinationItem;
  onNavigate: (page: PageId) => void;
}) {
  const defaultDestOption = destination.name;
  const whatsappMessage = `Hello Stanmaxx Medglobal, I would like to enquire about medical travel coordination for ${destination.name} and request a free medical opinion in 24–48 hrs.`;

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker={`Destination · ${destination.subtitle}`}
        title={`Medical Travel Coordination in ${destination.name}`}
        description={destination.overview}
        onNavigate={onNavigate}
      />

      <section className="py-12 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
            <ResilientImage
              src={destination.horizonImage}
              alt={destination.horizonAlt}
              fallbackLabel={destination.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
            <ResilientImage
              src={destination.image}
              alt={destination.imageAlt}
              fallbackLabel={`${destination.name} Campus`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#C6E2D5] rounded-xl p-7 space-y-4">
              <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                Coordination highlights in {destination.name}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#24473A]">
                {destination.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#047857] font-semibold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors mt-2"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire about {destination.name} on WhatsApp
              </a>
            </div>

            <div className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-7 space-y-3">
              <h3 className="font-display text-xl font-medium text-[#064E3B]">
                Travel &amp; planning notes
              </h3>
              <ul className="space-y-2.5 text-sm text-[#24473A]">
                {destination.travelNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="text-[#047857] font-semibold">—</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-[#B5D6C7] text-xs text-[#4B6E60] leading-relaxed">
                Hospital accreditation, clinical services, availability and partnership status are
                verified individually for every enquiry.
              </p>
            </div>

            {destination.id === 'kenya' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  Regional Patient Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  Treatment in Kenya for South Sudan Patients
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Review indicative Nairobi costs, 5 steps before travel, Kenya eTA documents, JKIA
                  pickup guidance, and FAQs.
                </p>
                <AppLink
                  page="south-sudan-kenya"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the South Sudan guide
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </AppLink>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="somalia-kenya"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    Treatment in Kenya for Somalia Patients
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
              </div>
            )}

            {destination.id === 'india' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  2026 Kenya Patient Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  Kidney Transplant in India: Cost, Hospitals &amp; Process
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Review indicative 2026 cost ranges, living donor requirements, visa documents, and
                  our 5-step process prepared specifically for Kenyan families.
                </p>
                <AppLink
                  page="kidney-transplant-india"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Read the full cost &amp; process guide
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="cancer-treatment-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    Cancer Treatment in India: Cost &amp; Second Opinion
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="heart-surgery-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    Heart Surgery in India: Cost &amp; Process
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="medical-visa-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    India Medical Visa Guide for Kenyans
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="knee-replacement-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    Knee Replacement in India: Cost &amp; Recovery
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
                <div className="pt-3 border-t border-white/15">
                  <AppLink
                    page="bone-marrow-transplant-india"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                  >
                    Bone Marrow Transplant in India: Cost &amp; Process
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </AppLink>
                </div>
              </div>
            )}

            {destination.id === 'turkiye' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  2026 Kenya Couples Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  IVF in Turkey: Cost &amp; Process for Kenyan Couples
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Review indicative 2026 cost ranges, stay duration, legal rules on donor pathways,
                  process timeline, and private FAQs.
                </p>
                <AppLink
                  page="ivf-turkey"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the IVF in Turkey guide
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </AppLink>
              </div>
            )}

            <div className="space-y-3">
              <h3 className="font-display text-xl font-medium text-[#064E3B]">
                Explore other destinations
              </h3>
              <div className="flex flex-wrap gap-2">
                {DESTINATIONS.filter((d) => d.id !== destination.id).map((other) => (
                  <AppLink
                    key={other.id}
                    page={other.targetPage}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#064E3B] bg-white border border-[#C6E2D5] hover:border-[#047857] rounded-md transition-colors"
                  >
                    {other.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                ))}
                <AppLink
                  page="destinations"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#047857] hover:underline"
                >
                  All destinations
                </AppLink>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request coordination for {destination.name}
            </h2>
            <EnquiryForm defaultDestination={defaultDestOption} onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
            Specialties you can enquire about in {destination.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPECIALTIES.map((spec) => (
              <AppLink
                key={spec.id}
                page={spec.id}
                onNavigate={onNavigate}
                className="p-5 rounded-lg bg-[#EFF7F3] border border-[#C6E2D5] hover:border-[#047857] transition-colors flex items-center gap-3 text-[#064E3B] font-medium"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-[#C6E2D5] text-[#047857] shrink-0">
                  <SpecialtyIcon id={spec.id} className="w-4 h-4" />
                </span>
                <span>{spec.shortTitle}</span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const READINESS_DOCS = [
  'Doctor referral letter or medical summary',
  'Recent laboratory and test results',
  'Imaging reports (scan, X-ray, MRI or biopsy summary)',
  'Current medication list',
  'Previous hospital discharge summaries (if applicable)',
];

export function SpecialtyDetailPage({
  specialty,
  onNavigate,
}: {
  specialty: SpecialtyItem;
  onNavigate: (page: PageId) => void;
}) {
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const photo = SPECIALTY_PHOTOS[specialty.id];

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const readinessPercent = Math.round((checkedDocs.length / READINESS_DOCS.length) * 100);

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker={`Specialty Coordination · ${specialty.shortTitle}`}
        title={specialty.heroTitle}
        description={specialty.summary}
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={photo.src}
                alt={photo.alt}
                fallbackLabel={photo.label}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-xl font-medium text-[#064E3B] flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] shrink-0">
                  <SpecialtyIcon id={specialty.id} className="w-5 h-5" />
                </span>
                <span>How we coordinate {specialty.shortTitle.toLowerCase()} enquiries</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-[#24473A]">
                {specialty.details.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#047857] font-semibold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-[#D7ECE2] text-xs leading-relaxed text-[#4B6E60]">
                {specialty.note}
              </p>
            </div>

            {specialty.id === 'oncology' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  Kenya to India Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  Cancer Treatment in India: Cost &amp; Second Opinion
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Review indicative cost ranges, treatment options, required documents, 5-step
                  coordination, and FAQs for Kenyan families.
                </p>
                <AppLink
                  page="cancer-treatment-india"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the cancer treatment guide
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </AppLink>
              </div>
            )}

            {specialty.id === 'cardiology' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  2026 Cardiac Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  Heart Surgery in India: Cost &amp; Process
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Review indicative bypass, valve, and stent costs, hospital stay timing, required
                  heart reports, and emergency safety guidance for Kenyans.
                </p>
                <AppLink
                  page="heart-surgery-india"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the heart surgery guide
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </AppLink>
              </div>
            )}

            {specialty.id === 'renal-care' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  Featured 2026 Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  Kidney Transplant in India Cost for Kenyans
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Planning a transplant abroad? Read our detailed guide covering indicative costs,
                  5-step coordination, donor rules, required documents, and FAQs.
                </p>
                <AppLink
                  page="kidney-transplant-india"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the kidney transplant guide
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            )}

            {specialty.id === 'ivf' && (
              <div className="bg-[#053D2E] text-white rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                  2026 Couples Guide
                </p>
                <h3 className="font-display text-xl font-medium text-white">
                  IVF in Turkey: Cost &amp; Process for Kenyan Couples
                </h3>
                <p className="text-sm text-[#D1FAE5]/90 leading-relaxed">
                  Explore indicative cost ranges, cycle timeline, required documents, transparency
                  details, and Turkey’s legal rules before travelling.
                </p>
                <AppLink
                  page="ivf-turkey"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#6EE7B7] hover:text-white transition-colors pt-1"
                >
                  Open the IVF in Turkey guide
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </AppLink>
              </div>
            )}

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4">
              <h3 className="font-display text-xl font-medium text-[#064E3B]">
                Consultation &amp; report review fees
              </h3>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#C6E2D5] text-[#064E3B]">
                    <th className="py-2.5 pr-4 font-semibold">Service</th>
                    <th className="py-2.5 pl-4 font-semibold whitespace-nowrap text-right">
                      Cost
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D7ECE2]">
                  <tr>
                    <td className="py-3 pr-4 text-[#0B291E] align-top">
                      Initial report review through Stanmaxx MedGlobal
                    </td>
                    <td className="py-3 pl-4 font-bold text-[#047857] whitespace-nowrap text-right align-top">
                      Free
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#0B291E] align-top">
                      Formal video consultation with specialist, if requested
                    </td>
                    <td className="py-3 pl-4 font-semibold text-[#047857] tabular-nums whitespace-nowrap text-right align-top">
                      USD 50 - 150
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Interactive Document Readiness Checklist */}
            <div className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-medium text-[#064E3B]">
                  Document readiness checklist
                </h3>
                <span className="text-xs font-semibold text-[#047857] tabular-nums whitespace-nowrap">
                  {checkedDocs.length} of {READINESS_DOCS.length} ready
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${readinessPercent}%` }}
                />
              </div>
              <p className="text-xs text-[#24473A]">
                Check off what you already have handy before contacting us for a free medical
                opinion in 24–48 hrs. Do not send records until we explain our secure submission
                process.
              </p>
              <div className="space-y-2">
                {READINESS_DOCS.map((doc) => {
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
                          : 'bg-white/60 border-[#C6E2D5] text-[#24473A] hover:bg-white'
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
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
              Request {specialty.shortTitle} coordination
            </h2>
            <EnquiryForm defaultSpecialty={specialty.title} onNavigate={onNavigate} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function FaqsPage({ onNavigate }: PageProps) {
  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="Patient Information & Guidance"
        title="Frequently Asked Questions"
        description="Straightforward answers on medical tourism coordination, destinations, visas, medical record privacy, costs and patient safety."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <FaqAccordion showControls={true} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.travelDocuments}
                alt="Emerald leather travel wallet, cream linen notebook and eucalyptus branch on a sunlit oak desk"
                fallbackLabel="Organized Medical Travel Planning"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-4">
              <h2 className="font-display text-xl font-medium text-[#064E3B]">
                Still have a question?
              </h2>
              <p className="text-sm text-[#24473A] leading-relaxed">
                Reach our Westlands coordination desk directly for guidance on documents, visas,
                or a free medical opinion in 24–48 hrs.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Stanmaxx Medglobal, I have a question after reading your FAQs.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

const WHATSAPP_TOPICS = [
  'Free Medical Opinion (24–48 hrs)',
  'India Treatment Enquiry',
  'Türkiye Treatment Enquiry',
  'Inbound Patient to Kenya',
  'Medical Visa Guidance',
];

export function ContactPage({ onNavigate }: PageProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const copyContact = async (field: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="Westlands, Nairobi, Kenya"
        title="Let Us Help You Find the Right Healthcare Destination."
        description="Whether you are in Kenya seeking treatment abroad or travelling to Kenya for specialized healthcare, contact STANMAXX MEDGLOBAL LTD to discuss your enquiry."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.westlandsOffice}
                alt="Sunlit coordination lounge overlooking Nairobi green canopy in Westlands"
                fallbackLabel="Westlands, Nairobi Office"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white border border-[#C6E2D5] rounded-xl p-8 space-y-6 shadow-sm shadow-[#064E3B]/5">
              <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                Direct contact details
              </h2>
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#4B6E60]">Office Location</p>
                    <p className="font-medium text-[#064E3B] mt-0.5">{CONTACT.location}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#4B6E60]">Calls &amp; WhatsApp</p>
                      <a
                        href={`tel:${CONTACT.phoneTel}`}
                        className="font-medium text-[#047857] hover:underline tabular-nums mt-0.5 block"
                      >
                        {CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyContact('phone', CONTACT.phoneDisplay)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#064E3B] bg-[#EFF7F3] hover:bg-[#DCEEE5] border border-[#C6E2D5] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-[#047857]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedField === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#4B6E60]">Email</p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-medium text-[#047857] hover:underline mt-0.5 block"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyContact('email', CONTACT.email)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#064E3B] bg-[#EFF7F3] hover:bg-[#DCEEE5] border border-[#C6E2D5] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-[#047857]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedField === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#D7ECE2] space-y-3">
                <p className="text-xs font-medium text-[#047857]">
                  Start a quick WhatsApp message by topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {WHATSAPP_TOPICS.map((topic) => (
                    <a
                      key={topic}
                      href={buildWhatsAppUrl(
                        `Hello Stanmaxx Medglobal, I would like to enquire about: ${topic}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#064E3B] bg-[#EFF7F3] hover:bg-[#047857] hover:text-white border border-[#C6E2D5] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3 h-3" />
                      {topic}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#E2F1EA] border border-[#C6E2D5] rounded-xl p-7 space-y-2.5 text-sm text-[#24473A]">
              <h3 className="font-display text-lg font-medium text-[#064E3B]">
                Medical emergency notice
              </h3>
              <p className="leading-relaxed">
                STANMAXX MEDGLOBAL LTD is not an emergency medical provider. If you or someone else
                is experiencing a medical emergency, contact local emergency services or go to the
                nearest emergency department immediately.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm onNavigate={onNavigate} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function DisclaimersPage({ onNavigate }: PageProps) {
  return (
    <div className="bg-[#EFF7F3]">
      <PageHeader
        kicker="Important Information"
        title="Service, Privacy & Patient-Safety Disclaimers"
        description="Transparency matters in healthcare coordination. Please review how our facilitation role, clinical responsibilities, verification standards and health data protections work."
        onNavigate={onNavigate}
      />

      <section className="py-16 lg:py-24 bg-[#EFF7F3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            {DISCLAIMERS.map((item, idx) => (
              <article
                key={item.title}
                className="bg-white border border-[#C6E2D5] rounded-xl p-8 space-y-3 shadow-xs"
              >
                <span className="text-xs font-semibold text-[#047857] tabular-nums">
                  0{idx + 1}.
                </span>
                <h2 className="font-display text-2xl font-medium text-[#064E3B]">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#24473A]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
              <ResilientImage
                src={IMAGES.travelDocuments}
                alt="Organized travel folder and notebook on an oak desk in morning light"
                fallbackLabel="Confidential Documentation Standards"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white border border-[#C6E2D5] rounded-xl p-6 space-y-3 text-sm text-[#24473A]">
              <h3 className="font-display text-xl font-medium text-[#064E3B]">
                Our commitment to clarity
              </h3>
              <p className="leading-relaxed">
                Free medical opinion requests coordinated in 24–48 hrs are preliminary reviews
                provided by independent receiving clinicians once complete reports are shared with
                consent. Final decisions and charges are always issued directly by the hospital.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
