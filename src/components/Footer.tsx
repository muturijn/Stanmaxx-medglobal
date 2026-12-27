import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl, type PageId } from '../data/siteContent';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#053D2E] text-[#D1FAE5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="font-display text-2xl font-medium text-white tracking-tight hover:text-[#6EE7B7] transition-colors"
              >
                {CONTACT.companyName}
              </button>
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
              Pathways
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('treatment-abroad')}
                  className="hover:text-white transition-colors"
                >
                  Treatment Abroad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('treatment-in-kenya')}
                  className="hover:text-white transition-colors"
                >
                  Treatment in Kenya
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="hover:text-white transition-colors"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A7F3D0] uppercase">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('oncology')}
                  className="hover:text-white transition-colors"
                >
                  Oncology &amp; Cancer Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cardiology')}
                  className="hover:text-white transition-colors"
                >
                  Cardiology &amp; Heart Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('renal-care')}
                  className="hover:text-white transition-colors"
                >
                  Renal Care &amp; Kidney Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ivf')}
                  className="hover:text-white transition-colors"
                >
                  Fertility &amp; IVF
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A7F3D0] uppercase">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faqs')}
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('disclaimers')}
                  className="hover:text-white transition-colors"
                >
                  Safety &amp; Disclaimers
                </button>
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
            <button
              type="button"
              onClick={() => onNavigate('disclaimers')}
              className="text-[#6EE7B7] underline underline-offset-2 hover:text-white transition-colors"
            >
              Read full disclaimers
            </button>
            .
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A7F3D0]/85">
            <span>© {new Date().getFullYear()} {CONTACT.companyName}. All rights reserved.</span>
            <span>{CONTACT.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
