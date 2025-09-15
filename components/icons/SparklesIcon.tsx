
import React from 'react';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6-10.375A1 1 0 0 1 3.5 2H2" />
    <path d="M14.063 8.5A2 2 0 0 0 15.5 9.937l10.375 6A1 1 0 0 1 22 16.938V21a1 1 0 0 1-1 1h-4.063a1 1 0 0 1-.937-.5L14.063 8.5Z" />
    <path d="M12.5 3.5 11 2" />
    <path d="M16 6.5 15.5 4" />
    <path d="m22 2-1.5 1.5" />
    <path d="M14 2.5 12 4" />
    <path d="m18 8 .5-2.5" />
  </svg>
);

export default SparklesIcon;
