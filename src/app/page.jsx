"use client";

import React from 'react';
function MainComponent() {
  const [currentPage, setCurrentPage] = React.useState("home");
  const [selectedBranch, setSelectedBranch] = React.useState(null);
  const [selectedSpecialty, setSelectedSpecialty] = React.useState(null);
  const [showAppointmentForm, setShowAppointmentForm] = React.useState(false);
  const [showChatBot, setShowChatBot] = React.useState(false);
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);
  const [chatMessages, setChatMessages] = React.useState([
    {
      type: "bot",
      message: "Hello! I'm your AI Health Assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [currentMessage, setCurrentMessage] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const [appointmentData, setAppointmentData] = React.useState({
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
  "Patient Rooms"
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
  "The Outpatient Department (OPD)",
  "Ante Natal Care and Post Natal Service",
  "Cervical Cancer Screening and Pediatric",
  "Maternity and Children Health Care Service",
  "Internal Medicine & MCH Specialty Center",
  "Advanced and Basic Life Support Ambulance Service",
  "Family Planning",
  "Labor and Delivery",
  "Obstetric Ultrasound",
  "Inpatient Care Services",
  "Laboratory Services",
  "Pharmacy"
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

  const quickQuestions = [
    "What are your emergency contact numbers?",
    "How can I book an appointment?",
    "What are your operating hours?",
    "What services do you offer?",
    "Where are your branch locations?",
  ];

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("emergency") || message.includes("urgent")) {
      return "🚨 For emergencies, please call 6511 immediately or visit your nearest hospital. Our emergency services are available 24/7 at all branches.";
    }

    if (message.includes("appointment") || message.includes("book")) {
      return "📅 You can book an appointment by clicking the 'Book Appointment' button on our website or calling any of our branches. Would you like me to help you find the right branch for your needs?";
    }

    if (
      message.includes("hours") ||
      message.includes("time") ||
      message.includes("open")
    ) {
      return "🕒 Our regular hours are 8:00 AM - 6:00 PM daily. Emergency services are available 24/7. Each branch may have specific department hours - would you like information about a particular branch?";
    }

    if (message.includes("services") || message.includes("treatment")) {
      return "🏥 We offer comprehensive medical services across our three branches:\n• Bole Rwanda: General Medicine, Surgery, Emergency Care\n• Bole Bulbula: Maternity Care, Pediatrics, Neonatal Care\n• Gurd Sholla: Cardiology, Orthopedics, Physiotherapy\n\nWhich service interests you?";
    }

    if (
      message.includes("location") ||
      message.includes("branch") ||
      message.includes("address")
    ) {
      return "📍 We have three convenient locations:\n• Bole Rwanda: +251-911-111111\n• Bole Bulbula: +251-911-222222\n• Gurd Sholla: +251-911-333333\n\nWhich branch would you like to visit?";
    }

    if (message.includes("doctor") || message.includes("specialist")) {
      return "👨‍⚕️ Our experienced medical team includes specialists in various fields. Each branch has dedicated doctors. Would you like information about doctors at a specific branch or specialty?";
    }

    if (
      message.includes("cost") ||
      message.includes("price") ||
      message.includes("fee")
    ) {
      return "💰 For information about consultation fees and treatment costs, please contact the specific branch directly. Our staff can provide detailed pricing information based on your needs.";
    }

    return "Thank you for your question. For specific medical concerns, please consult with our healthcare professionals. You can book an appointment or contact our branches directly for personalized assistance.";
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage = {
      type: "user",
      message: currentMessage,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setCurrentMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        type: "bot",
        message: getBotResponse(currentMessage),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question) => {
    const userMessage = {
      type: "user",
      message: question,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        type: "bot",
        message: getBotResponse(question),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const renderChatBot = () => (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-20 z-40"
        onClick={() => setShowChatBot(false)}
      ></div>

      <div className="fixed bottom-24 right-6 w-80 max-w-[calc(100vw-3rem)] z-50 md:w-96">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-[#1C603B] to-[#28965B] p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-robot text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold">AI Health Assistant</h4>
                  <p className="text-xs opacity-90">Always here to help</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowChatBot(false);
                }}
                className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white/10 rounded-full flex items-center justify-center min-w-[32px] min-h-[32px]"
                title="Close chat"
              >
                <i className="fas fa-times text-lg font-bold"></i>
              </button>
            </div>
          </div>

          <div className="h-80 max-h-[50vh] overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-4">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2 rounded-2xl ${
                      msg.type === "user"
                        ? "bg-[#1C603B] text-white"
                        : "bg-white text-gray-800 shadow-sm border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{msg.message}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.type === "user" ? "text-green-100" : "text-gray-500"
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 shadow-sm border px-4 py-2 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="p-3 border-t bg-white">
            <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-1">
              {quickQuestions.slice(0, 3).map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors text-gray-700"
                >
                  {question.length > 20
                    ? question.substring(0, 20) + "..."
                    : question}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#1C603B]"
              />
              <button
                onClick={handleSendMessage}
                className="bg-[#1C603B] hover:bg-[#28965B] text-white px-4 py-2 rounded-full transition-colors"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              ⚠️ For medical emergencies, call 6511
            </p>
          </div>
        </div>
      </div>
    </>
  );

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
      <header className="bg-[#0A3161] text-white py-4 px-4 shadow-lg relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <img
              src="https://ucarecdn.com/f0a60953-46d2-4980-b95b-feab98f2e46b/-/format/auto/"
              alt="Washington Healthcare Logo"
              className="w-12 h-12 md:w-16 md:h-16 hover:scale-105 transition-transform duration-300"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold">Washington Medical Center</h1>
              <p className="text-sm opacity-90">Excellence in Healthcare</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
            <div className="flex flex-col md:flex-row space-y-1 md:space-y-0 md:space-x-6">
              <div className="flex items-center space-x-2">
                <i className="fas fa-phone text-red-400"></i>
                <span>info: 6511</span>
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
              <button
                onClick={() => setShowAppointmentForm(true)}
                className="bg-gradient-to-r from-[#A181A] to-[#8A181A] hover:from-[#8A181A] hover:to-[#A181A] px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </header>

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
                Providing comprehensive medical services across three
                specialized branches, committed to healing, balance, and harmony
                in patient care.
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
              <h4 className="font-bold text-[#0A3161] mb-3 text-lg">
                Pharmacy
              </h4>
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
            {Object.entries(branches).map(([key, branch], index) => (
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
                        <li
                          key={idx}
                          className="text-gray-700 flex items-center"
                        >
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
                  <button
                    onClick={() => {
                      setSelectedBranch(key);
                      setCurrentPage("branch");
                    }}
                    className="w-full bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
                  >
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                    <p className="text-sm text-gray-600">
                      Strategic Leadership
                    </p>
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

      <section className="py-20 px-4 bg-gradient-to-r from-[#1362A1] to-[#0A3161] text-white">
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
      </section>

      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowChatBot(true)}
          className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-pulse"
        >
          <i className="fas fa-robot text-xl"></i>
        </button>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>

      {showChatBot && renderChatBot()}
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