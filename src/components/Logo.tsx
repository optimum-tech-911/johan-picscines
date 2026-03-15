import React from 'react';

export function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Teal bottom part */}
      <path d="M 25 65 C 25 85 55 85 65 65 C 70 55 65 45 55 45 C 45 45 40 55 40 65 C 40 75 30 75 30 65" stroke="#1B7B88" strokeWidth="12" strokeLinecap="round" />
      {/* Dark blue top part */}
      <path d="M 75 35 C 75 15 45 15 35 35 C 30 45 35 55 45 55 C 55 55 60 45 60 35 C 60 25 70 25 70 35" stroke="#0A192F" strokeWidth="12" strokeLinecap="round" />
      {/* Splashes */}
      <path d="M 25 30 Q 20 20 15 25" stroke="#0A192F" strokeWidth="4" strokeLinecap="round" />
      <path d="M 35 20 Q 30 10 25 15" stroke="#0A192F" strokeWidth="4" strokeLinecap="round" />
      <path d="M 45 15 Q 40 5 35 10" stroke="#0A192F" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
