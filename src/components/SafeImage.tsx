import React, { useState } from 'react';
import { Building2, FlaskConical, ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  iconType?: 'campus' | 'lab' | 'general';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  title,
  subtitle,
  className = '',
  iconType = 'general',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const Icon =
      iconType === 'campus'
        ? Building2
        : iconType === 'lab'
        ? FlaskConical
        : ImageIcon;

    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F7FC] via-white to-[#E6EEF8] border border-slate-200 text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#102B50]/10 text-[#102B50] flex items-center justify-center mb-3">
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        {title && (
          <p className="text-sm font-semibold text-[#102B50] max-w-xs">{title}</p>
        )}
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          {subtitle || 'Official campus photograph slot — editable placeholder'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
