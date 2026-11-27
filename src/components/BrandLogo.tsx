import React from 'react';
import brandLogoWhite from '../assets/images/fanscale_logo_white_1795790986815.jpg';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'banner' | 'square';
  showRegionBadge?: boolean;
  subtitle?: string;
  darkSurface?: boolean;
  className?: string;
}

const BANNER_SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-7 w-24 rounded-lg',
  sm: 'h-9 w-32 rounded-xl',
  md: 'h-10 w-36 rounded-xl',
  lg: 'h-14 w-48 rounded-2xl',
};

const SQUARE_SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-8 w-8 rounded-lg',
  sm: 'h-10 w-10 rounded-xl',
  md: 'h-12 w-12 rounded-2xl',
  lg: 'h-16 w-16 rounded-2xl',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'banner',
  showRegionBadge = false,
  subtitle,
  darkSurface = false,
  className = '',
}) => {
  const containerSize =
    variant === 'square' ? SQUARE_SIZE_CLASSES[size] : BANNER_SIZE_CLASSES[size];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative shrink-0 overflow-hidden transition-all ${
          darkSurface
            ? 'bg-white px-1.5 py-0.5 shadow-md shadow-black/20 ring-1 ring-white/25'
            : 'bg-transparent'
        } ${containerSize}`}
      >
        <img
          src={brandLogoWhite}
          alt="fanScale!"
          referrerPolicy="no-referrer"
          className={
            variant === 'square'
              ? 'h-full w-full object-contain object-center'
              : `h-full w-full object-cover object-[center_48%] scale-[1.08] transition-transform duration-300 group-hover:scale-[1.12] ${
                  darkSurface ? '' : 'mix-blend-multiply'
                }`
          }
          draggable={false}
        />
      </div>

      {(showRegionBadge || subtitle) && (
        <div className="flex flex-col items-start leading-tight">
          {showRegionBadge && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                darkSurface
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30'
                  : 'bg-pink-100 text-pink-700'
              }`}
            >
              MZ 🇲🇿
            </span>
          )}
          {subtitle && (
            <p className="mt-0.5 text-[10px] font-medium text-stone-400">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
