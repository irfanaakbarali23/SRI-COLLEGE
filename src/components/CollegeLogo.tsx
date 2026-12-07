import React from 'react';
import { INSTITUTION_INFO } from '../data/institutionData';

interface CollegeLogoProps {
  className?: string;
  size?: number;
  variant?: 'default' | 'light';
}

export const CollegeLogo: React.FC<CollegeLogoProps> = ({
  className = '',
  size = 44,
  variant = 'default',
}) => {
  const logoSrc =
    INSTITUTION_INFO.customLogoUrl || '/assets/aistudio/image_a5a7f7ff.png';

  return (
    <div
      style={{ width: size, height: size }}
      className={`shrink-0 flex items-center justify-center overflow-hidden ${
        variant === 'light' ? 'rounded-lg bg-white p-1 shadow-xs' : 'rounded-md'
      } ${className}`}
    >
      <img
        src={logoSrc}
        alt={`${INSTITUTION_INFO.officialName} Logo`}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
