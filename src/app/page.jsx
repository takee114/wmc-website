"use client";

import React from "react";
import { useState } from "react";
import Branches from "@/components/branches";
import HeroDetails from "@/components/HeroDetails";
import FeaturedServices from "@/components/FeaturedServices";
import Leadership from "@/components/Leadership";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Chatbot from "@/components/Chatbot";
import AboutUs from "@/components/AboutUs";
function MainComponent() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);

  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [appointmentData, setAppointmentData] = useState({
    name: "",
    phone: "",
    email: "",
    branch: "",
    service: "",
    doctor: "",
    date: "",
    time: "",
    message: "",
  });

  const branches = {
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

  const getEducationForDoctor = (name) => {
    const educations = {
      "Dr. Alemayehu Tadesse":
        "MD from Addis Ababa University, Fellowship in General Surgery from Johns Hopkins",
      "Dr. Hanan Mohammed":
        "MD from Ethiopian Medical University, Residency at Black Lion Hospital",
      "Dr. Bekele Girma":
        "MD from Jimma University, Emergency Medicine Residency at Tikur Anbessa Hospital",
      "Dr. Meron Asefa":
        "MD from Addis Ababa University, OB/GYN Residency at Stanford University",
      "Dr. Dawit Haile":
        "MD from Ethiopian Medical University, Pediatrics Residency at Boston Children's Hospital",
      "Dr. Sara Wolde":
        "MD from Jimma University, Neonatology Fellowship at Children's Hospital of Philadelphia",
      "Dr. Getachew Molla":
        "MD from Addis Ababa University, Cardiology Fellowship at Mayo Clinic",
      "Dr. Tigist Bekele":
        "MD from Ethiopian Medical University, Orthopedic Surgery Residency at Johns Hopkins",
      "Dr. Yonas Tefera":
        "MD from Jimma University, Internal Medicine Residency at Tikur Anbessa Hospital",
    };
    return educations[name] || "Medical degree with specialized training";
  };

  const getBioForDoctor = (name) => {
    const bios = {
      "Dr. Alemayehu Tadesse":
        "Dr. Alemayehu Tadesse is a highly experienced general surgeon with over 15 years of practice. He specializes in minimally invasive surgical techniques and has performed over 2,000 successful surgeries. He is known for his compassionate patient care and innovative surgical approaches.",
      "Dr. Hanan Mohammed":
        "Dr. Hanan Mohammed is an internal medicine specialist with extensive experience in diagnosing and treating complex medical conditions. She has a special interest in diabetes management and cardiovascular health, having treated over 5,000 patients.",
      "Dr. Bekele Girma":
        "Dr. Bekele Girma is an emergency medicine physician who has handled thousands of critical cases. He is trained in advanced life support and trauma care, with special expertise in emergency surgical procedures and critical care management.",
      "Dr. Meron Asefa":
        "Dr. Meron Asefa is a leading obstetrician and gynecologist with 18 years of experience. She has successfully delivered over 3,000 babies and specializes in high-risk pregnancies. She is passionate about women's health and reproductive care.",
      "Dr. Dawit Haile":
        "Dr. Dawit Haile is a dedicated pediatrician who has cared for thousands of children. He specializes in childhood development, pediatric infections, and vaccination programs. He is known for his gentle approach with children and comprehensive family care.",
      "Dr. Sara Wolde":
        "Dr. Sara Wolde is a neonatology specialist focusing on the care of newborn infants, especially those born prematurely or with medical complications. She has saved hundreds of newborn lives and is an expert in neonatal intensive care.",
      "Dr. Getachew Molla":
        "Dr. Getachew Molla is a renowned cardiologist with 20 years of experience treating heart conditions. He has performed over 1,500 cardiac procedures and specializes in interventional cardiology and heart disease prevention.",
      "Dr. Tigist Bekele":
        "Dr. Tigist Bekele is an orthopedic surgeon specializing in joint replacement, sports medicine, and trauma surgery. She has performed over 1,200 orthopedic surgeries and is known for her expertise in minimally invasive techniques.",
      "Dr. Yonas Tefera":
        "Dr. Yonas Tefera is a general medicine practitioner with a holistic approach to healthcare. He focuses on preventive medicine and has extensive experience in managing chronic conditions and providing comprehensive primary care.",
    };
    return (
      bios[name] ||
      "An experienced medical professional dedicated to providing quality healthcare."
    );
  };

  const getLanguagesForDoctor = (name) => {
    const languages = {
      "Dr. Alemayehu Tadesse": ["English", "Amharic", "Oromo"],
      "Dr. Hanan Mohammed": ["English", "Amharic", "Arabic"],
      "Dr. Bekele Girma": ["English", "Amharic"],
      "Dr. Meron Asefa": ["English", "Amharic", "French"],
      "Dr. Dawit Haile": ["English", "Amharic", "Tigrigna"],
      "Dr. Sara Wolde": ["English", "Amharic"],
      "Dr. Getachew Molla": ["English", "Amharic"],
      "Dr. Tigist Bekele": ["English", "Amharic"],
      "Dr. Yonas Tefera": ["English", "Amharic", "Oromo"],
    };
    return languages[name] || ["English", "Amharic"];
  };

  const getCertificationsForDoctor = (name) => {
    const certifications = {
      "Dr. Alemayehu Tadesse": [
        "Board Certified General Surgeon",
        "Advanced Laparoscopic Surgery Certificate",
      ],
      "Dr. Hanan Mohammed": [
        "Board Certified Internal Medicine",
        "Diabetes Management Specialist",
      ],
      "Dr. Bekele Girma": [
        "Board Certified Emergency Medicine",
        "Advanced Trauma Life Support (ATLS)",
      ],
      "Dr. Meron Asefa": [
        "Board Certified OB/GYN",
        "Maternal-Fetal Medicine Specialist",
      ],
      "Dr. Dawit Haile": [
        "Board Certified Pediatrics",
        "Pediatric Advanced Life Support (PALS)",
      ],
      "Dr. Sara Wolde": [
        "Board Certified Neonatology",
        "Neonatal Resuscitation Program (NRP)",
      ],
      "Dr. Getachew Molla": [
        "Board Certified Cardiology",
        "Interventional Cardiology Specialist",
      ],
      "Dr. Tigist Bekele": [
        "Board Certified Orthopedic Surgery",
        "Sports Medicine Specialist",
      ],
      "Dr. Yonas Tefera": [
        "Board Certified Internal Medicine",
        "Preventive Medicine Certificate",
      ],
    };
    return certifications[name] || ["Board Certified Physician"];
  };

  const getAllSpecialties = () => {
    const specialties = {};
    Object.values(branches).forEach((branch) => {
      branch.doctors.forEach((doctor) => {
        if (!specialties[doctor.specialty]) {
          specialties[doctor.specialty] = [];
        }
        specialties[doctor.specialty].push({
          ...doctor,
          id: doctor.name.toLowerCase().replace(/\s+/g, "-").replace(/\./g, ""),
          education: getEducationForDoctor(doctor.name),
          bio: getBioForDoctor(doctor.name),
          languages: getLanguagesForDoctor(doctor.name),
          certifications: getCertificationsForDoctor(doctor.name),
          branch: branch.name,
        });
      });
    });
    return specialties;
  };

  const specialties = getAllSpecialties();

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    alert(
      "Appointment request submitted! We will contact you within 24 hours to confirm."
    );
    setShowAppointmentForm(false);
    setAppointmentData({
      name: "",
      phone: "",
      email: "",
      branch: "",
      service: "",
      doctor: "",
      date: "",
      time: "",
      message: "",
    });
  };

  const renderAppointmentForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-[#0A3161]">Book Appointment</h3>
          <button
            onClick={() => setShowAppointmentForm(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleAppointmentSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={appointmentData.name}
              onChange={(e) =>
                setAppointmentData({ ...appointmentData, name: e.target.value })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={appointmentData.phone}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  phone: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={appointmentData.email}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  email: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Branch *</label>
            <select
              name="branch"
              required
              value={appointmentData.branch}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  branch: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select Branch</option>
              <option value="bole-rwanda">Bole Rwanda</option>
              <option value="bole-bulbula">Bole Bulbula</option>
              <option value="gurd-sholla">Gurd Sholla</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Service *
            </label>
            <select
              name="service"
              required
              value={appointmentData.service}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  service: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select Service</option>
              {appointmentData.branch &&
                branches[appointmentData.branch]?.services.map(
                  (service, idx) => (
                    <option key={idx} value={service}>
                      {service}
                    </option>
                  )
                )}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Preferred Date *
            </label>
            <input
              type="date"
              name="date"
              required
              value={appointmentData.date}
              onChange={(e) =>
                setAppointmentData({ ...appointmentData, date: e.target.value })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Preferred Time *
            </label>
            <select
              name="time"
              required
              value={appointmentData.time}
              onChange={(e) =>
                setAppointmentData({ ...appointmentData, time: e.target.value })
              }
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select Time</option>
              <option value="08:00">8:00 AM</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="17:00">5:00 PM</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Additional Message
            </label>
            <textarea
              name="message"
              value={appointmentData.message}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  message: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded px-3 py-2 h-20"
              placeholder="Any specific concerns or requests..."
            />
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={() => setShowAppointmentForm(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#1C603B] hover:bg-[#28965B] text-white py-2 rounded transition-colors"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderHomePage = () => (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <HeroDetails />
      <AboutUs />
      <FeaturedServices />
      <Branches />
      <Leadership />
      <Footer />
      <Chatbot />
      {/* <section className="py-20 px-4 bg-gradient-to-r from-[#1362A1] to-[#0A3161] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
            <p className="text-lg opacity-90">
              Get in touch with any of our branches
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-[#28965B] to-[#1C603B] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-white text-xl"></i>
              </div>
              <h4 className="font-bold mb-3 text-xl">Bole Rwanda</h4>
              <p className="mb-2">+251-911-111111</p>
              <p className="text-sm opacity-90">
                bole.rewanda@washmedcenter.et
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-[#28965B] to-[#1C603B] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-white text-xl"></i>
              </div>
              <h4 className="font-bold mb-3 text-xl">Bole Bulbula</h4>
              <p className="mb-2">+251-911-222222</p>
              <p className="text-sm opacity-90">
                bole.bulbula@washmedcenter.et
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-[#28965B] to-[#1C603B] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-white text-xl"></i>
              </div>
              <h4 className="font-bold mb-3 text-xl">Gurd Sholla</h4>
              <p className="mb-2">+251-911-333333</p>
              <p className="text-sm opacity-90">Gurd Sholla@washmedcenter.et</p>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );

  const renderBranchesPage = () => (
    <div className="min-h-screen bg-white">
      <header className="bg-[#0A3161] text-white py-4 px-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Our Branches</h1>
          <button
            onClick={() => setCurrentPage("home")}
            className="bg-[#A181A] hover:bg-[#8A181A] px-4 py-2 rounded transition-colors"
          >
            Back to Home
          </button>
        </div>
      </header>

      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8">
            {Object.entries(branches).map(([key, branch]) => (
              <div
                key={key}
                className="bg-white border-2 border-[#1362A1] rounded-lg p-8"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                  <h2 className="text-2xl font-bold text-[#0A3161] mb-4 md:mb-0">
                    {branch.name}
                  </h2>
                  <button
                    onClick={() => {
                      setSelectedBranch(key);
                      setCurrentPage("branch");
                    }}
                    className="bg-[#1C603B] hover:bg-[#28965B] text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Visit Branch
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-bold text-[#A181A] mb-3">
                      Services Offered:
                    </h3>
                    <ul className="space-y-2">
                      {branch.services.map((service, idx) => (
                        <li key={idx} className="text-gray-700">
                          • {service}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#A181A] mb-3">
                      Medical Staff:
                    </h3>
                    <div className="space-y-2">
                      {branch.doctors.slice(0, 2).map((doctor, idx) => (
                        <div key={idx} className="text-gray-700">
                          <span className="font-semibold">{doctor.name}</span> -{" "}
                          {doctor.specialty}
                        </div>
                      ))}
                      <p className="text-sm text-gray-500">
                        + more specialists available
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBranchPage = () => {
    const branch = branches[selectedBranch];
    if (!branch) return null;

    return (
      <div className="min-h-screen bg-white">
        <header className="bg-[#0A3161] text-white py-4 px-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img
                src="https://ucarecdn.com/f0a60953-46d2-4980-b95b-feab98f2e46b/-/format/auto/"
                alt="Washington Healthcare Logo"
                className="w-10 h-10 md:w-12 md:h-12"
              />
              <h1 className="text-2xl font-bold">{branch.name} Branch</h1>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage("branches")}
                className="bg-[#1362A1] hover:bg-[#0A3161] px-4 py-2 rounded transition-colors"
              >
                All Branches
              </button>
              <button
                onClick={() => setCurrentPage("home")}
                className="bg-[#A181A] hover:bg-[#8A181A] px-4 py-2 rounded transition-colors"
              >
                Home
              </button>
            </div>
          </div>
        </header>

        <section className="bg-gradient-to-r from-[#1C603B] to-[#28965B] text-white py-12 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {branch.name}
            </h2>
            {selectedBranch === "bole-bulbula" && (
              <p className="text-lg mb-6">
                Specialized Maternity and Pediatric Care Center
              </p>
            )}
            {selectedBranch === "bole-rwanda" && (
              <p className="text-lg mb-6">
                Comprehensive General Medical Services
              </p>
            )}
            {selectedBranch === "gurd-sholla" && (
              <p className="text-lg mb-6">
                Advanced Cardiac and Orthopedic Care
              </p>
            )}
          </div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-[#0A3161]">
              Our Services
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {branch.services.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFFF] border-2 border-[#1362A1] rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-[#1C603B] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-heartbeat text-white text-2xl"></i>
                  </div>
                  <h4 className="font-bold text-[#0A3161] mb-2">{service}</h4>
                  <p className="text-gray-600 text-sm">
                    Professional {service.toLowerCase()} services with
                    experienced medical staff
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-4 bg-[#FFFFF]">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-[#0A3161]">
              Our Medical Team
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {branch.doctors.map((doctor, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#1362A1] rounded-lg p-6 text-center"
                >
                  <div className="w-20 h-20 bg-[#A181A] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-user-md text-white text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-[#0A3161] mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-[#1C603B] font-semibold mb-2">
                    {doctor.specialty}
                  </p>
                  <p className="text-gray-600 mb-4">
                    {doctor.experience} experience
                  </p>
                  <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#1362A1]/10 text-[#1362A1] font-medium">
                      <i className="fas fa-map-marker-alt mr-1"></i>
                      {doctor.branch}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderDoctorsPage = () => (
    <div className="min-h-screen bg-white">
      <header className="bg-[#0A3161] text-white py-4 px-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img
              src="https://ucarecdn.com/f0a60953-46d2-4980-b95b-feab98f2e46b/-/format/auto/"
              alt="Washington Healthcare Logo"
              className="w-10 h-10 md:w-12 md:h-12"
            />
            <h1 className="text-2xl font-bold">
              {selectedSpecialty
                ? `${selectedSpecialty} Specialists`
                : "Our Medical Specialists"}
            </h1>
          </div>
          <div className="flex space-x-2">
            {selectedSpecialty && (
              <button
                onClick={() => setSelectedSpecialty(null)}
                className="bg-[#1362A1] hover:bg-[#0A3161] px-4 py-2 rounded transition-colors"
              >
                All Specialties
              </button>
            )}
            <button
              onClick={() => setCurrentPage("home")}
              className="bg-[#A181A] hover:bg-[#8A181A] px-4 py-2 rounded transition-colors"
            >
              Home
            </button>
          </div>
        </div>
      </header>

      {!selectedSpecialty ? (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#0A3161] mb-4">
                Medical Specialties
              </h2>
              <p className="text-lg text-gray-600">
                Choose a specialty to meet our expert doctors
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(specialties).map(([specialty, doctors]) => (
                <div
                  key={specialty}
                  onClick={() => setSelectedSpecialty(specialty)}
                  className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-[#1362A1] to-[#0A3161] rounded-bl-full opacity-10"></div>
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#1C603B] to-[#28965B] rounded-full flex items-center justify-center mx-auto mb-6">
                      <i className="fas fa-stethoscope text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-[#0A3161] mb-4">
                      {specialty}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {doctors.length} specialist{doctors.length > 1 ? "s" : ""}{" "}
                      available
                    </p>
                    <div className="text-sm text-gray-500">
                      Available at:{" "}
                      {[...new Set(doctors.map((d) => d.branch))].join(", ")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#0A3161] mb-4">
                {selectedSpecialty} Specialists
              </h2>
              <p className="text-lg text-gray-600">
                Meet our expert {selectedSpecialty.toLowerCase()} doctors
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {specialties[selectedSpecialty].map((doctor, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#1362A1] rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-24 h-24 bg-gradient-to-r from-[#A181A] to-[#8A181A] rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-user-md text-white text-3xl"></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#0A3161] mb-2">
                        {doctor.name}
                      </h3>
                      <p className="text-[#1C603B] font-semibold mb-2">
                        {doctor.specialty}
                      </p>
                      <p className="text-gray-600 mb-4">
                        {doctor.experience} experience
                      </p>
                      <div className="mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#1362A1]/10 text-[#1362A1] font-medium">
                          <i className="fas fa-map-marker-alt mr-1"></i>
                          {doctor.branch}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="font-semibold text-[#0A3161] mb-2">
                        About
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {doctor.bio}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#0A3161] mb-2">
                        Education
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {doctor.education}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-[#0A3161] mb-2">
                          Certifications
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {doctor.certifications.map((cert, certIdx) => (
                            <li key={certIdx} className="flex items-center">
                              <i className="fas fa-certificate text-[#28965B] mr-2 text-xs"></i>
                              {cert}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-[#0A3161] mb-2">
                          Languages
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {doctor.languages.map((lang, langIdx) => (
                            <span
                              key={langIdx}
                              className="px-2 py-1 bg-[#28965B]/10 text-[#28965B] rounded-full text-xs font-medium"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <button
                        onClick={() => setShowAppointmentForm(true)}
                        className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
                      >
                        <i className="fas fa-calendar-plus mr-2"></i>
                        Book Appointment
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );

  if (currentPage === "doctors") {
    return renderDoctorsPage();
  }
  if (currentPage === "branches") {
    return renderBranchesPage();
  }
  if (currentPage === "branch") {
    return renderBranchPage();
  }

  return renderHomePage();
}

export default MainComponent;
