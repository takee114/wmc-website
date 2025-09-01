"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const SecondNavBar = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Logo switching logic
  const logoSrc = isMobile
    ? "/assets/WhiteFinalLogo.webp"
    : "/assets/white_logo.webp";

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="bg-[#0A3161] text-white px-4 shadow z-10 sticky top-0">
      <div className="relative max-w-6xl mx-auto flex items-center h-20">
        {/* ✅ Centered on mobile, normal on desktop */}
        <Link
          href="/"
          className="flex items-center space-x-3 
                     absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                     md:static md:translate-x-0 md:translate-y-0"
        >
          <img
            src={logoSrc}
            alt="logo"
            className="md:w-20 md:h-20 w-24 h-20 object-contain hover:scale-105 transition-transform duration-300 rounded-lg"
          />
          {/* Hide text on mobile, show only on md+ */}
          <span className="hidden md:block text-lg md:text-xl font-bold tracking-tight">
            Washington Healthcare
          </span>
        </Link>

        {/* ✅ Always right-aligned */}
        <div className="ml-auto">
          <Link
            href="/"
            className="px-4 py-2 rounded-full bg-tertiary hover:bg-[#8A181A] 
                       transition-colors text-white font-medium text-sm md:text-base 
                       flex items-center justify-center"
          >
            <i className="fas fa-home mr-2"></i> Home
          </Link>
        </div>
      </div>
    </header>
  );
};

export default SecondNavBar;
