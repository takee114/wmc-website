"use client";
import React from "react";
import Link from "next/link";

const Branches = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-4 text-[#0A3161]">
            Our Branches
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three strategically located branches serving the community with
            specialized care
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Bole Rwanda */}
          <div className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1362A1] to-[#0A3161] rounded-bl-full opacity-10"></div>
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-hospital text-white text-lg"></i>
                </div>
                <h4 className="text-2xl font-bold text-[#0A3161]">
                  Bole Rwanda
                </h4>
              </div>
              <div className="mb-6">
                <h5 className="font-semibold mb-3 text-[#A181A] text-lg">
                  Specialties:
                </h5>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Dialysis
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Emergency
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Inpatient Care
                  </li>
                  <li className="text-[#1362A1] font-semibold">
                    +9 more services
                  </li>
                </ul>
              </div>
              <Link href="/branches/boleRwanda">
                <button className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold">
                  Explore Services →
                </button>
              </Link>
            </div>
          </div>

          {/* Bole Bulbula */}
          <div className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1362A1] to-[#0A3161] rounded-bl-full opacity-10"></div>
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-hospital text-white text-lg"></i>
                </div>
                <h4 className="text-2xl font-bold text-[#0A3161]">
                  Bole Bulbula
                </h4>
              </div>
              <div className="mb-6">
                <h5 className="font-semibold mb-3 text-[#A181A] text-lg">
                  Specialties:
                </h5>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Caesarian Section
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Obstetric Ultrasound
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Labor and Delivery
                  </li>
                  <li className="text-[#1362A1] font-semibold">
                    +9 more services
                  </li>
                </ul>
              </div>
              <Link href="/branches/boleBulbula">
                <button className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold">
                  Explore Services →
                </button>
              </Link>
            </div>
          </div>

          {/* Gurd Sholla */}
          <div className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1362A1] to-[#0A3161] rounded-bl-full opacity-10"></div>
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mr-4">
                  <i className="fas fa-hospital text-white text-lg"></i>
                </div>
                <h4 className="text-2xl font-bold text-[#0A3161]">
                  Gurd Sholla
                </h4>
              </div>
              <div className="mb-6">
                <h5 className="font-semibold mb-3 text-[#A181A] text-lg">
                  Specialties:
                </h5>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    General Medicine
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Cardiology
                  </li>
                  <li className="text-gray-700 flex items-center">
                    <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                    Orthopedics
                  </li>
                  <li className="text-[#1362A1] font-semibold">
                    +2 more services
                  </li>
                </ul>
              </div>
              <Link href="/branches/gurdSholla">
                <button className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold">
                  Explore Services →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Branches;
