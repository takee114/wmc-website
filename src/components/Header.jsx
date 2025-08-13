"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 50;
    setScrolled(isScrolled);
  }, []);

  useEffect(() => {
    let ticking = false;

    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledScroll);
  }, [handleScroll]);

  // Toast handler for Download buttons
  const handleDownloadClick = () => {
    toast("Available Soon!", {
      style: {
        background:
          "linear-gradient(135deg, #1C603B 0%, #28965B 50%, #34A65F 100%)",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "14px",
      },
      icon: "🚀",
      duration: 1000,
    });
  };

  return (
    <header
      className={`w-full text-white shadow-md backdrop-blur-sm z-30 fixed top-0 left-0 transition-all duration-300 ${
        scrolled ? "shadow-lg" : "bg-transparent"
      }`}
      style={{
        background: scrolled
          ? "linear-gradient(to bottom, #1d5599ff 0%, #1d5599ff 15%,  #FFFFFF 98%, #1d5599ff 100%)"
          : "transparent",
      }}
    >
      {/* Toast Container */}
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={
              scrolled
                ? "/assets/FinalLogo.webp "
                : "/assets/WhiteFinalLogo.webp"
            }
            alt="Logo"
            className="w-[7rem] h-[6rem] hover:scale-105 transition-transform duration-300"
          />
          <div className="hidden md:block">
            <h1 className="text-xl font-bold">Washington Healthcare</h1>
          </div>
        </div>

        {/* Simple 3-Line Hamburger - No Background */}
        <button
          className="md:hidden p-3 focus:outline-none absolute top-5 right-4 group"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {/* Just 3 Lines - No Container */}
          <div className="w-6 h-5 flex flex-col justify-between">
            {/* Top Line */}
            <span
              className={`block h-0.5 w-6 bg-white rounded-full transform transition-all duration-300 ease-in-out origin-center ${
                menuOpen
                  ? "rotate-45 translate-y-2"
                  : "rotate-0 translate-y-0 group-hover:bg-[#28965B]"
              }`}
            ></span>

            {/* Middle Line */}
            <span
              className={`block h-0.5 w-6 bg-white rounded-full transform transition-all duration-200 ease-in-out ${
                menuOpen
                  ? "opacity-0 scale-x-0"
                  : "opacity-100 scale-x-100 group-hover:bg-[#28965B]"
              }`}
            ></span>

            {/* Bottom Line */}
            <span
              className={`block h-0.5 w-6 bg-white rounded-full transform transition-all duration-300 ease-in-out origin-center ${
                menuOpen
                  ? "-rotate-45 -translate-y-2"
                  : "rotate-0 translate-y-0 group-hover:bg-[#28965B]"
              }`}
            ></span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <i className="fas fa-phone mr-2 text-[#28965B]"></i>
            <Link
              href="tel:6511"
              className="hover:text-[#28965B] font-semibold"
            >
              6511
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/news"
              className="bg-gradient-to-r from-[#1C603B] via-[#246B4A] to-[#28965B] hover:from-[#28965B] hover:via-[#246B4A] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-500 hover:scale-105 shadow-lg flex items-center space-x-2 bg-blend-overlay"
            >
              <i className="fas fa-newspaper"></i>
              <span>News & Blog</span>
            </Link>
            <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] via-[#246B4A] to-[#28965B] hover:from-[#28965B] hover:via-[#246B4A] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-500 hover:scale-105 shadow-lg flex items-center space-x-2 bg-blend-overlay"
            >
              <i className="fas fa-people-group"></i>
              <span>CSR</span>
            </Link>

            {/* Unique Download Button */}
            <div className="relative group">
              {/* Animated background glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#A181A] via-[#C13333] to-[#8A181A] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse"></div>

              <Link href="">
                <button
                  onClick={handleDownloadClick}
                  className="relative bg-gradient-to-r from-[#A181A] via-[#B52D2D] to-[#8A181A] hover:from-[#8A181A] hover:via-[#B52D2D] hover:to-[#A181A] px-6 py-2 rounded-full transition-all duration-500 hover:scale-110 shadow-2xl border border-white/20 backdrop-blur-sm bg-blend-overlay group overflow-hidden"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>

                  <div className="relative flex items-center space-x-2">
                    <i className="fas fa-download group-hover:animate-bounce"></i>
                    <span className="font-semibold">Download App</span>
                  </div>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Solid Mobile Navigation - No Transparency */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } md:hidden flex-col items-start space-y-4 text-sm absolute top-full right-4 shadow-2xl z-40 px-6 py-6 rounded-2xl w-64 bg-gray-800 border-2 border-gray-600 mt-2`}
        >
          <Link
            href="tel:6511"
            className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg text-white w-full border border-gray-600"
          >
            <i className="fas fa-phone text-[#28965B] text-lg"></i>
            <span className="font-semibold">Call 6511</span>
          </Link>

          <Link
            href="/news"
            className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg text-white w-full border border-gray-600"
          >
            <i className="fas fa-newspaper text-[#28965B] text-lg"></i>
            <span>News & Blog</span>
          </Link>

          <Link
            href="/csr"
            className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg text-white w-full border border-gray-600"
          >
            <i className="fas fa-people-group text-[#28965B] text-lg"></i>
            <span>CSR</span>
          </Link>

          {/* Mobile Download Button - Solid Design */}
          <div className="relative group w-full">
            <button
              onClick={handleDownloadClick}
              className="relative flex items-center space-x-3 bg-gradient-to-r from-[#1C603B] via-[#246B4A] to-[#28965B] hover:from-[#28965B] hover:via-[#246B4A] hover:to-[#1C603B] px-4 py-3 rounded-xl transition-all duration-500 hover:scale-105 shadow-lg text-white w-full border-2 border-[#28965B] overflow-hidden"
            >
              {/* Mobile shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>

              <div className="relative flex items-center space-x-3 w-full">
                <i className="fas fa-download text-lg group-hover:animate-pulse"></i>
                <span>Download App</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
