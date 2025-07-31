import React, { useEffect, useState } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // Change 50 to your preferred threshold
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full text-white py-4 px-4 z-30 fixed top-0 left-0 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A3161] shadow-lg"
          : "bg-transparent  bg-gradient-to-b from-black/30 via-black/10 to-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4 mb-2 md:mb-0">
          <img
            src={scrolled ? "/assets/logo.webp" : "/assets/logo.webp"}
            alt="Logo"
            className="w-14 h-13 md:w-16 md:h-16 hover:scale-105 transition-transform duration-300"
          />
          <div className="hidden md:block">
            <h1 className="text-xl font-bold">Washington Healthcare</h1>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
          <div className="flex flex-col md:flex-row space-y-1 md:space-y-0 md:space-x-6">
            <div className="flex items-center space-x-2">
              <i className="fas fa-phone text-red-400"></i>
              <span>Info: 6511</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/news"
              className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <i className="fas fa-newspaper"></i>
              <span>News & Blog</span>
            </a>
            <button className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
