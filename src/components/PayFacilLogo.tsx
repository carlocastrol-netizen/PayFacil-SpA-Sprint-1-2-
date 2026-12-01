import React, { useState } from 'react';

interface PayFacilLogoProps {
  className?: string;
}

export const PayFacilLogo: React.FC<PayFacilLogoProps> = ({ className = 'h-8 w-8' }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="PayFácil SpA"
    >
      <rect width="40" height="40" rx="10" fill="#00288e" />
      <path
        d="M12 27V13H20.5C23.5376 13 26 15.4624 26 18.5C26 21.5376 23.5376 24 20.5 24H16.2V27H12Z"
        fill="#ffffff"
      />
      <circle cx="20.2" cy="18.5" r="2.2" fill="#00288e" />
      <path
        d="M27.5 13.5C29.4 15.2 30.5 17.7 30.5 20.5C30.5 23.3 29.4 25.8 27.5 27.5"
        stroke="#82f5c1"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24.8 16.2C25.8 17.3 26.4 18.8 26.4 20.5C26.4 22.2 25.8 23.7 24.8 24.8"
        stroke="#82f5c1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Comercio Pyme Chile',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-primary via-primary-container to-secondary flex flex-col items-center justify-center p-4 text-on-primary">
        <span className="material-symbols-outlined text-4xl opacity-80">storefront</span>
        <span className="text-xs font-semibold mt-1 opacity-90">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
