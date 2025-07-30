import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url(https://ucarecdn.com/9469038f-2386-47d3-8bce-894b9f6b096e/)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      <div className="relative min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl mx-auto text-center text-white">
          <div className="animate-fadeInUp">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Quality Healthcare for All
            </h2>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-4xl mx-auto leading-relaxed">
              Providing comprehensive medical services across three specialized
              branches, committed to healing, balance, and harmony in patient
              care.
            </p>
            <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
              <button
                onClick={() => setCurrentPage("branches")}
                className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                <i className="fas fa-map-marker-alt mr-2"></i>
                Find Your Branch
              </button>
              <button
                onClick={() => setCurrentPage("doctors")}
                className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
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
