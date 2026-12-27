import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/destination-india.jpg': { width: 1200, height: 896 },
  '/images/destination-kenya.jpg': { width: 1200, height: 896 },
  '/images/destination-turkiye.jpg': { width: 1200, height: 896 },
  '/images/hero-care-coordination.jpg': { width: 1200, height: 896 },
  '/images/india-modern-courtyard.jpg': { width: 1200, height: 670 },
  '/images/istanbul-bosphorus-horizon.jpg': { width: 1200, height: 670 },
  '/images/kenya-regional-corridor.jpg': { width: 1200, height: 670 },
  '/images/medical-travel-documents.jpg': { width: 1200, height: 896 },
  '/images/medical-travel-journey.jpg': { width: 1200, height: 670 },
  '/images/recovery-hospitality-suite.jpg': { width: 1200, height: 896 },
  '/images/specialty-care-consultation.jpg': { width: 1200, height: 670 },
  '/images/westlands-nairobi-office.jpg': { width: 1200, height: 896 },
};

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  width,
  height,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const dims = IMAGE_DIMENSIONS[src];
  const imgWidth = width ?? dims?.width ?? 1200;
  const imgHeight = height ?? dims?.height ?? 896;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E2F1EA] to-[#C6E2D5] text-[#24473A] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 text-[#047857] opacity-80" strokeWidth={1.5} />
        <span className="text-sm font-medium max-w-xs">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={imgWidth}
      height={imgHeight}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
