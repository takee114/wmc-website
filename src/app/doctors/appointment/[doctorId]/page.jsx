"use client";
import SecondNaveBar from "@/components/SecondNavBar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle, Clock } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function AppointmentPage({ params }) {
  const { doctorId } = params;
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientGender, setPatientGender] = useState("M");
  const [patientDob, setPatientDob] = useState("");
  const [bookingStep, setBookingStep] = useState("form"); // form, confirmation
  const [errorMessage, setErrorMessage] = useState("");
  const [paymentHash, setPaymentHash] = useState("");
  const queryClient = useQueryClient();

  const formatDateLocal = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const parseLocalDate = (yyyyMMdd) => {
    const [y, m, d] = yyyyMMdd.split("-").map(Number);
    return new Date(y, m - 1, d);
  };

  // Set default date to today
  useEffect(() => {
    const today = new Date();
    setSelectedDate(formatDateLocal(today));
  }, []);

  // Fetch doctor details
  const { data: doctor, isLoading: doctorLoading } = useQuery({
    queryKey: ["doctor", doctorId],
    queryFn: async () => {
      const response = await fetch(`/api/doctors/${doctorId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch doctor");
      }
      return response.json();
    },
  });

  // Fetch available time slots
  const { data: availableSlots, isLoading: slotsLoading } = useQuery({
    queryKey: ["available-slots", doctorId, selectedDate],
    queryFn: async () => {
      if (!selectedDate) return [];
      const response = await fetch(
        `/api/available-slots?doctorId=${doctorId}&date=${selectedDate}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch available slots");
      }
      return response.json();
    },
    enabled: !!selectedDate && !!doctorId,
  });

  // Book appointment mutation
  const bookAppointmentMutation = useMutation({
    mutationFn: async (appointmentData) => {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to book appointment");
      }

      return response.json();
    },
    onSuccess: (data) => {
      setErrorMessage("");
      // Store the payment hash from the API response
      if (data.paymentHash) {
        setPaymentHash(data.paymentHash);
      }
      setBookingStep("confirmation");
      queryClient.invalidateQueries({ queryKey: ["available-slots"] });
    },
    onError: (err) => {
      setErrorMessage(err?.message || "Failed to book appointment");
      queryClient.invalidateQueries({ queryKey: ["available-slots"] });
    },
  });

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedTime || !patientName || !patientPhone || !patientEmail) {
      alert("Please fill in all required fields");
      return;
    }

    bookAppointmentMutation.mutate({
      doctorId: parseInt(doctorId),
      patientName: patientName,
      patientPhone: patientPhone,
      patientEmail: patientEmail,
      appointmentDate: selectedDate,
      appointmentTime: selectedTime,
      gender: patientGender,
      dob: patientDob || "1990-01-01",
    });
  };

  // Generate calendar days for current month
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const generateCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const current = new Date(startDate);

    // Generate 6 weeks of days (42 days total)
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return days;
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const isDateAvailable = (date) => {
    const dayOfWeek = date
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();
    return true;
  };

  const timeSlotsRef = useRef(null);
  const patientInfoRef = useRef(null);

  const handleDateSelect = (date) => {
    if (isPastDate(date) || !isDateAvailable(date)) return;

    const dateStr = formatDateLocal(date);
    setSelectedDate(dateStr);

    // Auto-scroll to time slots section after a short delay
    setTimeout(() => {
      if (timeSlotsRef.current) {
        timeSlotsRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  const formatDateForInput = (date) => formatDateLocal(date);

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleTimeSelect = (time) => {
    setErrorMessage("");
    setSelectedTime(time);

    // Auto-scroll to patient info after a short delay
    setTimeout(() => {
      if (patientInfoRef.current) {
        patientInfoRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  if (doctorLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            {/* Pulse animation circle */}
            <div className="absolute inset-0 rounded-full bg-[#0A3161]/10 animate-ping"></div>
            {/* Rotating circle */}
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-[#0A3161] border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-[#0A3161] mb-2">
            Loading Doctor's Information
          </h2>
          <p className="text-gray-600">
            Please wait while we prepare your appointment booking
          </p>
          {/* Optional: Add a progress bar */}
          <div className="w-48 h-1.5 bg-gray-200 rounded-full overflow-hidden mx-auto mt-6">
            <div
              className="h-full bg-[#0A3161] rounded-full animate-pulse"
              style={{ width: "80%" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#8A181A] text-xl font-semibold mb-4">
            Doctor not found
          </div>
          <button
            onClick={() => (window.location.href = "/doctors")}
            className="bg-[#0A3161] text-white px-6 py-2 rounded-lg hover:bg-[#0A3161]/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 inline mr-2" />
            Back to Doctors
          </button>
        </div>
      </div>
    );
  }

  if (bookingStep === "confirmation") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center border-t-4 border-[#1C603B]">
            <CheckCircle className="w-16 h-16 text-[#1C603B] mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-[#0A3161] mb-4">
              Appointment Confirmed!
            </h1>
            <div className="bg-[#1C603B]/10 rounded-lg p-6 mb-6 border border-[#B98e2E]">
              <h2 className="text-xl font-semibold text-[#0A3161] mb-4">
                Appointment Details
              </h2>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>Doctor:</strong> {doctor.name}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {parseLocalDate(selectedDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Time:</strong> {selectedTime}
                </p>
                <p>
                  <strong>Patient:</strong> {patientName}
                </p>
                <p>
                  <strong>Phone:</strong> {patientPhone}
                </p>
                <p>
                  <strong>Gender:</strong> {patientGender}
                </p>
                <p>
                  <strong>Date of Birth:</strong> {patientDob}
                </p>
                {patientEmail && (
                  <p>
                    <strong>Email:</strong> {patientEmail}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-gray-600">
                Your appointment has been successfully booked. You will receive
                a confirmation text shortly.
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => (window.location.href = "/doctors")}
                  className="bg-[#0A3161] text-white px-6 py-3 rounded-lg hover:bg-[#0A3161]/90 transition-colors font-semibold"
                >
                  Book Another Appointment
                </button>
                <button
                  onClick={() => {
                    // Redirect to Telebirr payment page with the hash
                    if (paymentHash) {
                      window.location.href = `https://payment.wmcethiopia.com/makePayment.php?id=${paymentHash}`;
                    } else {
                      alert("Payment hash not available. Please try booking again.");
                    }
                  }}
                  className="bg-gradient-to-r from-[#1C603B] to-[#B98e2E] text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all font-semibold shadow-md flex items-center gap-2"
                >
                  <img
                    src="/assets/Telebirr.png"
                    alt="Telebirr"
                    className="w-6 h-6 object-contain"
                  />
                  Pay with Telebirr
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Generate weekly schedule from doctor data
  const generateWeeklySchedule = (doctor) => {
    const dayOrder = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    const dayNames = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];

    return dayOrder.map((day, index) => {
      const daySchedule = doctor.schedule[day];

      if (!daySchedule.available) {
        return {
          day: dayNames[index],
          time: "Not Available",
          location: "",
          available: false,
        };
      }

      // Format time from 24-hour to 12-hour format
      const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(":");
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? "PM" : "AM";
        const formattedHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        return `${formattedHour
          .toString()
          .padStart(2, "0")}:${minutes} ${ampm}`;
      };

      return {
        day: dayNames[index],
        time: `${formatTime(daySchedule.startTime)} - ${formatTime(
          daySchedule.endTime
        )}`,
        location: "Clinic",
        available: true,
      };
    });
  };

  const weeklySchedule = generateWeeklySchedule(doctor);

  const calendarDays = generateCalendarDays();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const now = new Date();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <SecondNaveBar />
      <div className="bg-white shadow-lg border-b-4 border-[#0A3161] px-4 sm:px-6 py-3  top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <button
            onClick={() => window.history.back()}
            className="text-[#0A3161] hover:text-[#0A3161]/80 transition-colors p-1"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-[#0A3161] truncate">
            Book Appointment
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Doctor Profile Section - Make it sticky on mobile */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#1C603B] sticky top-20 lg:top-6">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[#0A3161]/20">
                  <img
                    src={
                      doctor.photo ||
                      `https://appointment.whethiopia.com/images/${doctor.id}.png`
                    }
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/128x128/0A3161/FFFFFF?text=Dr";
                    }}
                  />
                </div>
                <h2 className="text-2xl font-bold text-[#0A3161] mb-2">
                  {doctor.name}
                </h2>
                <p className="text-[#1C603B] font-semibold text-lg mb-4">
                  {doctor.specialty}
                </p>
                {doctor.department && (
                  <p className="text-gray-600 mb-2">
                    <i className="fas fa-building mr-2 text-[#0A3161]"></i>
                    {doctor.department}
                  </p>
                )}
                {doctor.experience && (
                  <p className="text-gray-600 mb-2">
                    <i className="fas fa-user-clock mr-2 text-[#0A3161]"></i>
                    {doctor.experience} years experience
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Calendar Section */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 border-t-4 border-[#0A3161]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#0A3161] flex items-center">
                  <i className="far fa-calendar-alt mr-2 text-[#1C603B]"></i>
                  Select Date
                </h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={prevMonth}
                    className="p-1 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Previous month"
                  >
                    <i className="fas fa-chevron-left text-[#0A3161] text-sm sm:text-base"></i>
                  </button>
                  <span className="text-sm sm:text-base font-medium text-[#0A3161] min-w-[120px] sm:min-w-[140px] text-center">
                    {monthNames[currentMonth]} {currentYear}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="p-1 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Next month"
                  >
                    <i className="fas fa-chevron-right text-[#0A3161] text-sm sm:text-base"></i>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="text-center text-xs py-2 font-medium text-gray-600"
                    >
                      {day}
                    </div>
                  )
                )}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((date, index) => {
                  const isCurrentMonth = date.getMonth() === currentMonth;
                  const isSelected = formatDateForInput(date) === selectedDate;
                  const isAvailable = isDateAvailable(date);
                  const isDisabled = isPastDate(date) || !isAvailable;

                  return (
                    <button
                      key={index}
                      onClick={() => handleDateSelect(date)}
                      disabled={isDisabled}
                      className={`
                        p-2 rounded-full text-center
                        ${isCurrentMonth ? "text-gray-900" : "text-gray-400"}
                        ${isSelected ? "bg-[#0A3161] text-white" : ""}
                        ${!isDisabled
                          ? "hover:bg-gray-100 cursor-pointer"
                          : "opacity-50 cursor-not-allowed"
                        }
                        ${!isCurrentMonth ? "opacity-50" : ""}
                        transition-colors
                      `}
                      aria-label={`Select ${date.toLocaleDateString()}`}
                      aria-disabled={isDisabled}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots Section */}
            <div
              ref={timeSlotsRef}
              id="time-slots-section"
              className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 border-t-4 border-[#1C603B]"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#0A3161] mb-4 flex items-center">
                <i className="far fa-clock mr-2 text-[#1C603B]"></i>
                Available Time Slots
              </h3>
              {selectedDate && availableSlots && availableSlots.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {availableSlots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => handleTimeSelect(slot.time)}
                      className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 border ${selectedTime === slot.time
                        ? "bg-[#0A3161] text-white border-[#0A3161]"
                        : "bg-white text-[#0A3161] border-gray-300 hover:bg-[#0A3161]/5 hover:border-[#0A3161]"
                        }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Patient Info Form */}
            <div
              ref={patientInfoRef}
              className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-t-4 border-[#B98e2E] mt-6"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#0A3161] mb-4 flex items-center">
                <i className="far fa-user-circle mr-2 text-[#B98e2E]"></i>
                Patient Information
              </h3>
              {errorMessage && (
                <div className="mb-2 p-3 rounded-lg border border-[#8A181A]/20 bg-[#8A181A]/10 text-[#8A181A]">
                  <i className="fas fa-exclamation-triangle mr-2"></i>
                  {errorMessage}
                </div>
              )}

              <div className="space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Patient Name *"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                />

                <input
                  required
                  type="number"
                  placeholder="Phone Number *"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                />

                <input
                  required
                  type="email"
                  placeholder="Email *"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                />
                <select
                  required
                  value={patientGender}
                  onChange={(e) => setPatientGender(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                >
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
                <input
                  required
                  type="date"
                  placeholder="Date of Birth (Optional)"
                  value={patientDob}
                  onChange={(e) => setPatientDob(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                />
              </div>

              <div className="bg-[#1C603B]/10 p-4 rounded-lg border border-[#B98e2E]">
                <div className="text-sm font-semibold text-[#0A3161] mb-2">L
                  Appointment Summary
                </div>
                <div className="text-xs space-y-1 text-gray-600">
                  <div>
                    <strong>Doctor:</strong> {doctor.name}
                  </div>
                  <div>
                    <strong>Date:</strong>{" "}
                    {parseLocalDate(selectedDate).toLocaleDateString()}
                  </div>
                  <div>
                    <strong>Time:</strong> {selectedTime}
                  </div>
                </div>
              </div>

              <button
                onClick={handleBookAppointment}
                disabled={bookAppointmentMutation.isLoading}
                className="w-full bg-[#0A3161] text-white py-4 rounded-lg font-semibold text-lg hover:bg-[#0A3161]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {bookAppointmentMutation.isLoading ? (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Booking...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-calendar-check mr-2"></i>
                    Book Appointment
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
