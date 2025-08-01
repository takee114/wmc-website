import React from "react";
import Link from "next/link";

const SecondNavBar = () => {
  return (
    <header className="bg-[#0A3161] text-white py-5 px-4 shadow z-10 sticky top-0">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3">
          <img
            src="/assets/logo.webp"
            alt="Washington Healthcare Logo"
            className="w-10 h-10 md:w-12 md:h-12"
          />
          <span className="text-lg md:text-xl font-bold tracking-tight">
            Washington Medical Center
          </span>
        </Link>
        <Link
          href="/"
          className="px-4 py-2 rounded-full bg-[#B98e2E] hover:bg-[#8A181A] transition-colors text-white font-medium text-sm md:text-base"
        >
          <i className="fas fa-home mr-2"></i>
          Home
        </Link>
      </div>
    </header>
  );
};

export default SecondNavBar;
