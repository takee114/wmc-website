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
    setIsMobile(window.innerWidth < 768);
  }, []);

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
    <header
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
          className={`md:hidden p-2 focus:outline-none absolute top-4 right-4 z-50 transition-transform duration-150 ${
            menuOpen ? "rotate-180" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div
            className={`w-6 h-6 flex flex-col justify-center items-center ${
              menuOpen ? "rotate-45" : ""
            }`}
          >
            <span
              className={`block h-0.5 rounded-full transition-all duration-150 ${
                scrolled ? "bg-white" : "bg-[#0A3161]"
              } ${menuOpen ? "w-6 translate-y-1" : "w-5"}`}
            />
            <span
              className={`block h-0.5 rounded-full transition-all duration-150 mt-1 ${
                scrolled ? "bg-white" : "bg-[#0A3161]"
              } ${menuOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"}`}
              style={{ marginLeft: menuOpen ? "0" : "auto" }}
            />
            <span
              className={`block h-0.5 rounded-full transition-all duration-150 mt-1 ${
                scrolled ? "bg-white" : "bg-[#0A3161]"
              } ${menuOpen ? "w-6 -translate-y-1" : "w-5"}`}
            />
          </div>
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
            <Link
              href="/careers"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-briefcase text-[#B98C2E]"></i>

              <span>Careers</span>
            </Link>
          

              <button
                onClick={handleDownloadClick}
                className="group flex items-center p-4 rounded-xl transition-all duration-150 transform hover:scale-102 w-full text-left bg-white/10 hover:bg-white/20 text-white"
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
     
      {/* Mobile Navigation */}
<div
  className={`${
    menuOpen ? "flex" : "hidden"
  } md:hidden flex-col items-start space-y-3 text-sm absolute top-full right-0 shadow-lg z-40 px-4 py-4 rounded-xl w-auto bg-[#0A3161]`}
>
  {/* Phone */}
  <Link
    href="tel:6511"
    className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10 bg-[#0A3161] hover:bg-[#1362A1] text-white"
  >
    <i className="fas fa-phone text-[#B98C2E]"></i>
    <span className="font-semibold">6511</span>
  </Link>

  {/* News */}
  <Link
    href="/news"
    className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10 bg-[#0A3161] hover:bg-[#1362A1] text-white"
  >
    <i className="fas fa-newspaper text-[#B98C2E]"></i>
    <span>News & Blog</span>
  </Link>

  {/* CSR */}
  <Link
    href="/csr"
    className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10 bg-[#0A3161] hover:bg-[#1362A1] text-white"
  >
    <i className="fas fa-people-group text-[#B98C2E]"></i>
    <span>CSR</span>
  </Link>
  <Link
    href="/careers"
    className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10 bg-[#0A3161] hover:bg-[#1362A1] text-white"
  >
 <i className="fas fa-briefcase text-[#B98C2E]"></i>

    <span>Careers</span>
  </Link>

  {/* Download */}
    <button
            onClick={handleDownloadClick}
            className="flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg min-w-[200px] h-10 bg-[#0A3161] hover:bg-[#1362A1] text-white"
          >
            <i className="fas fa-download text-[#0A3161]"></i>
            <span>Download App</span>
          </button>
</div>


      </div>
    </header>
  );
};

export default Header;
