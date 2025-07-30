import React from "react";

const HeroDetails = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-[#0A3161] to-[#1362A1] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2">10+</div>
            <div className="text-lg opacity-90">Years of Excellence</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2">1 Million +</div>
            <div className="text-lg opacity-90">Patients Served</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2">3</div>
            <div className="text-lg opacity-90">Modern Branches</div>
          </div>
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-lg opacity-90">Emergency Care</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroDetails;
