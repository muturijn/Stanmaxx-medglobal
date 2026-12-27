import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT,
  DESTINATIONS,
  FAQS,
  HOW_IT_WORKS,
  IMAGES,
  KEY_SERVICES,
  REGIONAL_MARKETS,
  SPECIALTIES,
  TRUST_SIGNALS,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
  type PageId,
} from '../data/siteContent';
import { ResilientImage } from '../components/ResilientImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { EnquiryForm } from '../components/EnquiryForm';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { AppLink } from '../components/AppLink';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const SERVICE_EXTRAS: Record<string, string> = {
  '01': 'Includes hospital enquiry letters, specialist availability checks, preliminary cost estimate requests, and coordinated travel timelines.',
  '02': 'Welcoming regional patients arriving in Nairobi with pre-arranged appointment schedules, ground transfer links, and nearby accommodation options.',
  '03': 'We present suitable facility and specialist options based on the specialty needed, travel preferences, and verified service availability.',
  '04': 'Reports are shared strictly with your prior consent through an agreed secure process so independent clinicians can review your case.',
  '05': 'Practical checklist guidance for medical invitation letters, visa paperwork, and accompanying caregiver documentation before submission.',
  '06': 'Coordinated introductions for flight booking, hospital-adjacent stays, airport pickup, and language interpretation where available.',
};

const STEP_TIPS: Record<string, { prepare: string; outcome: string }> = {
  '01': {
    prepare: 'Share your country of residence, preferred destination, and the specialty you want to explore.',
    outcome: 'A dedicated coordinator replies with clear next steps and answers your initial questions.',
  },
  '02': {
    prepare: 'Referral letter, recent test results, imaging reports, discharge summaries, and current medication list.',
    outcome: 'We explain the secure submission channel and confirm consent before sharing anything.',
  },
  '03': {
    prepare: 'Confirm any preferences for location, language support, or accompanying family members.',
    outcome: 'Suitable hospitals and specialists are contacted to confirm consultation availability.',
  },
  '04': {
    prepare: 'Review the hospital’s preliminary plan, estimated stay, and any follow-up questions for the doctor.',
    outcome: 'Preliminary treatment recommendations and direct provider estimates to inform your decision.',
  },
  '05': {
    prepare: 'Valid passports, medical visa application forms, and proposed travel window.',
    outcome: 'Coordinated guidance on visa documentation, flights, accommodation, and airport transfers.',
  },
  '06': {
    prepare: 'Keep appointment confirmations and emergency contact details handy throughout travel.',
    outcome: 'Ongoing coordination during your visit and practical assistance arranging follow-up care.',
  },
};

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredFaqs = FAQS.slice(0, 6);
  const [activePathway, setActivePathway] = useState<'abroad' | 'kenya'>('abroad');
  const [expandedService, setExpandedService] = useState<string | null>('01');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedDestId, setSelectedDestId] = useState<'all' | 'kenya' | 'india' | 'turkiye'>('all');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const activeStep = HOW_IT_WORKS[activeStepIndex];
  const activeStepTip = STEP_TIPS[activeStep.number];
  const visibleDestinations =
    selectedDestId === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.id === selectedDestId);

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
      {/* 1. Lush Emerald Hero Section */}
      <section className="bg-gradient-to-br from-[#053D2E] via-[#065F46] to-[#0A7258] text-white border-b border-[#064E3B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm text-[#A7F3D0] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{CONTACT.companyName}</span>
                <span aria-hidden="true" className="text-[#6EE7B7]/60">
                  ·
                </span>
                <span>{CONTACT.location}</span>
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight text-white">
                Care That Travels With You.
              </h1>

              <p className="text-lg sm:text-xl text-[#D1FAE5] font-medium leading-snug max-w-xl">
                Connecting patients to trusted healthcare in Kenya, India, Türkiye and beyond.
              </p>

              <p className="text-base leading-relaxed text-[#ECFDF5]/90 max-w-xl">
                Whether you are a Kenyan seeking specialist medical treatment abroad or an
                international patient travelling to Kenya, we coordinate hospital enquiries,
                appointments, travel arrangements and follow-up support with clarity and care.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <AppLink
                  page="contact"
                  onNavigate={onNavigate}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#053D2E] bg-white hover:bg-[#ECFDF5] rounded-md transition-all duration-200 hover:-translate-y-0.5 shadow-md shadow-[#053D2E]/25 whitespace-nowrap"
                >
                  Start an Enquiry
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#A7F3D0]" />
                  <span>WhatsApp {CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#064E3B] ring-1 ring-white/15 shadow-xl shadow-[#053D2E]/30">
                <ResilientImage
                  src={IMAGES.heroCoordination}
                  alt="East African coordinator in a calm consultation with a couple in a sunlit Nairobi lounge"
                  fallbackLabel="Consultation in Nairobi"
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Full-width trust signals strip featuring free medical opinion in 24-48 hrs */}
          <div className="mt-12 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="space-y-1">
              <span className="block text-xs text-[#A7F3D0]">Preliminary Review</span>
              <span className="block font-semibold text-white">
                Free medical opinion in 24–48 hrs
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-xs text-[#A7F3D0]">Highlighted Destinations</span>
              <span className="block font-medium text-white">Kenya · India · Türkiye</span>
            </div>
            <div className="space-y-1">
              <span className="block text-xs text-[#A7F3D0]">Cost Transparency</span>
              <span className="block font-medium text-white">
                Upfront provider estimates
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-xs text-[#A7F3D0]">Calls &amp; WhatsApp</span>
              <a
                href={`tel:${CONTACT.phoneTel}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#ECFDF5] hover:text-[#A7F3D0] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Trust Signals Band */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {TRUST_SIGNALS.map((signal, idx) => (
              <div
                key={signal.title}
                className="flex items-start gap-3.5 py-2"
              >
                <span className="text-xs font-semibold text-[#047857] tabular-nums mt-1">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h2 className="font-sans text-sm sm:text-base font-semibold text-[#064E3B]">
                    {signal.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4B6E60] leading-relaxed">
                    {signal.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Care Pathway Switcher */}
      <section className="py-16 lg:py-24 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Your health journey matters. Choose your care pathway.
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                Switch between our two core pathways to see tailored destinations, support steps
                and how to begin.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Choose care pathway"
              className="inline-flex p-1 bg-[#CDE5DA] rounded-lg self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activePathway === 'abroad'}
                onClick={() => setActivePathway('abroad')}
                className={`px-4 py-2.5 text-sm font-medium rounded-md whitespace-nowrap transition-all ${
                  activePathway === 'abroad'
                    ? 'bg-[#047857] text-white shadow-xs'
                    : 'text-[#064E3B] hover:bg-white/60'
                }`}
              >
                Treatment Abroad
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activePathway === 'kenya'}
                onClick={() => setActivePathway('kenya')}
                className={`px-4 py-2.5 text-sm font-medium rounded-md whitespace-nowrap transition-all ${
                  activePathway === 'kenya'
                    ? 'bg-[#047857] text-white shadow-xs'
                    : 'text-[#064E3B] hover:bg-white/60'
                }`}
              >
                Treatment in Kenya
              </button>
            </div>
          </div>

          {activePathway === 'abroad' ? (
            <div
              key="abroad"
              className="animate-fade-slide bg-white border border-[#C6E2D5] rounded-xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm shadow-[#064E3B]/5"
            >
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-medium text-[#047857]">
                  From Kenya · India, Türkiye &amp; Beyond
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  Medical Treatment Abroad from Kenya
                </h3>
                <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                  For Kenyan patients exploring specialist consultations, second opinions and
                  treatment options in India, Türkiye and other destinations. We help organize
                  hospital enquiries, preliminary estimates, visa guidance and travel arrangements.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <AppLink
                    page="treatment-abroad"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors whitespace-nowrap"
                  >
                    Explore Treatment Abroad
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <AppLink
                    page="contact"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#064E3B] bg-[#EFF7F3] hover:bg-[#DCEEE5] rounded-md transition-colors whitespace-nowrap"
                  >
                    Prepare Enquiry
                  </AppLink>
                </div>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-sm">
                {SPECIALTIES.map((spec, idx) => {
                  const isFullRow = SPECIALTIES.length % 2 === 1 && idx === SPECIALTIES.length - 1;
                  return (
                    <AppLink
                      key={spec.id}
                      page={spec.id}
                      onNavigate={onNavigate}
                      className={`block text-left p-4 rounded-lg bg-[#EFF7F3] hover:bg-[#DCEEE5] border border-[#C6E2D5] transition-all hover:-translate-y-0.5 space-y-2 ${
                        isFullRow ? 'col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between text-[#047857]">
                        <SpecialtyIcon id={spec.id} className="w-5 h-5" />
                        <span className="text-xs tabular-nums">{spec.index}</span>
                      </div>
                      <span className="block font-medium text-[#064E3B]">{spec.shortTitle}</span>
                    </AppLink>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              key="kenya"
              className="animate-fade-slide bg-white border border-[#C6E2D5] rounded-xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm shadow-[#064E3B]/5"
            >
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-medium text-[#047857]">
                  Regional Access · East &amp; Horn of Africa to Nairobi
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#064E3B]">
                  International Patient Services in Kenya
                </h3>
                <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                  For patients and families travelling to Nairobi from neighbouring African
                  countries—from identifying suitable specialists and booking appointments to
                  airport transfers, accommodation, interpretation and follow-up support.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <AppLink
                    page="treatment-in-kenya"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors whitespace-nowrap"
                  >
                    Explore Treatment in Kenya
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Stanmaxx Medglobal, I am travelling to Kenya for medical care and would like coordination support.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#064E3B] bg-[#EFF7F3] hover:bg-[#DCEEE5] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#047857]" />
                    WhatsApp Kenya Desk
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-sm">
                {REGIONAL_MARKETS.map((country) => (
                  <div
                    key={country}
                    className="p-3.5 rounded-lg bg-[#EFF7F3] border border-[#C6E2D5] text-[#064E3B] font-medium"
                  >
                    {country}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Interactive Expandable Key Services */}
      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Our Key Services
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                Select any service card below to see what is included in our coordination process.
              </p>
            </div>
            <AppLink
              page="about"
              onNavigate={onNavigate}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-[#047857] hover:text-[#064E3B] whitespace-nowrap"
            >
              About Stanmaxx Medglobal
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_SERVICES.map((service) => {
              const isOpen = expandedService === service.index;
              return (
                <button
                  key={service.index}
                  type="button"
                  onClick={() =>
                    setExpandedService(isOpen ? null : service.index)
                  }
                  aria-expanded={isOpen}
                  className={`text-left border rounded-xl p-7 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 ${
                    service.featured ? 'lg:col-span-2' : ''
                  } ${
                    isOpen
                      ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-md shadow-[#064E3B]/15'
                      : 'bg-white text-[#0B291E] border-[#C6E2D5] hover:border-[#047857]'
                  }`}
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm font-medium tabular-nums ${
                          isOpen ? 'text-[#A7F3D0]' : 'text-[#047857]'
                        }`}
                      >
                        {service.index}.
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-180 text-[#A7F3D0]'
                            : 'text-[#4B6E60]'
                        }`}
                      />
                    </div>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-medium leading-snug ${
                        isOpen ? 'text-white' : 'text-[#064E3B]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isOpen ? 'text-[#ECFDF5]/90' : 'text-[#24473A]'
                      }`}
                    >
                      {service.description}
                    </p>
                    {isOpen && (
                      <p className="pt-3 mt-2 border-t border-white/20 text-xs sm:text-sm text-[#D1FAE5] leading-relaxed animate-fade-slide">
                        What this covers: {SERVICE_EXTRAS[service.index]}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Medical Specialties Spotlight */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Specialist areas we help coordinate
              </h2>
              <p className="text-base leading-relaxed text-[#24473A]">
                We coordinate enquiries with suitable hospitals and specialists across key medical
                disciplines. Click any specialty to view its document checklist and enquiry form.
              </p>
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E2F1EA] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.indiaCourtyard}
                  alt="Tranquil landscaped stone courtyard and modern glass pavilion garden in India"
                  fallbackLabel="International Destination Courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#E2F1EA] border border-[#C6E2D5]">
                  <ResilientImage
                    src={IMAGES.hospitalitySuite}
                    alt="Bright sunlit serviced apartment suite for visiting families"
                    fallbackLabel="Accommodation Coordination"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#E2F1EA] border border-[#C6E2D5]">
                  <ResilientImage
                    src={IMAGES.travelDocuments}
                    alt="Emerald travel wallet, cream notebook and eucalyptus branch on a sunlit oak desk"
                    fallbackLabel="Travel & Document Planning"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#C6E2D5] border-t border-b border-[#C6E2D5]">
              {SPECIALTIES.map((specialty) => (
                <AppLink
                  key={specialty.id}
                  page={specialty.id}
                  onNavigate={onNavigate}
                  className="w-full py-6 sm:py-7 px-3 -mx-3 rounded-lg text-left group flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#EFF7F3] transition-colors"
                >
                  <div className="space-y-2 max-w-xl">
                    <span className="block text-xs text-[#047857] font-medium tabular-nums">
                      {specialty.index} · Specialist Coordination
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#064E3B] group-hover:text-[#047857] transition-colors flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#E2F1EA] text-[#047857] group-hover:bg-[#047857] group-hover:text-white transition-colors shrink-0">
                        <SpecialtyIcon id={specialty.id} className="w-5 h-5" />
                      </span>
                      <span>{specialty.title}</span>
                    </h3>
                    <p className="text-sm sm:text-base text-[#24473A] leading-relaxed">
                      {specialty.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] shrink-0 sm:mt-6 whitespace-nowrap">
                    Explore
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Destinations Showcase */}
      <section className="py-16 lg:py-24 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Our Destinations
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                Filter our highlighted destinations or open any card to explore available
                coordination support.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter destinations"
              className="inline-flex p-1 bg-[#CDE5DA] rounded-lg self-start md:self-auto"
            >
              {(['all', 'kenya', 'india', 'turkiye'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selectedDestId === id}
                  onClick={() => setSelectedDestId(id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                    selectedDestId === id
                      ? 'bg-[#047857] text-white shadow-xs'
                      : 'text-[#064E3B] hover:bg-white/60'
                  }`}
                >
                  {id === 'all' ? 'All' : id === 'turkiye' ? 'Türkiye' : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid gap-8 ${
              visibleDestinations.length === 1
                ? 'grid-cols-1 max-w-4xl'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {visibleDestinations.map((dest) => (
              <article
                key={dest.id}
                className={`animate-fade-slide bg-white border border-[#C6E2D5] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 shadow-sm shadow-[#064E3B]/5 ${
                  visibleDestinations.length === 1 ? 'md:flex-row' : ''
                }`}
              >
                <div
                  className={`${
                    visibleDestinations.length === 1
                      ? 'md:w-1/2 aspect-[4/3] md:aspect-auto'
                      : 'aspect-[4/3]'
                  } overflow-hidden bg-[#D7ECE2]`}
                >
                  <ResilientImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    fallbackLabel={`${dest.name} Healthcare Destination`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-[#047857]">{dest.subtitle}</span>
                  <h3 className="font-display text-2xl font-medium text-[#064E3B]">
                    {dest.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#24473A] flex-1">
                    {dest.summary}
                  </p>
                  {visibleDestinations.length === 1 && (
                    <ul className="space-y-1.5 text-sm text-[#24473A] pt-1">
                      {dest.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#047857] font-semibold">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <AppLink
                    page={dest.targetPage}
                    onNavigate={onNavigate}
                    className="pt-2 self-start inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] hover:text-[#064E3B] group"
                  >
                    Explore {dest.name}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 pt-6 border-t border-[#B5D6C7] text-xs leading-relaxed text-[#355A4B] max-w-4xl">
            Hospital accreditation, clinical services, availability and partnership status are
            verified for each facility individually before being represented to patients.
          </p>
        </div>
      </section>

      {/* 6. Interactive How It Works (Deep Forest Green Contrast Band) */}
      <section className="py-16 lg:py-24 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white">
              How It Works
            </h2>
            <p className="text-base text-[#D1FAE5] leading-relaxed">
              Explore each stage of the coordination journey to see what to prepare and what
              happens next.
            </p>
          </div>

          {/* Interactive Step Tabs */}
          <div
            role="tablist"
            aria-label="Coordination process steps"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8"
          >
            {HOW_IT_WORKS.map((step, idx) => {
              const active = idx === activeStepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3.5 rounded-lg text-left border transition-all ${
                    active
                      ? 'bg-white text-[#064E3B] border-white shadow-sm'
                      : 'bg-white/5 text-[#D1FAE5] border-white/15 hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`block text-xs font-semibold tabular-nums ${
                      active ? 'text-[#047857]' : 'text-[#A7F3D0]'
                    }`}
                  >
                    Step {step.number}
                  </span>
                  <span className="block text-sm font-medium mt-0.5 truncate">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div
            key={activeStep.number}
            className="animate-fade-slide grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#053D2E] border border-white/15 rounded-xl p-6 sm:p-10"
          >
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-medium text-[#A7F3D0] tabular-nums">
                  Step {activeStep.number} of 06
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                  {activeStep.title}
                </h3>
                <p className="text-base leading-relaxed text-[#ECFDF5]/90">
                  {activeStep.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
                    <span className="block text-xs font-medium text-[#A7F3D0]">
                      What helps to prepare
                    </span>
                    <p className="text-sm text-[#ECFDF5]/90 leading-relaxed">
                      {activeStepTip.prepare}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
                    <span className="block text-xs font-medium text-[#A7F3D0]">
                      What happens next
                    </span>
                    <p className="text-sm text-[#ECFDF5]/90 leading-relaxed">
                      {activeStepTip.outcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      prev === 0 ? HOW_IT_WORKS.length - 1 : prev - 1
                    )
                  }
                  className="text-sm font-medium text-[#A7F3D0] hover:text-white transition-colors"
                >
                  Previous step
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) => (prev + 1) % HOW_IT_WORKS.length)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#A7F3D0] transition-colors"
                >
                  Next step
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] rounded-lg overflow-hidden bg-[#064E3B] ring-1 ring-white/10">
                <ResilientImage
                  src={IMAGES.kenyaCorridor}
                  alt="Aerial morning view of tree-lined green boulevards and modern skyline in Westlands, Nairobi"
                  fallbackLabel="Westlands, Nairobi Regional Hub"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#A7F3D0]/90 max-w-3xl">
            Clinical decisions, diagnosis and treatment recommendations remain the responsibility
            of qualified healthcare professionals and the receiving hospital.
          </p>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section className="py-16 lg:py-24 bg-[#EFF7F3] border-b border-[#C6E2D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                More than medical travel. We coordinate your journey.
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                Choosing treatment in another country is an important decision. Our aim is to make
                the process easier to understand, organize and navigate with clear logistical
                support.
              </p>
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#D7ECE2] border border-[#C6E2D5]">
                <ResilientImage
                  src={IMAGES.istanbulHorizon}
                  alt="Golden morning view across calm green waters and modern limestone terrace in Istanbul"
                  fallbackLabel="Istanbul Destination Terrace"
                  className="w-full h-full object-cover"
                />
              </div>
              <AppLink
                page="about"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-[#047857] hover:text-[#064E3B]"
              >
                Read our mission &amp; values
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((point, idx) => (
                <div
                  key={point}
                  className="p-5 bg-white border border-[#C6E2D5] rounded-lg flex items-start gap-3 transition-colors hover:border-[#047857]"
                >
                  <span className="text-xs font-semibold text-[#047857] tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[#0B291E] leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Featured FAQs */}
      <section className="py-16 lg:py-24 bg-[#E2F1EA] border-b border-[#C6E2D5]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-[#24473A]">
                Practical answers to help patients and families plan with clarity.
              </p>
            </div>
            <AppLink
              page="faqs"
              onNavigate={onNavigate}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#047857] hover:text-[#064E3B] whitespace-nowrap"
            >
              View all {FAQS.length} FAQs
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
          <FaqAccordion items={featuredFaqs} showControls={false} />
        </div>
      </section>

      {/* 9. Direct Contact & Enquiry Band */}
      <section className="py-16 lg:py-24 bg-[#EFF7F3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#064E3B] tracking-tight">
                Let us help you find the right healthcare destination.
              </h2>
              <p className="text-base text-[#24473A] leading-relaxed">
                Whether you are in Kenya seeking treatment abroad or travelling to Kenya for
                specialized healthcare, contact {CONTACT.companyName} to discuss your enquiry.
              </p>
              <dl className="space-y-4 pt-4 border-t border-[#C6E2D5] text-sm">
                <div>
                  <dt className="text-xs text-[#4B6E60]">Company</dt>
                  <dd className="font-medium text-[#064E3B] mt-0.5">{CONTACT.companyName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B6E60]">Location</dt>
                  <dd className="font-medium text-[#064E3B] mt-0.5">{CONTACT.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <dt className="text-xs text-[#4B6E60]">Calls &amp; WhatsApp</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${CONTACT.phoneTel}`}
                        className="font-medium text-[#047857] hover:underline tabular-nums"
                      >
                        {CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyContact('phone', CONTACT.phoneDisplay)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#064E3B] bg-white border border-[#C6E2D5] hover:border-[#047857] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-[#047857]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedField === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <dt className="text-xs text-[#4B6E60]">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-medium text-[#047857] hover:underline"
                      >
                        {CONTACT.email}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyContact('email', CONTACT.email)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#064E3B] bg-white border border-[#C6E2D5] hover:border-[#047857] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-[#047857]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedField === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
