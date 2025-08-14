"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast"; // <-- added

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
        background: "linear-gradient(90deg, #1C603B, #28965B)", // desktop header green gradient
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
      className={`w-full text-white shadow-md backdrop-blur-xl backdrop-saturate-150 z-30 fixed top-0 left-0 transition-all duration-300 ${
        scrolled ? "bg-[#0A3161] shadow-lg" : "bg-transparent"
      }`}
    >
      {/* Toast Container */}
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={
              scrolled
                ? "/assets/WhiteFinalLogo.webp "
                : "/assets/FinalLogo.webp"
            }
            alt="Logo"
            className="w-[7rem] h-[6rem] hover:scale-105 transition-transform duration-300"
          />
          <div className="hidden md:block">
            <h1 className="text-xl font-bold">Washington Healthcare</h1>
          </div>
        </div>

        {/* Hamburger Button - Mobile Only */}
        {/* Hamburger Button - Mobile Only */}
        <button
          className="md:hidden p-2 focus:outline-none absolute top-4 right-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            // X icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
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
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-newspaper"></i>
              <span>News & Blog</span>
            </Link>
            <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-people-group"></i>
              <span>CSR</span>
            </Link>
            <Link href="">
              <button
                onClick={handleDownloadClick} // <-- added toast
                className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
              >
                <i className="fas fa-download"></i>
                <span>Download App</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } md:hidden flex-col items-start space-y-3 text-sm bg-[#0A3161] absolute top-full right-0 shadow-lg z-40 px-4 py-4 rounded-xl w-auto`}
        >
          <Link
            href="tel:6511"
            className="flex items-center space-x-2 bg-[#0A3161] hover:bg-[#1362A1] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg text-white min-w-[200px] h-10"
          >
            <i className="fas fa-phone text-tertiary"></i>
            <span className="font-semibold">6511</span>
          </Link>

          <Link
            href="/news"
            className="flex items-center space-x-2 bg-[#0A3161] hover:bg-[#1362A1] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg text-white min-w-[200px] h-10"
          >
            <i className="fas fa-newspaper text-tertiary"></i>
            <span>News & Blog</span>
          </Link>

          <Link
            href="/csr"
            className="flex items-center space-x-2 bg-[#0A3161] hover:bg-[#1362A1] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg text-white min-w-[200px] h-10"
          >
            <i className="fas fa-people-group text-tertiary"></i>
            <span>CSR</span>
          </Link>

          {/* Mobile Download Button */}
          <button
            onClick={handleDownloadClick}
            className="flex items-center space-x-2 bg-[#0A3161] hover:bg-[#1362A1] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg text-white min-w-[200px] h-10"
          >
            <i className="fas fa-download text-tertiary"></i>
            <span>Download App</span>{" "}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
