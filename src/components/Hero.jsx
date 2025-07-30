import React, { useState, useRef } from "react";

const Hero = () => {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  return (
    <section className="relative min-h-screen bg-cover bg-center bg-no-repeat">
      <header className="bg-ref-500 bg-opacity-0 text-white py-4 px-4  z-10 sticky top-0">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <img
              src="/assets/logo.webp"
              alt="Logo"
              className="w-14 h-13 md:w-16 md:h-16 hover:scale-105 transition-transform duration-300"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold">Washington Healthcare</h1>
              <p className="text-sm opacity-90"></p>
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
      {/* Placeholder image while video loads */}
      <img
        src="https://res.cloudinary.com/do7zynrhs/image/upload/v1753882223/heroImg_wsswkx.jpg"
        alt="Loading background"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${
          videoReady ? "opacity-0" : "opacity-100"
        }`}
        style={{ pointerEvents: "none" }}
      />
      {/* Video background */}
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
        src="https://res.cloudinary.com/do7zynrhs/video/upload/v1753882995/video_2025-07-30_16-42-53_fjgigs.mp4"
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setVideoReady(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      <div className="relative min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center text-white">
          <div className="animate-fadeInUp">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              <i> Leaders and Partners in Healthcare </i>
            </h2>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-4xl mx-auto leading-relaxed">
              Providing comprehensive medical services across three specialized
              branches, committed to healing, balance, and harmony in patient
              care.
            </p>
            <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
              {/* Remove setCurrentPage if not defined */}
              <button className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <i className="fas fa-map-marker-alt mr-2"></i>
                Find Your Branch
              </button>
              <button className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <i className="fas fa-user-md mr-2"></i>
                Our Doctors
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
