"use client";
import React from "react";
import { useState } from "react";

const Branches = () => {
  const branche = {
    "bole-rwanda": {
      name: "Bole Rwanda",
      services: [
        "Dialysis ",
        "Emergency ",
        "Inpatient Care",
        "Outpatient Department",
        "General Internal Medicine",
        "Intensive Care Unit (ICU)",
        "Diagnostic Imaging",
        "Laboratory Services",
        "Pharmacy",
        "Ambulance service",
        "Obstetrics and Gynecology Services",
        "Patient Rooms",
      ],

      doctors: [
        {
          name: "Dr. Alemayehu Tadesse",
          specialty: "General Surgeon",
          experience: "15 years",
        },
        {
          name: "Dr. Hanan Mohammed",
          specialty: "Internal Medicine",
          experience: "12 years",
        },
        {
          name: "Dr. Bekele Girma",
          specialty: "Emergency Medicine",
          experience: "8 years",
        },
      ],
    },
    "bole-bulbula": {
      name: "Bole Bulbula",
      services: [
        "Caesarian Section",
        "Obstetric Ultrasound",
        "Labor and Delivery",
        "Family Planning",
        "The Outpatient Department (OPD)",
        "Ante Natal Care and Post Natal Service",
        "Cervical Cancer Screening and Pediatric",
        "Maternity and Children Health Care Service",
        "Internal Medicine & MCH Specialty Center",
        "Ambulance Service",
        "Inpatient Care ",
        "Laboratory ",
        "Pharmacy",
      ],
      doctors: [
        {
          name: "Dr. Meron Asefa",
          specialty: "Obstetrician & Gynecologist",
          experience: "18 years",
        },
        {
          name: "Dr. Dawit Haile",
          specialty: "Pediatrician",
          experience: "14 years",
        },
        {
          name: "Dr. Sara Wolde",
          specialty: "Neonatologist",
          experience: "10 years",
        },
      ],
    },
    "gurd-sholla": {
      name: "Gurd Sholla",
      services: [
        "General Medicine",
        "Cardiology",
        "Orthopedics",
        "Physiotherapy",
        "Pharmacy",
      ],
      doctors: [
        {
          name: "Dr. Getachew Molla",
          specialty: "Cardiologist",
          experience: "20 years",
        },
        {
          name: "Dr. Tigist Bekele",
          specialty: "Orthopedic Surgeon",
          experience: "16 years",
        },
        {
          name: "Dr. Yonas Tefera",
          specialty: "General Practitioner",
          experience: "9 years",
        },
      ],
    },
  };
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
          {Object.entries(branche).map(([key, branch], index) => (
            <div
              key={key}
              className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#1362A1] to-[#0A3161] rounded-bl-full opacity-10"></div>
              <div className="relative">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-hospital text-white text-lg"></i>
                  </div>
                  <h4 className="text-2xl font-bold text-[#0A3161]">
                    {branch.name}
                  </h4>
                </div>
                <div className="mb-6">
                  <h5 className="font-semibold mb-3 text-[#A181A] text-lg">
                    Specialties:
                  </h5>
                  <ul className="space-y-2">
                    {branch.services.slice(0, 3).map((service, idx) => (
                      <li key={idx} className="text-gray-700 flex items-center">
                        <i className="fas fa-check-circle text-[#28965B] mr-2"></i>
                        {service}
                      </li>
                    ))}
                    {branch.services.length > 3 && (
                      <li className="text-[#1362A1] font-semibold">
                        +{branch.services.length - 3} more services
                      </li>
                    )}
                  </ul>
                </div>
                <button className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
