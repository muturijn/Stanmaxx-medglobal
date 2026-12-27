export type PageId =
  | 'home'
  | 'about'
  | 'treatment-abroad'
  | 'treatment-in-kenya'
  | 'destinations'
  | 'destinations-kenya'
  | 'destinations-india'
  | 'destinations-turkiye'
  | 'oncology'
  | 'cardiology'
  | 'renal-care'
  | 'ivf'
  | 'faqs'
  | 'contact'
  | 'disclaimers';

export const DEFAULT_SITE_URL =
  'https://ais-pre-nyeicrq6m7bfhvrsni4pt3-86732753669.europe-west1.run.app';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  about: '/about',
  'treatment-abroad': '/treatment-abroad',
  'treatment-in-kenya': '/in-kenya',
  destinations: '/destinations',
  'destinations-kenya': '/destinations/kenya',
  'destinations-india': '/destinations/india',
  'destinations-turkiye': '/destinations/turkiye',
  oncology: '/oncology',
  cardiology: '/cardiology',
  'renal-care': '/renal-care',
  ivf: '/ivf',
  faqs: '/faqs',
  contact: '/contact',
  disclaimers: '/disclaimers',
};

export const ALL_PAGES: PageId[] = Object.keys(PAGE_PATHS) as PageId[];

const PATH_TO_PAGE: Record<string, PageId> = {
  ...Object.fromEntries(ALL_PAGES.map((id) => [PAGE_PATHS[id], id])),
  // Friendly alias if a visitor lands on the old path variant
  '/treatment-in-kenya': 'treatment-in-kenya',
};

export function getPageFromPath(pathname: string): PageId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_PAGE[normalized] || 'home';
}

export const CONTACT = {
  companyName: 'STANMAXX MEDGLOBAL LTD',
  shortName: 'Stanmaxx Medglobal',
  tagline: 'Care That Travels With You.',
  location: 'Westlands, Nairobi, Kenya',
  phoneDisplay: '+254 799 638 346',
  phoneTel: '+254799638346',
  whatsappNumber: '254799638346',
  email: 'stanmaxx4@gmail.com',
};

export const IMAGES = {
  heroCoordination: '/src/assets/images/hero_care_coordination_1798338526872.jpg',
  destinationKenya: '/src/assets/images/destination_kenya_1798338527348.jpg',
  destinationIndia: '/src/assets/images/destination_india_1798338526143.jpg',
  destinationTurkiye: '/src/assets/images/destination_turkiye_1798338527565.jpg',
  specialtyConsultation: '/src/assets/images/specialty_care_consultation_1798338528112.jpg',
  medicalTravel: '/src/assets/images/medical_travel_journey_1798338528452.jpg',
  westlandsOffice: '/src/assets/images/westlands_nairobi_office_1798340398174.jpg',
  kenyaCorridor: '/src/assets/images/kenya_regional_corridor_1798340398352.jpg',
  hospitalitySuite: '/src/assets/images/recovery_hospitality_suite_1798340398443.jpg',
  travelDocuments: '/src/assets/images/medical_travel_documents_1798340398301.jpg',
  istanbulHorizon: '/src/assets/images/istanbul_bosphorus_horizon_1798340398980.jpg',
  indiaCourtyard: '/src/assets/images/india_modern_courtyard_1798340400312.jpg',
};

export interface TrustSignal {
  title: string;
  detail: string;
}

export const TRUST_SIGNALS: TrustSignal[] = [
  {
    title: 'Free medical opinion in 24–48 hrs',
    detail: 'Preliminary specialist review coordinated once complete reports are received.',
  },
  {
    title: 'Upfront provider estimates',
    detail: 'Preliminary treatment cost estimates requested before you commit to travel.',
  },
  {
    title: 'Confidential record handling',
    detail: 'Medical reports shared only with your consent through an agreed secure process.',
  },
  {
    title: 'Direct Westlands desk',
    detail: 'Reach our Nairobi coordination team directly by call, WhatsApp or email.',
  },
  {
    title: 'No obligation to proceed',
    detail: 'Explore destination and consultation options clearly before making travel plans.',
  },
  {
    title: 'Caregiver & travel guidance',
    detail: 'Practical help organizing visas, flights, accommodation and airport transfers.',
  },
];

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Stanmaxx Medglobal, I would like to enquire about medical travel and patient coordination support.';
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export const SEO_META: Record<PageId, SeoMeta> = {
  home: {
    title: 'Stanmaxx Medglobal | Medical Tourism Kenya & Treatment Abroad',
    description:
      'Medical travel coordination from Kenya to India and Türkiye, plus international patient support in Nairobi. Free medical opinion in 24–48 hrs.',
  },
  about: {
    title: 'About Stanmaxx Medglobal | Medical Travel Coordination Nairobi',
    description:
      'Learn about Stanmaxx Medglobal Ltd in Westlands, Nairobi — vision, mission, values, and transparent cross-border patient coordination.',
  },
  'treatment-abroad': {
    title: 'Medical Treatment Abroad from Kenya | India & Türkiye',
    description:
      'Explore specialist consultation coordination from Kenya to India and Türkiye with upfront estimates and a free medical opinion in 24–48 hrs.',
  },
  'treatment-in-kenya': {
    title: 'Medical Treatment in Kenya for International Patients',
    description:
      'Patient coordination in Nairobi for visitors from South Sudan, Uganda, Tanzania, Somalia, Ethiopia, and DRC seeking healthcare in Kenya.',
  },
  destinations: {
    title: 'Medical Tourism Destinations | Kenya, India & Türkiye',
    description:
      'Compare medical travel coordination across Kenya, India, and Türkiye with visa guidance, travel logistics, and specialist enquiry support.',
  },
  'destinations-kenya': {
    title: 'Kenya Medical Travel Coordination | Nairobi Regional Hub',
    description:
      'Explore Nairobi specialist consultation coordination, appointments, transfers, and family stays for patients travelling to Kenya.',
  },
  'destinations-india': {
    title: 'Medical Treatment in India from Kenya | Stanmaxx Medglobal',
    description:
      'Coordinate oncology, cardiology, renal care, and IVF enquiries in India from Kenya with visa guidance and a free opinion in 24–48 hrs.',
  },
  'destinations-turkiye': {
    title: 'Medical Treatment in Türkiye from Kenya | Stanmaxx Medglobal',
    description:
      'Explore specialist enquiries in Türkiye for oncology, cardiovascular care, and fertility with travel and accommodation coordination.',
  },
  oncology: {
    title: 'Cancer Treatment Abroad | Oncology Consultation Coordination',
    description:
      'Coordinate oncology consultations, report reviews, and second-opinion enquiries in India, Türkiye, and Kenya with confidential handling.',
  },
  cardiology: {
    title: 'Heart Treatment Abroad | Cardiology Consultation Coordination',
    description:
      'Coordinate cardiac specialist evaluations, valve and heart surgery enquiries in India, Türkiye, and Kenya with free review in 24–48 hrs.',
  },
  'renal-care': {
    title: 'Kidney Treatment Abroad | Dialysis & Transplant Enquiries',
    description:
      'Coordinate nephrology consultations, dialysis planning, and kidney transplant assessments with appropriate providers abroad and in Kenya.',
  },
  ivf: {
    title: 'IVF Treatment Abroad | Fertility Care Coordination',
    description:
      'Confidential fertility assessment and IVF consultation coordination across India, Türkiye, and Kenya with travel and stay support.',
  },
  faqs: {
    title: 'Frequently Asked Questions | Stanmaxx Medglobal',
    description:
      'Clear answers on medical travel coordination, hospital enquiries, medical visas, costs, record privacy, emergencies, and getting started.',
  },
  contact: {
    title: 'Contact Stanmaxx Medglobal | Medical Tourism Nairobi',
    description:
      'Contact Stanmaxx Medglobal Ltd in Westlands, Nairobi on +254 799 638 346 or stanmaxx4@gmail.com for patient coordination support.',
  },
  disclaimers: {
    title: 'Safety, Privacy & Disclaimers | Stanmaxx Medglobal',
    description:
      'Read important details on coordination scope, clinical responsibility, hospital verification, and patient health data privacy standards.',
  },
};

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const KEY_SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Medical treatment abroad',
    description:
      'Explore healthcare options in India, Türkiye and other destinations. We coordinate hospital enquiries, specialist consultations and medical travel support.',
    featured: true,
  },
  {
    index: '02',
    title: 'International patient services in Kenya',
    description:
      'We assist patients travelling from South Sudan, Uganda, Tanzania, DRC Congo, Somalia, Ethiopia and other countries to access suitable healthcare providers in Kenya.',
    featured: true,
  },
  {
    index: '03',
    title: 'Hospital selection and appointment coordination',
    description:
      'We help identify possible hospitals and specialists based on the patient’s medical needs, preferences and available options.',
  },
  {
    index: '04',
    title: 'Medical report review and second-opinion coordination',
    description:
      'With patient consent, we coordinate the sharing of relevant medical records with appropriate healthcare providers for review and independent medical opinions.',
  },
  {
    index: '05',
    title: 'Medical visa assistance',
    description:
      'We guide patients on medical visa documentation and application processes. Visa decisions remain with the relevant immigration authorities.',
  },
  {
    index: '06',
    title: 'Travel and accommodation coordination',
    description:
      'We assist with flights, accommodation, airport transfers, interpretation and related arrangements through relevant service providers.',
  },
];

export interface SpecialtyItem {
  id: 'oncology' | 'cardiology' | 'renal-care' | 'ivf';
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroTitle: string;
  details: string[];
  note: string;
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'oncology',
    index: '01',
    title: 'Oncology and cancer care',
    shortTitle: 'Oncology',
    summary:
      'Coordination for cancer assessment, oncology consultations, chemotherapy, radiotherapy, surgical oncology enquiries and second opinions, subject to the services available at the receiving facility.',
    heroTitle: 'Oncology Consultation & Cancer Care Coordination',
    details: [
      'Initial cancer assessment enquiries with appropriate oncology departments',
      'Coordinating submission of biopsy, pathology and imaging reports with patient consent',
      'Facilitating independent second-opinion consultations before committing to travel',
      'Enquiries regarding medical, radiation and surgical oncology availability',
      'Practical travel and accommodation coordination for patients and accompanying caregivers',
    ],
    note: 'The receiving oncology specialist determines the appropriate diagnosis, clinical plan, risks, benefits and treatment timeline.',
  },
  {
    id: 'cardiology',
    index: '02',
    title: 'Cardiology and heart care',
    shortTitle: 'Cardiology',
    summary:
      'Coordination for cardiac assessments, coronary artery disease evaluation, cardiac surgery consultations, heart valve treatment enquiries and interventional cardiology consultations.',
    heroTitle: 'Cardiology & Heart Care Consultation Coordination',
    details: [
      'Cardiac specialist consultations and diagnostic review coordination',
      'Coronary artery disease evaluation and interventional cardiology enquiries',
      'Heart valve treatment and cardiac surgery consultation facilitation',
      'Coordination of preliminary treatment estimates directly from healthcare providers',
      'Support organizing caregiver travel, airport transfers and nearby recovery stays',
    ],
    note: 'Suitability for any cardiac procedure, along with risks, recovery expectations and final charges, is confirmed directly by the treating specialist and hospital.',
  },
  {
    id: 'renal-care',
    index: '03',
    title: 'Renal care and kidney services',
    shortTitle: 'Renal Care',
    summary:
      'Coordination for nephrology consultations, renal dialysis enquiries, kidney transplant assessment and kidney disease management consultations.',
    heroTitle: 'Renal Care, Dialysis & Transplant Assessment Coordination',
    details: [
      'Nephrology specialist enquiries and kidney disease management consultations',
      'Renal dialysis availability coordination for travelling patients',
      'Kidney transplant assessment enquiry facilitation with appropriate providers',
      'Guidance on documentation required for review prior to specialist appointment',
      'Ongoing coordination around travel logistics and follow-up scheduling',
    ],
    note: 'Transplant eligibility, donor requirements and all clinical treatment decisions are determined exclusively by the treating medical team and applicable laws.',
  },
  {
    id: 'ivf',
    index: '04',
    title: 'Fertility and IVF',
    shortTitle: 'Fertility & IVF',
    summary:
      'Coordination for fertility assessments, IVF consultations, assisted reproductive technology enquiries and male or female infertility investigations.',
    heroTitle: 'Fertility Assessment & IVF Consultation Coordination',
    details: [
      'Confidential enquiries with fertility centres and reproductive specialists',
      'Coordination for male and female infertility investigation consultations',
      'IVF and assisted reproductive technology option enquiries across India, Türkiye and Kenya',
      'Scheduling planning to align travel dates with recommended consultation windows',
      'Discrete, compassionate accommodation and transfer coordination for couples',
    ],
    note: 'All fertility treatment options, medical eligibility and likely outcomes must be discussed directly with the licensed reproductive specialist.',
  },
];

export interface DestinationItem {
  id: 'kenya' | 'india' | 'turkiye';
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  horizonImage: string;
  horizonAlt: string;
  summary: string;
  overview: string;
  highlights: string[];
  travelNotes: string[];
  targetPage: PageId;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'kenya',
    name: 'Kenya',
    subtitle: 'East Africa & Horn of Africa Regional Hub',
    image: IMAGES.destinationKenya,
    imageAlt: 'Modern specialist medical center in Westlands, Nairobi, surrounded by morning greenery',
    horizonImage: IMAGES.kenyaCorridor,
    horizonAlt: 'Aerial morning view of tree-lined green boulevards and modern skyline in Westlands, Nairobi',
    summary:
      'A regional healthcare destination for patients from East Africa and the Horn of Africa. We facilitate enquiries and access coordination with suitable hospitals and specialists in Nairobi and other locations.',
    overview:
      'Nairobi is a welcoming regional hub for specialist consultations and diagnostic reviews for patients travelling from South Sudan, Uganda, Tanzania, DRC, Somalia, Ethiopia, and beyond. Our Westlands team coordinates hospital enquiries, appointments, transfers, accommodation, and follow-up logistics.',
    highlights: [
      'Specialist consultations and second opinions in Nairobi',
      'Regional accessibility for neighbouring African countries',
      'English-speaking healthcare professionals at many facilities',
      'Coordination across diagnostic and specialist services',
    ],
    travelNotes: [
      'Direct regional flight connections into Jomo Kenyatta International Airport (Nairobi).',
      'Entry and visa requirements should be verified with official Kenyan immigration portals before travel.',
      'Serviced apartments and hotel options near Westlands and major Nairobi medical districts can be coordinated.',
    ],
    targetPage: 'destinations-kenya',
  },
  {
    id: 'india',
    name: 'India',
    subtitle: 'Multi-Specialty International Destination',
    image: IMAGES.destinationIndia,
    imageAlt: 'Contemporary international specialty hospital pavilion in India with landscaped courtyard',
    horizonImage: IMAGES.indiaCourtyard,
    horizonAlt: 'Tranquil modern stone courtyard and landscaped garden pavilion in India',
    summary:
      'Patients can explore specialist healthcare options in oncology, cardiology, renal care, transplantation, fertility and other specialties. We coordinate hospital enquiries and medical travel arrangements.',
    overview:
      'For Kenyan and regional patients exploring specialist consultations abroad, India offers a wide range of multi-specialty hospitals. With your consent, we submit medical reports to request a free preliminary medical opinion in 24–48 hrs and direct provider cost estimates before you book travel.',
    highlights: [
      'Oncology and cancer care consultation enquiries',
      'Cardiology, cardiac surgery and valve evaluations',
      'Nephrology, dialysis and kidney transplant assessments',
      'Fertility assessments and IVF consultation coordination',
    ],
    travelNotes: [
      'Medical visa applications generally require an invitation letter from the receiving facility and supporting medical summaries.',
      'We coordinate airport transfers, nearby family stays, and language support options through relevant providers.',
      'Final clinical recommendations, timelines, and treatment bills are issued directly by the treating hospital.',
    ],
    targetPage: 'destinations-india',
  },
  {
    id: 'turkiye',
    name: 'Türkiye',
    subtitle: 'Cross-Continental Specialist Care',
    image: IMAGES.destinationTurkiye,
    imageAlt: 'Contemporary international healthcare campus overlooking calm water in Istanbul, Türkiye',
    horizonImage: IMAGES.istanbulHorizon,
    horizonAlt: 'Golden morning view over calm Bosphorus water and modern limestone terrace in Istanbul, Türkiye',
    summary:
      'We assist patients exploring specialist healthcare services in Türkiye, including oncology, cardiovascular care, fertility services and other specialties.',
    overview:
      'Türkiye connects East Africa and Europe with convenient international flight access through Istanbul. Stanmaxx Medglobal helps coordinate hospital enquiries, independent report reviews, preliminary provider estimates, accommodation, and caregiver travel arrangements.',
    highlights: [
      'Oncology and multidisciplinary review enquiries',
      'Cardiovascular consultation and surgical enquiries',
      'Fertility and assisted reproduction consultations',
      'Medical visa guidance, flights and accommodation coordination',
    ],
    travelNotes: [
      'Check current Turkish visa and entry requirements well in advance of proposed travel dates.',
      'Interpretation coordination can be arranged where available alongside appointment scheduling.',
      'Hospital accreditation, licensing, and availability are verified individually for every enquiry.',
    ],
    targetPage: 'destinations-turkiye',
  },
];

export const REGIONAL_MARKETS = [
  'South Sudan',
  'Uganda',
  'Tanzania',
  'Democratic Republic of Congo (DRC)',
  'Somalia',
  'Ethiopia',
];

export const WHY_KENYA = [
  'Access to a range of specialist healthcare facilities.',
  'Opportunities for specialist consultations and second opinions.',
  'Regional accessibility through Nairobi.',
  'English-speaking healthcare professionals at many facilities.',
  'Availability of different medical specialties and diagnostic services.',
];

export const KENYA_SUPPORT_STEPS = [
  'Identifying suitable hospitals and specialists.',
  'Coordinating medical report submission and review.',
  'Scheduling specialist appointments.',
  'Obtaining preliminary treatment estimates from healthcare providers.',
  'Coordinating travel and accommodation arrangements.',
  'Arranging airport transfers through service providers.',
  'Helping coordinate interpretation services where available.',
  'Supporting post-treatment follow-up arrangements.',
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Contact us',
    description:
      'Reach us by WhatsApp, telephone or email. Explain your medical needs and preferred destination.',
  },
  {
    number: '02',
    title: 'Share relevant medical information',
    description:
      'With your consent, share relevant medical reports, investigation results and referral letters for onward submission to an appropriate healthcare provider.',
  },
  {
    number: '03',
    title: 'Hospital and specialist coordination',
    description:
      'We help identify possible healthcare facilities and coordinate enquiries, appointments and specialist opinions.',
  },
  {
    number: '04',
    title: 'Treatment information and estimates',
    description:
      'We help obtain preliminary treatment recommendations and cost estimates from the receiving healthcare facility. Final clinical advice and charges come from the provider.',
  },
  {
    number: '05',
    title: 'Travel arrangements',
    description:
      'If you decide to proceed, we can coordinate medical visa documentation guidance, flights, accommodation and airport transfers through relevant service providers.',
  },
  {
    number: '06',
    title: 'Treatment and follow-up',
    description:
      'We continue providing coordination support during the journey and assist with follow-up arrangements after treatment.',
  },
];

export const WHY_CHOOSE_US = [
  'Personalized international patient coordination.',
  'Support exploring healthcare options across selected countries.',
  'Hospital enquiry and appointment facilitation.',
  'Medical report and second-opinion coordination.',
  'Medical travel and accommodation support.',
  'Coordination for accompanying family members or caregivers.',
  'Assistance with interpretation arrangements where available.',
  'A point of contact to help organize the medical journey.',
];

export const CORE_VALUES = [
  {
    title: 'Compassion',
    description: 'Treating every patient with dignity, empathy and respect.',
  },
  {
    title: 'Integrity',
    description: 'Promoting transparency and responsible patient referrals.',
  },
  {
    title: 'Professionalism',
    description: 'Maintaining high standards in patient coordination.',
  },
  {
    title: 'Reliability',
    description: 'Providing dependable support throughout the medical journey.',
  },
  {
    title: 'Patient-centred service',
    description: 'Respecting each patient’s needs, preferences and wellbeing.',
  },
];

export type FaqCategory = 'All' | 'General' | 'Treatment Abroad' | 'Treatment in Kenya' | 'Travel & Safety';

export interface FaqItem {
  question: string;
  answer: string;
  category: Exclude<FaqCategory, 'All'>;
}

export const FAQS: FaqItem[] = [
  {
    category: 'General',
    question: 'What does STANMAXX MEDGLOBAL LTD do?',
    answer:
      'We facilitate medical tourism and international patient coordination. Our services include hospital enquiries, appointment coordination, medical report submission, second-opinion coordination, medical travel support, accommodation and related arrangements.',
  },
  {
    category: 'Treatment Abroad',
    question: 'Can you help me get medical treatment in India from Kenya?',
    answer:
      'Yes. We can help coordinate enquiries with hospitals and specialists in India, facilitate the submission of medical reports, request preliminary treatment information and assist with travel arrangements.',
  },
  {
    category: 'Treatment Abroad',
    question: 'Can you help me find cancer treatment in India?',
    answer:
      'We can help coordinate enquiries with suitable oncology hospitals and specialists for assessment and available treatment options. The receiving specialist determines the appropriate clinical plan.',
  },
  {
    category: 'Treatment Abroad',
    question: 'Can you arrange heart surgery in India?',
    answer:
      'We can facilitate enquiries and consultations with cardiac specialists and hospitals that provide relevant cardiac services. The hospital and treating specialist determine suitability, treatment options, risks and costs.',
  },
  {
    category: 'Treatment Abroad',
    question: 'Can you help with kidney dialysis or a kidney transplant?',
    answer:
      'We can coordinate enquiries about renal services, dialysis and transplant assessment with appropriate healthcare providers. Transplant eligibility and treatment decisions are determined by the treating medical team and applicable laws.',
  },
  {
    category: 'Treatment Abroad',
    question: 'Do you assist with IVF and fertility treatment?',
    answer:
      'Yes. We can help coordinate enquiries with fertility centres and specialists about IVF consultations, fertility assessments and available treatment options.',
  },
  {
    category: 'Treatment in Kenya',
    question: 'Can patients from South Sudan receive treatment in Kenya?',
    answer:
      'Yes. We welcome enquiries from patients in South Sudan seeking healthcare in Kenya and can help coordinate hospital enquiries, appointments and practical travel support.',
  },
  {
    category: 'Treatment in Kenya',
    question: 'Do you assist patients from Uganda, Tanzania, Somalia, Ethiopia and DRC Congo?',
    answer:
      'Yes. We welcome international patient enquiries from these countries and can help coordinate access to suitable healthcare providers in Kenya, subject to provider availability and applicable requirements.',
  },
  {
    category: 'General',
    question: 'Which countries do you facilitate medical travel to?',
    answer:
      'Our highlighted destinations are Kenya, India and Türkiye. Other destinations may be explored depending on the patient’s needs and the availability of suitable healthcare providers.',
  },
  {
    category: 'General',
    question: 'Do you provide medical treatment directly?',
    answer:
      'No. STANMAXX MEDGLOBAL LTD is a medical tourism facilitator and patient coordination company. Diagnosis, prescribing, surgery and clinical treatment are provided by appropriately licensed healthcare professionals at the receiving facilities.',
  },
  {
    category: 'General',
    question: 'How much does treatment abroad cost?',
    answer:
      'Costs depend on the diagnosis, investigations, treatment plan, hospital, specialist, length of stay and travel requirements. We can help request preliminary estimates from healthcare providers. Final quotations must be confirmed directly by the treating facility.',
  },
  {
    category: 'Travel & Safety',
    question: 'Can you guarantee a cure or a successful treatment outcome?',
    answer:
      'No. Medical outcomes cannot be guaranteed. Treatment benefits, risks and likely outcomes should be discussed with the treating specialist, who can assess the patient’s individual circumstances.',
  },
  {
    category: 'Travel & Safety',
    question: 'Do you assist with medical visas?',
    answer:
      'We provide guidance and coordination support for medical visa documentation and application processes. Visa requirements vary by destination, and approval is determined solely by the relevant immigration authorities.',
  },
  {
    category: 'Travel & Safety',
    question: 'Can you arrange flights, accommodation and airport transfers?',
    answer:
      'We can coordinate these arrangements through relevant travel and accommodation service providers. Availability, prices and booking terms are confirmed by the respective providers.',
  },
  {
    category: 'Travel & Safety',
    question: 'Can a family member accompany the patient?',
    answer:
      'Where permitted by the destination, hospital and travel requirements, we can help coordinate arrangements for an accompanying family member or caregiver.',
  },
  {
    category: 'Travel & Safety',
    question: 'What documents should I provide when making an enquiry?',
    answer:
      'Depending on the case, useful documents may include a referral letter, medical summary, recent test results, imaging reports, current medication list and relevant discharge summaries. Share medical information only through an agreed secure channel and after reviewing the privacy information.',
  },
  {
    category: 'Travel & Safety',
    question: 'How do I share my medical reports?',
    answer:
      'Contact us first so we can explain the appropriate submission process. Medical records are sensitive personal information and should be shared only with your consent through a secure method.',
  },
  {
    category: 'General',
    question: 'How long does it take to arrange a hospital appointment?',
    answer:
      'Timelines vary according to the hospital, specialist availability, completeness of medical records and urgency of the enquiry. We will communicate the information provided by the receiving facility.',
  },
  {
    category: 'Travel & Safety',
    question: 'Do you offer emergency medical services?',
    answer:
      'We are not an emergency medical provider. If you or someone else has a medical emergency, contact local emergency services or go to the nearest emergency department immediately.',
  },
  {
    category: 'General',
    question: 'How do I get started?',
    answer:
      'Call or WhatsApp us on +254 799 638 346, or email stanmaxx4@gmail.com. Tell us your location, the type of medical assistance you are seeking and your preferred destination.',
  },
];

export const DISCLAIMERS = [
  {
    title: 'Scope of Coordination Services',
    text: 'STANMAXX MEDGLOBAL LTD provides medical tourism facilitation, patient referral and medical travel coordination services. The company does not independently diagnose medical conditions, prescribe medication, perform procedures or provide clinical treatment.',
  },
  {
    title: 'Clinical Responsibility & Outcomes',
    text: 'All diagnoses, treatment recommendations, clinical decisions, procedures, treatment outcomes and final medical bills are determined by the relevant licensed healthcare providers. Patients should discuss treatment options, risks, benefits, alternatives and costs directly with their treating clinicians.',
  },
  {
    title: 'Hospital Verification & Representation',
    text: 'Hospital accreditation, licensing, clinical services, appointment availability and any partnership relationship should be independently verified before being advertised. No facility is described as accredited or a partner unless the relevant status has been confirmed and substantiated.',
  },
  {
    title: 'Health Data Privacy & Consent',
    text: 'Medical records and health information are sensitive. Personal data is collected, used, stored, protected and shared only with appropriate consent before being shared with hospitals or other service providers, in alignment with applicable Kenyan data protection and relevant laws.',
  },
  {
    title: 'Visas & Third-Party Services',
    text: 'Medical visa approval, entry permission, airline arrangements, accommodation availability and third-party service delivery are subject to the relevant authorities and service providers.',
  },
];
