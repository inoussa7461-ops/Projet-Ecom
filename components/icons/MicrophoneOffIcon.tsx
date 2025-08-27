import React from 'react';

export const MicrophoneOffIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9.341 5.348a3 3 0 0 1 5.313 1.652v2m-.918 3.51a3 3 0 0 1 -2.734 1.49" />
    <path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5" />
    <path d="M5 10a7 7 0 0 0 10.121 5.121m2.009 -2.009a6.98 6.98 0 0 0 .87 -3.112" />
    <path d="M8 21l8 0" />
    <path d="M12 17l0 4" />
    <path d="M3 3l18 18" />
  </svg>
);
