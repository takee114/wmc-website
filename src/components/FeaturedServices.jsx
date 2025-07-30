import React from "react";

const FeaturedServices = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-4 text-[#0A3161]">
            Quick Access
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access our essential services quickly and efficiently
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#A181A]">
            <div className="w-16 h-16 bg-gradient-to-r from-[#A181A] to-[#8A181A] rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-ambulance text-white text-2xl"></i>
            </div>
            <h4 className="font-bold text-[#0A3161] mb-3 text-lg">
              Emergency Care
            </h4>
            <p className="text-gray-600 mb-4 leading-relaxed">
              24/7 Emergency services available with immediate response
            </p>
            <p className="text-[#A181A] font-bold text-lg">6511</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#1C603B]">
            <div className="w-16 h-16 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-calendar-check text-white text-2xl"></i>
            </div>
            <h4 className="font-bold text-[#0A3161] mb-3 text-lg">
              Appointments
            </h4>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Schedule your visit online with our specialists
            </p>
            <button
              onClick={() => setShowAppointmentForm(true)}
              className="text-[#1C603B] font-bold hover:underline transition-all duration-300 hover:text-[#28965B]"
            >
              Book Now →
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#1362A1]">
            <div className="w-16 h-16 bg-gradient-to-r from-[#1362A1] to-[#0A3161] rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-flask text-white text-2xl"></i>
            </div>
            <h4 className="font-bold text-[#0A3161] mb-3 text-lg">
              Lab Results
            </h4>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Access your test results securely online
            </p>
            <button className="text-[#1362A1] font-bold hover:underline transition-all duration-300 hover:text-[#0A3161]">
              View Results →
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#28965B]">
            <div className="w-16 h-16 bg-gradient-to-r from-[#28965B] to-[#1C603B] rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-pills text-white text-2xl"></i>
            </div>
            <h4 className="font-bold text-[#0A3161] mb-3 text-lg">Pharmacy</h4>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Prescription refills and medication management
            </p>
            <button className="text-[#28965B] font-bold hover:underline transition-all duration-300 hover:text-[#1C603B]">
              Order Refill →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
