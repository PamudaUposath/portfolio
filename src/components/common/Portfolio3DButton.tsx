// Floating button linking to the 3D version of the portfolio
import React from "react";
import { siteConfig } from "../../data/siteConfig";

export const Portfolio3DButton: React.FC = () => {
  return (
    <a
      href={siteConfig.portfolio3dUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 z-40 flex items-center gap-2 p-3 sm:pr-5 bg-primary text-white font-semibold rounded-full shadow-lg hover:bg-primary/90 hover:scale-110 transition-all duration-300"
      aria-label="View 3D portfolio (opens in a new tab)"
      title="View 3D portfolio"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 9l8-4.5M12 12v9m0-9L4 7.5"
        />
      </svg>
      <span className="hidden sm:inline">3D Portfolio</span>
    </a>
  );
};
