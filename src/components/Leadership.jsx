import React from "react";

const Leadership = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-4 text-[#0A3161]">
            Our Leadership
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the experienced professionals guiding our medical center
            towards excellence
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-12 border-l-4 border-[#A181A] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#A181A]/10 to-[#8A181A]/10 rounded-bl-full"></div>
          <div className="relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="text-3xl font-bold text-[#0A3161] mb-6">
                  Experienced Leadership Team
                </h4>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  Our leadership team brings decades of combined experience in
                  healthcare management, medical excellence, and operational
                  efficiency. From our CEO to our department managers, each
                  leader is committed to delivering the highest standards of
                  patient care.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#A181A] mb-2">
                      25+
                    </div>
                    <div className="text-sm text-gray-600">
                      Years CEO Experience
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#1C603B] mb-2">
                      20+
                    </div>
                    <div className="text-sm text-gray-600">
                      Years Medical Director
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentPage("management")}
                  className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] text-white px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg"
                >
                  <i className="fas fa-users mr-2"></i>
                  Meet Our Team
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-[#0A3161]/5 to-[#1362A1]/5 p-6 rounded-xl text-center border-l-4 border-[#0A3161]">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#0A3161] to-[#1362A1] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-user-tie text-white text-2xl"></i>
                  </div>
                  <h5 className="font-bold text-[#0A3161] mb-2">CEO</h5>
                  <p className="text-sm text-gray-600">Strategic Leadership</p>
                </div>
                <div className="bg-gradient-to-r from-[#1C603B]/5 to-[#28965B]/5 p-6 rounded-xl text-center border-l-4 border-[#1C603B]">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-user-md text-white text-2xl"></i>
                  </div>
                  <h5 className="font-bold text-[#1C603B] mb-2">
                    Medical Director
                  </h5>
                  <p className="text-sm text-gray-600">Clinical Excellence</p>
                </div>
                <div className="bg-gradient-to-r from-[#A181A]/5 to-[#8A181A]/5 p-6 rounded-xl text-center border-l-4 border-[#A181A]">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#A181A] to-[#8A181A] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-cogs text-white text-2xl"></i>
                  </div>
                  <h5 className="font-bold text-[#A181A] mb-2">Operations</h5>
                  <p className="text-sm text-gray-600">Daily Management</p>
                </div>
                <div className="bg-gradient-to-r from-[#1362A1]/5 to-[#0A3161]/5 p-6 rounded-xl text-center border-l-4 border-[#1362A1]">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#1362A1] to-[#0A3161] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-chart-line text-white text-2xl"></i>
                  </div>
                  <h5 className="font-bold text-[#1362A1] mb-2">Quality</h5>
                  <p className="text-sm text-gray-600">Standards & Safety</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
