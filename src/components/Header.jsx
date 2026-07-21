"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const headerRef = useRef(null);
  // Detect scroll
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  // Detect screen size
  const handleResize = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);
const handleCloseMenu = useCallback(() => {
    if (isMobile && menuOpen) {
      setMenuOpen(false);
    }
  }, [isMobile, menuOpen]);
  
  useEffect(() => {
    handleResize();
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
  // 🔥 Close menu on scroll/touch outside of header
  useEffect(() => {
    if (!menuOpen || !isMobile) return;

    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleCloseMenu, { passive: true });
    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("touchstart", handleOutsideClick);

    return () => {
      window.removeEventListener("scroll", handleCloseMenu);
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [menuOpen, isMobile, handleCloseMenu]);

  const handleDownloadClick = () => {
    toast("Available Soon!", {
      style: {
        background: "linear-gradient(90deg, #B98C2E, #0A3161)",
        color: "#FFFFFF",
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
    <header    ref={headerRef}
      className={`w-full text-white shadow-md backdrop-blur-xl backdrop-saturate-150 z-30 fixed top-0 left-0 transition-all duration-200 ${
        scrolled ? "bg-[#0A3161] shadow-lg" : "bg-white"
      }`}
    >
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Logo + Title */}
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={logoSrc}
            alt="Logo"
            className="md:w-20 md:h-20 w-24 h-20 object-contain hover:scale-105 transition-transform duration-150 rounded-lg"
          />
          <div className="hidden md:block">
            <h1
              className={`text-xl font-bold transition-colors duration-200 ${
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
      stroke={scrolled ? "#ffffff" : "#0A3161"} // Dynamic color
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke={scrolled ? "#ffffff" : "#0A3161"} // Dynamic color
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
            <i className="fas fa-phone mr-2 text-tertiary" />
            <Link
              href="tel:6511"
              className={`hover:text-[#28965B] font-bold transition-colors duration-150 ${
                scrolled ? "text-white" : "text-[#0A3161]"
              }`}
            >
              6511
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/news"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-150 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-newspaper text-tertiary" />
              <span>News & Blog</span>
            </Link>
            <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-150 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-people-group text-tertiary" />
              <span>CSR</span>
            </Link>

            <a
              href="https://career.whcethiopia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-150 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-briefcase text-tertiary" />
              <span>Careers</span>
            </a>

            <button
              onClick={handleDownloadClick}
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-150 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-download text-tertiary" />
              <span>Download App</span>
            </button>
          </div>
        </div>

        {/* Optimized Mobile Menu */}
        <div
          className={`md:hidden absolute top-full right-0 z-40 w-80 transition-all duration-200 ease-out transform ${
            menuOpen
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-full pointer-events-none"
          }`}
        >
          <div
            className="backdrop-blur-xl rounded-l-3xl p-6 shadow-xl border-l border-t border-b border-white/10"
            style={{
              background: "rgba(10, 49, 97, 0.95)",
            }}
          >
            {/* Simplified decorative elements */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#B98C2E]/10 rounded-full blur-lg" />
            <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#28965B]/10 rounded-full blur-lg" />

            {/* Menu Items */}
          <div className="space-y-3">
  {/* Phone */}
  <Link
    href="tel:6511"
    className="group flex items-center w-full px-4 py-3 rounded-xl transition-all duration-150 transform hover:scale-102 bg-white/10 hover:bg-white/20 text-white"
  >
    <div className="w-10 h-10 rounded-lg flex items-center justify-center mr-4 bg-[#B98C2E] transition-transform duration-150 group-hover:scale-110">
      <i className="fas fa-phone text-white" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-sm">Call Us</h4>
      <p className="text-xs text-gray-300">6511</p>
    </div>
  </Link>

  {/* News */}
  <Link
    href="/news"
    className="group flex items-center w-full px-4 py-3 rounded-xl transition-all duration-150 transform hover:scale-102 bg-white/10 hover:bg-white/20 text-white"
  >
    <div className="w-10 h-10 rounded-lg bg-[#28965B] flex items-center justify-center mr-4 transition-transform duration-150 group-hover:scale-110">
      <i className="fas fa-newspaper text-white" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-sm">News & Blog</h4>
      <p className="text-xs text-gray-300">Latest updates</p>
    </div>
  </Link>

  {/* CSR */}
  <Link
    href="/csr"
    className="group flex items-center w-full px-4 py-3 rounded-xl transition-all duration-150 transform hover:scale-102 bg-white/10 hover:bg-white/20 text-white"
  >
    <div className="w-10 h-10 rounded-lg bg-[#28965B] flex items-center justify-center mr-4 transition-transform duration-150 group-hover:scale-110">
      <i className="fas fa-people-group text-white" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-sm">CSR</h4>
      <p className="text-xs text-gray-300">Social responsibility</p>
    </div>
  </Link>

  {/* Careers */}
  <a
    href="https://career.whcethiopia.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center w-full px-4 py-3 rounded-xl transition-all duration-150 transform hover:scale-102 bg-white/10 hover:bg-white/20 text-white"
  >
    <div className="w-10 h-10 rounded-lg bg-[#28965B] flex items-center justify-center mr-4 transition-transform duration-150 group-hover:scale-110">
      <i className="fas fa-briefcase text-white" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-sm">Careers</h4>
      <p className="text-xs text-gray-300">Join our team</p>
    </div>
  </a>

  {/* Download */}
  <button
    onClick={handleDownloadClick}
    className="group flex items-center w-full px-4 py-3 rounded-xl transition-all duration-150 transform hover:scale-102 text-left bg-white/10 hover:bg-white/20 text-white"
  >
    <div className="w-10 h-10 rounded-lg flex items-center justify-center mr-4 bg-[#B98C2E] transition-transform duration-150 group-hover:scale-110">
      <i className="fas fa-download text-white" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-sm">Download App</h4>
      <p className="text-xs text-gray-300">Get our mobile app</p>
    </div>
  </button>
</div>
</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
