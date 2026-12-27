import { Baby, Dna, Droplets, HeartPulse, ShieldPlus } from 'lucide-react';
import type { SpecialtyItem } from '../data/siteContent';

interface SpecialtyIconProps {
  id: SpecialtyItem['id'];
  className?: string;
}

export function SpecialtyIcon({ id, className = 'w-5 h-5' }: SpecialtyIconProps) {
  switch (id) {
    case 'oncology':
      return <ShieldPlus className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cardiology':
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'renal-care':
      return <Droplets className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'ivf':
      return <Baby className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'bone-marrow-transplant-india':
      return <Dna className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
