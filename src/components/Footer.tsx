import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl, type PageId } from '../data/siteContent';
import { AppLink } from './AppLink';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#053D2E] text-[#D1FAE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <AppLink
                page="home"
                onNavigate={onNavigate}
                className="font-display text-2xl font-medium text-white tracking-tight hover:text-[#6EE7B7] transition-colors inline-block"
              >
                {CONTACT.companyName}
              </AppLink>
              <p className="mt-2 text-sm text-[#A7F3D0] tracking-wide">
                {CONTACT.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#D1FAE5]/85 max-w-sm">
              Connecting patients to trusted healthcare in Kenya, India, Türkiye and beyond through
              clear, compassionate international patient coordination.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-white">
                <MapPin className="w-4 h-4 mt-0.5 text-[#6EE7B7] shrink-0" />
                <span>{CONTACT.location}</span>
              </div>
              <a
                href={`tel:${CONTACT.phoneTel}`}
                className="flex items-center gap-2.5 text-white hover:text-[#6EE7B7] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white hover:text-[#6EE7B7] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2.5 text-white hover:text-[#6EE7B7] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A7F3D0] uppercase">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink
                  page="treatment-abroad"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Treatment Abroad
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="treatment-in-kenya"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  In Kenya
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="south-sudan-kenya"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  South Sudan Patients
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="somalia-kenya"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Somalia Patients
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="destinations-kenya"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Kenya
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="destinations-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  India
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="destinations-turkiye"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Türkiye
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A7F3D0] uppercase">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink
                  page="oncology"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Oncology &amp; Cancer Care
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="cancer-treatment-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Cancer Treatment in India (Cost Guide)
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="cardiology"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Cardiology &amp; Heart Care
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="heart-surgery-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Heart Surgery in India (Cost Guide)
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="renal-care"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Renal Care &amp; Kidney Services
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="kidney-transplant-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Kidney Transplant in India (Cost Guide)
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="ivf"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Fertility &amp; IVF
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="ivf-turkey"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  IVF in Turkey (Cost Guide)
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="knee-replacement-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Knee Replacement in India (Cost Guide)
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="bone-marrow-transplant-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Bone Marrow Transplant in India (Cost Guide)
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A7F3D0] uppercase">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink
                  page="about"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="medical-visa-india"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  India Medical Visa Guide
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="faqs"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="contact"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </AppLink>
              </li>
              <li>
                <AppLink
                  page="disclaimers"
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  Safety &amp; Disclaimers
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet disclaimer and copyright */}
        <div className="mt-14 pt-8 border-t border-white/15 space-y-4">
          <p className="text-xs leading-relaxed text-[#D1FAE5]/80 max-w-4xl">
            {CONTACT.companyName} provides medical tourism facilitation and international patient
            coordination services. We do not independently diagnose conditions, prescribe medication,
            or provide clinical treatment, and we are not an emergency medical service. All clinical
            decisions and final charges are determined by licensed healthcare providers.{' '}
            <AppLink
              page="disclaimers"
              onNavigate={onNavigate}
              className="text-[#6EE7B7] underline underline-offset-2 hover:text-white transition-colors"
            >
              Read full disclaimers
            </AppLink>
            .
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A7F3D0]/85">
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} {CONTACT.companyName}. All rights reserved.
            </span>
            <span>{CONTACT.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
