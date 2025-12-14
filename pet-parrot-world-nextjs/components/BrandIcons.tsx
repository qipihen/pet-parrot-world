import React from 'react';

export const LogoMain = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2C7.5 2 4 6.5 4 10c0 3 2.5 5.5 5 6l1 4h4l1-4c2.5-.5 5-3 5-6 0-3.5-3.5-8-8-8z" />
    <path d="M10 10a2 2 0 1 1 4 0" />
    <path d="M12 14v2" />
  </svg>
);

export const TrustIcon_Vet = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 5h-2l-2 9-2-9H9l-2 9-2-9H3l4 14h2l3-10 3 10h2l4-14z" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
  </svg>
);

export const TrustIcon_Organic = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 17a5 5 0 0 1 5-5c2.7 0 5 2.2 5 5" />
    <path d="M12 17v-5" />
    <path d="M12 12a5 5 0 0 1 5-5" />
    <path d="M12 7V2" />
  </svg>
);

export const TrustIcon_Secure = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
