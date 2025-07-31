"use client";
import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function MainComponent() {
  const [selectedSpecialties, setSelectedSpecialties] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch doctors from API
  useEffect(() => {
    async function fetchDoctors() {
      setLoading(true);
      try {
        const res = await fetch(
          "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
        );
        const data = await res.json();
        setDoctors(data);
      } catch (error) {
        setDoctors([]);
      }
      setLoading(false);
    }
    fetchDoctors();
  }, []);

  // Get unique specialties from doctors
  const specialties = Array.from(
    new Set(doctors.map((doc) => doc.specialityTitle?.trim()).filter(Boolean))
  );

  const handleSpecialtyChange = (specialty) => {
    setSelectedSpecialties((prev) =>
      prev.includes(specialty)
        ? prev.filter((s) => s !== specialty)
        : [...prev, specialty]
    );
  };

  // Filter and sort doctors
  const filteredDoctors = doctors
    .filter((doctor) => {
      const matchesSpecialty =
        selectedSpecialties.length === 0 ||
        selectedSpecialties.includes(doctor.specialityTitle?.trim());
      const matchesSearch =
        doctor.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.doctorDepartment
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        doctor.specialityTitle
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());
      return matchesSpecialty && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.doctorName.localeCompare(b.doctorName);
        default:
          return 0;
      }
    });

  return (
    <>
      <header className="w-full bg-[#0A3161] shadow-lg text-white py-4 px-4 z-30 sticky  top-0 left-0 transition-all duration-300 ">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <img
              src="/assets/logo.webp"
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-white shadow-lg border-b-4 border-[#0A3161]">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-[#0A3161] mb-4">
                Our Expert Doctors
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect with world-class medical professionals who are dedicated
                to your health and well-being
              </p>
            </div>
            <div className="mt-8 flex justify-center max-w-4xl mx-auto">
              <div className="w-full md:w-2/3 relative">
                <input
                  type="text"
                  placeholder="Search doctors by Name or Specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] shadow-sm transition-all"
                />
                <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-[#B98e2E]"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Sidebar - Specialties Filter */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4 border-t-4 border-[#0A3161]">
                <h2 className="text-2xl font-bold text-[#0A3161] mb-6 flex items-center">
                  <i className="fas fa-filter mr-3 text-[#1C603B]"></i>
                  Filter by Specialty
                </h2>
                <div className="space-y-2">
                  {specialties.map((specialty) => (
                    <label
                      key={specialty}
                      className="flex items-center cursor-pointer hover:bg-[#0A3161]/5 p-3 rounded-lg transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSpecialties.includes(specialty)}
                        onChange={() => handleSpecialtyChange(specialty)}
                        className="w-5 h-5 text-[#0A3161] border-2 border-gray-300 rounded focus:ring-[#0A3161] focus:ring-2"
                      />
                      <span className="ml-3 text-gray-700 group-hover:text-[#0A3161] font-medium">
                        {specialty}
                      </span>
                    </label>
                  ))}
                </div>
                {selectedSpecialties.length > 0 && (
                  <button
                    onClick={() => setSelectedSpecialties([])}
                    className="mt-6 w-full bg-[#8A181A] hover:bg-[#8A181A]/90 text-white py-3 px-4 rounded-lg transition-all duration-200 font-semibold"
                  >
                    <i className="fas fa-times mr-2"></i>
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
            {/* Right Content - Doctors Grid */}
            <div className="lg:w-3/4">
              {loading ? (
                <div className="text-center py-16">
                  <span className="text-2xl text-[#0A3161] font-bold">
                    Loading doctors...
                  </span>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-[#1C603B]"
                    >
                      <div className="p-6">
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="relative">
                            <img
                              src={
                                doctor.picture
                                  ? doctor.picture
                                  : `https://appointment.whethiopia.com/images/${doctor.id}.png`
                              }
                              alt={doctor.doctorName}
                              className="w-24 h-24 rounded-full object-cover border-4 border-[#0A3161]/20"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-[#0A3161] mb-1">
                              {doctor.doctorName}
                            </h3>
                            <p className="text-[#1C603B] font-semibold text-lg mb-2">
                              {doctor.specialityTitle ||
                                doctor.doctorDepartment}
                            </p>
                            <p className="text-gray-600 text-sm mb-1">
                              <i className="fas fa-building mr-2 text-[#0A3161]"></i>
                              {doctor.doctorDepartment}
                            </p>
                            {/* <p className="text-gray-600 text-sm mb-1">
                              <i className="fas fa-clock mr-2 text-[#0A3161]"></i>
                              {doctor.doctorExperience
                                ? `${doctor.doctorExperience} years experience`
                                : "Experience info not available"}
                            </p> */}
                          </div>
                        </div>
                        <div className="mb-4 p-3 bg-[#1C603B]/10 rounded-lg border border-[#B98e2E]">
                          <div className="flex flex-wrap gap-2 items-center">
                            <i className="fas fa-calendar-check text-[#B98e2E] text-lg"></i>
                            {[
                              "monday",
                              "tuesday",
                              "wednesday",
                              "thursday",
                              "friday",
                              "saturday",
                              "sunday",
                            ]
                              .filter(
                                (day) =>
                                  doctor[day] === "1" || doctor[day] === "2"
                              )
                              .map((day) => {
                                const start =
                                  doctor[
                                    `availableStartTime${capitalize(day)}`
                                  ];
                                const end =
                                  doctor[`availableEndTime${capitalize(day)}`];
                                return (
                                  <span
                                    key={day}
                                    className="px-2 py-1 rounded bg-[#B98e2E]/10 border border-[#B98e2E] text-[#B98e2E] text-xs font-medium"
                                  >
                                    {capitalize(day).slice(0, 3)}: {start} -{" "}
                                    {end}
                                  </span>
                                );
                              })}
                          </div>
                        </div>
                        <div className="flex space-x-3">
                          <button
                            className="flex-1 bg-[#0A3161] hover:bg-[#0A3161]/90 text-white py-3 px-4 rounded-lg transition-all duration-200 font-semibold"
                            onClick={() =>
                              window.open(
                                `https://appointment.whethiopia.com/appointment/${doctor.id}`,
                                "_blank"
                              )
                            }
                          >
                            <i className="fas fa-calendar-plus mr-2"></i>
                            Book Appointment
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {filteredDoctors.length === 0 && !loading && (
                <div className="text-center py-16 bg-white rounded-xl shadow-lg border-t-4 border-[#0A3161]">
                  <div className="text-[#0A3161]/40 text-8xl mb-6">
                    <i className="fas fa-user-md"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A3161] mb-4">
                    No doctors found
                  </h3>
                  <p className="text-gray-600 text-lg mb-6">
                    Try adjusting your search terms or specialty filters to see
                    more results.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSpecialties([]);
                      setSearchTerm("");
                    }}
                    className="bg-[#0A3161] hover:bg-[#0A3161]/90 text-white py-3 px-6 rounded-lg transition-colors font-semibold"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// Helper to capitalize day names
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default MainComponent;
