import Link from "next/link";
import { useEffect, useState, useCallback } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 50;
    setScrolled(isScrolled);
  }, []);

  useEffect(() => {
    // Throttle scroll events for better performance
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

  return (
    <header
      className={`w-full text-white py-4 px-4 z-30 fixed top-0 left-0 transition-all duration-300 ${
        scrolled ? "bg-[#0A3161] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={scrolled ? "/assets/logo.webp" : "/assets/FinalLogo.png"}
            alt="Logo"
            className="w-16 h-16 hover:scale-105 transition-transform duration-300"
          />
          <div className="hidden md:block">
            <h1 className="text-xl font-bold">Washington Healthcare</h1>
          </div>
        </div>

        {/* Hamburger Button - Mobile Only */}
        <button
          className="md:hidden p-2 focus:outline-none absolute top-4 right-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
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
<<<<<<< HEAD
             <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
            >
           <i className="fas fa-people-group"></i>


=======
            <Link
              href="/csr"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-people-group"></i>
>>>>>>> 2b9db1723f920a70c940e30c1efa945dac4395e1
              <span>CSR</span>
            </Link>
            <Link href="">
              <button className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg">
                Download App
              </button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } md:hidden flex-col items-end space-y-4 text-sm bg-[#235a92] absolute top-full right-0 w-64 shadow-lg z-40 px-6 py-4 rounded-xl`}
        >
          <div className="flex items-center space-x-2">
            <i className="fas fa-phone mr-2 text-[#28965B]"></i>
            <Link
              href="tel:6511"
              className="hover:text-[#28965B] font-semibold"
            >
              6511
            </Link>
          </div>
          <div className="flex flex-col space-y-4">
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
              <button className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg">
                Download App
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
