import React from 'react';

export const ChatBubbleIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M21 15a3 3 0 0 1 -3 3h-9l-4 4v-13a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v5" />
  </svg>
);