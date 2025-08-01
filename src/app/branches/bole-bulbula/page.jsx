"use client";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Back Button */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-[#0A3161] hover:text-[#8A181A] transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Home
          </button>
        </div>
      </div>

      {/* Header Section */}
      <div className="bg-[#0A3161] py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-white mb-3">
            Bole Bulbula Branch
          </h1>
          <p className="text-blue-100 max-w-xl mx-auto">
            Comprehensive healthcare services with modern facilities
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-[#0A3161] mb-8 text-center">
          Our Services
        </h2>

        {/* Compact Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {/* Caesarian section */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-procedures"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Caesarian section
            </h3>
            <p className="text-xs text-gray-600">Cesarean Delivery & Care</p>
          </div>

          {/* Customer Service */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#1C603B]">
            <div className="text-[#1C603B] text-2xl mb-3">
              <i className="fas fa-headset"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Customer Service
            </h3>
            <p className="text-xs text-gray-600">24/7 patient support</p>
          </div>

          {/* Emergency Service */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#8A181A]">
            <div className="text-[#8A181A] text-2xl mb-3">
              <i className="fas fa-first-aid"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Emergency Service
            </h3>
            <p className="text-xs text-gray-600">24/7 emergency care</p>
          </div>

          {/* Inpatient Care */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-bed"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Inpatient Care
            </h3>
            <p className="text-xs text-gray-600">Hospital stays & monitoring</p>
          </div>

          {/* OPD */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#1C603B]">
            <div className="text-[#1C603B] text-2xl mb-3">
              <i className="fas fa-clinic-medical"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">OPD</h3>
            <p className="text-xs text-gray-600">Outpatient consultations</p>
          </div>

          {/* General Internal Medicine */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-stethoscope"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Internal Medicine
            </h3>
            <p className="text-xs text-gray-600">Adult medical care</p>
          </div>

          {/* ICU Services */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#8A181A]">
            <div className="text-[#8A181A] text-2xl mb-3">
              <i className="fas fa-heartbeat"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              ICU Services
            </h3>
            <p className="text-xs text-gray-600">Intensive care unit</p>
          </div>

          {/* Diagnostic Imaging */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#1C603B]">
            <div className="text-[#1C603B] text-2xl mb-3">
              <i className="fas fa-x-ray"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Diagnostic Imaging
            </h3>
            <p className="text-xs text-gray-600">X-ray, CT, MRI scans</p>
          </div>

          {/* Laboratory Services */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-flask"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Laboratory
            </h3>
            <p className="text-xs text-gray-600">Blood tests & analysis</p>
          </div>
          {/* Advanced Ambulance Service */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#8A181A]">
            <div className="text-[#8A181A] text-2xl mb-3">
              <i className="fas fa-ambulance"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#8A181A] mb-2">
              Advanced Ambulance Service
            </h3>
            <p className="text-xs text-gray-600">Critical Care Support</p>
          </div>
          {/* Pharmacy */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#1C603B]">
            <div className="text-[#1C603B] text-2xl mb-3">
              <i className="fas fa-pills"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Pharmacy
            </h3>
            <p className="text-xs text-gray-600">Medications & consultation</p>
          </div>
          {/* Maternity and Children Care Service */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-baby-carriage"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Maternity and Children Care Service
            </h3>
            <p className="text-xs text-gray-600">
              Maternal Delivery & Surgical Care
            </p>
          </div>
          {/* Family Planning */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#1C603B]">
            <div className="text-[#1C603B] text-2xl mb-3">
              <i className="fas fa-users"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Family Planning
            </h3>
            <p className="text-xs text-gray-600">
              Family Planning & Reproductive Care
            </p>
          </div>
          {/* Labor and Delivery */}
          <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center border hover:border-[#0A3161]">
            <div className="text-[#0A3161] text-2xl mb-3">
              <i className="fas fa-baby"></i>
            </div>
            <h3 className="text-sm font-semibold text-[#0A3161] mb-2">
              Labor and Delivery
            </h3>
            <p className="text-xs text-gray-600">Childbirth Support & Care</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white py-12 mt-8">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#0A3161] mb-8 text-center">
            Contact Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#0A3161]/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <a href="https://maps.app.goo.gl/TMnUSwjh6rimVUZ49">
                  <i className="fas fa-map-marker-alt text-[#0A3161]" />
                </a>
              </div>
              <h4 className="font-semibold text-[#0A3161] mb-2">Location</h4>
              <p className="text-sm text-gray-600">
                Bole Bulbula Mariam Mazoria, Addis Ababa, Ethiopia
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#1C603B]/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-phone text-[#1C603B]"></i>
              </div>
              <h4 className="font-semibold text-[#0A3161] mb-2">Phone</h4>
              <p className="text-sm text-gray-600">+250 788 123 456</p>
            </div>
            <div className="text-center">
              <div className="bg-[#8A181A]/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-[#8A181A]"></i>
              </div>
              <h4 className="font-semibold text-[#0A3161] mb-2">Hours</h4>
              <p className="text-sm text-gray-600">
                24/7 Emergency
                <br />
                8AM-6PM Regular
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
