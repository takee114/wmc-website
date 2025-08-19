"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect scroll
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  // Detect screen size
  const handleResize = useCallback(() => {
    setIsMobile(window.innerWidth < 768); // md breakpoint
  }, []);

  useEffect(() => {
    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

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

  const handleDownloadClick = () => {
  toast("Available Soon!", {
  style: {
    background: "#0A3161",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "14px",
  },
  icon: "🚀",
  duration: 1000,
});

  };

  // Logo switching logic
  const logoSrc = isMobile
    ? scrolled
      ? "/assets/WhiteFinalLogo.webp"
      : "/assets/FinalLogo.webp"
    : scrolled
    ? "/assets/white_logo.webp"
    : "/assets/colored_logo.webp";

  return (
    <header
      className={`w-full text-white shadow-md backdrop-blur-xl backdrop-saturate-150 z-30 fixed top-0 left-0 transition-all duration-300 ${
        scrolled ? "bg-[#0A3161] shadow-lg" : "bg-white/80"
      }`}
    >
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Logo + Title */}
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={logoSrc}
            alt="Logo"
            className="w-20 h-20 object-contain hover:scale-105 transition-transform duration-300 rounded-lg"
          />
          <div className="hidden md:block">
            <h1
              className={`text-xl font-bold ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            >
              Washington Healthcare
            </h1>
          </div>
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className="md:hidden p-2 focus:outline-none absolute top-4 right-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <i className="fas fa-phone mr-2  text-tertiary"></i>
            <Link href="tel:6511" className={`hover:text-[#28965B] font-bold ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}>
              6511
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/news"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-newspaper  text-tertiary"></i>
              <span>News & Blog</span>
            </Link>
            <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-people-group  text-tertiary"></i>
              <span>CSR</span>
            </Link>
            <Link href="">
              <button
                onClick={handleDownloadClick}
                className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
              >
                <i className="fas fa-download  text-tertiary"></i>
                <span>Download App</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } md:hidden flex-col items-start space-y-3 text-sm absolute top-full right-0 shadow-lg z-40 px-4 py-4 rounded-xl w-auto
          ${scrolled ? "bg-[#0A3161]" : "bg-white/90"}`}
        >
          {/* Phone */}
          <Link
            href="tel:6511"
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10
              ${
                scrolled
                  ? "bg-[#0A3161] hover:bg-[#1362A1] text-white"
                  : "bg-white hover:bg-gray-100 text-[#0A3161] border border-[#0A3161]"
              }`}
          >
            <i
              className={`fas fa-phone  text-tertiary ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            ></i>
            <span className="font-semibold">6511</span>
          </Link>

          {/* News */}
          <Link
            href="/news"
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10
              ${
                scrolled
                  ? "bg-[#0A3161] hover:bg-[#1362A1] text-white"
                  : "bg-white hover:bg-gray-100 text-[#0A3161] border border-[#0A3161]"
              }`}
          >
            <i
              className={`fas fa-newspaper  text-tertiary ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            ></i>
            <span className={` ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}>News & Blog</span>
          </Link>

          {/* CSR */}
          <Link
            href="/csr"
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10
              ${
                scrolled
                  ? "bg-[#0A3161] hover:bg-[#1362A1] text-white"
                  : "bg-white hover:bg-gray-100 text-[#0A3161] border border-[#0A3161]"
              }`}
          >
            <i
              className={`fas fa-people-group  text-tertiary ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            ></i>
            <span className={` ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}>CSR</span>
          </Link>

          {/* Download */}
          <button
            onClick={handleDownloadClick}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10
              ${
                scrolled
                  ? "bg-[#0A3161] hover:bg-[#1362A1] text-white"
                  : "bg-white hover:bg-gray-100 text-[#0A3161] border border-[#0A3161]"
              }`}
          >
            <i
              className={`fas fa-download  text-tertiary ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            ></i>
            <span className={`${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}>Download App</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
