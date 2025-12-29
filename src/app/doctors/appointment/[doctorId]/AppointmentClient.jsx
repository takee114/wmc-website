"use client";
import SecondNaveBar from "@/components/SecondNavBar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export default function AppointmentClient({ doctor: initialDoctor, doctorId }) {
    const doctor = initialDoctor;
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [patientName, setPatientName] = useState("");
    const [patientPhone, setPatientPhone] = useState("");
    const [patientEmail, setPatientEmail] = useState("");
    const [patientGender, setPatientGender] = useState("");
    const [patientDob, setPatientDob] = useState("");
    const [bookingStep, setBookingStep] = useState("form"); // form, confirmation
    const [errorMessage, setErrorMessage] = useState("");
    const [paymentHash, setPaymentHash] = useState("");
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [ussdPushed, setUssdPushed] = useState(false);
    const [canResendUSSD, setCanResendUSSD] = useState(false);
    const [isCheckingPayment, setIsCheckingPayment] = useState(false);
    const [paymentVerified, setPaymentVerified] = useState(false);
    const [redirectCountdown, setRedirectCountdown] = useState(3);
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

            const data = await response.json();

            if (!response.ok) {
                // Handle specific error cases
                if (data.code === -2 || data.slotUnavailable) {
                    throw new Error("This time slot is no longer available. Please select a different time.");
                }
                throw new Error(data.error || "Failed to book appointment");
            }

            return data;
        },
        onSuccess: (data) => {
            setErrorMessage("");
            // Store the payment hash from the API response
            if (data.paymentHash) {
                setPaymentHash(data.paymentHash);
            }
            setBookingStep("confirmation");
            queryClient.invalidateQueries({ queryKey: ["available-slots"] });
            toast.success("Appointment booked successfully!");
        },
        onError: (err) => {
            const errorMsg = err?.message || "Failed to book appointment";
            setErrorMessage(errorMsg);
            toast.error(errorMsg);
            queryClient.invalidateQueries({ queryKey: ["available-slots"] });
        },
    });

    const handleBookAppointment = () => {
        // Validation: Check each required field individually
        const missingFields = [];

        if (!selectedDate) missingFields.push("Date");
        if (!selectedTime) missingFields.push("Time");
        if (!patientName) missingFields.push("Patient Name");
        if (!patientPhone) missingFields.push("Phone Number");
        if (!patientGender) missingFields.push("Gender");
        if (!patientDob) missingFields.push("Date of Birth");

        if (missingFields.length > 0) {
            const errorMsg = `Please fill in the following required fields: ${missingFields.join(", ")}`;
            toast.error(errorMsg);
            setErrorMessage(errorMsg);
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
            dob: patientDob,
        });
    };



    const handleGetPushUSSD = async () => {
        if (!paymentHash) return;

        setIsCheckingPayment(true); // Show loading state
        try {
            // Call API to send USSD push
            const response = await fetch('/api/send-ussd', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ paymentHash }),
            });

            if (!response.ok) {
                throw new Error('Failed to send USSD push');
            }

            const data = await response.json();
            console.log('USSD push sent:', data);

            // Mark USSD as pushed
            setUssdPushed(true);

            // Show success toast
            toast.info("USSD push sent! Please check your phone and enter your telebirr PIN.");

            // Enable resend after 30 seconds
            setTimeout(() => {
                setCanResendUSSD(true);
            }, 10000); // 30 seconds

            // Wait a bit for user to complete payment, then check status
            setTimeout(() => {
                checkPaymentStatus();
            }, 20000); // Wait 5 seconds before first check
        } catch (error) {
            console.error('Error sending USSD push:', error);
            toast.error('Failed to send USSD push. Please try again.');
        } finally {
            setIsCheckingPayment(false);
        }
    };

    const checkPaymentStatus = async () => {
        if (!paymentHash) return;

        setIsCheckingPayment(true);
        try {
            const response = await fetch(
                `/api/appointments?hash=${paymentHash}`
            );

            if (!response.ok) {
                throw new Error("Failed to check payment status");
            }

            const data = await response.json();
            console.log("Payment verification response:", data);

            if (data.paymentDone === true) {
                setPaymentVerified(true);
                toast.success("Payment completed successfully! Your appointment is confirmed.");

                // Start countdown
                setRedirectCountdown(3);

                // Countdown timer
                const countdownInterval = setInterval(() => {
                    setRedirectCountdown((prev) => {
                        if (prev <= 1) {
                            clearInterval(countdownInterval);
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);

                // Close modal and redirect to home page
                setTimeout(() => {
                    clearInterval(countdownInterval);
                    setShowPaymentModal(false);
                    // Redirect to home page
                    window.location.href = "/";
                }, 3000); // Wait 3 seconds before redirecting
            } else {
                toast.error("Payment not completed yet. Please complete the payment via USSD and try again.");
            }
        } catch (error) {
            console.error("Error checking payment:", error);
            toast.error("Failed to verify payment status. Please try again.");
        } finally {
            setIsCheckingPayment(false);
        }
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
        if (!doctor || !doctor.schedule) return false;

        const dayOfWeek = date
            .toLocaleDateString("en-US", { weekday: "long" })
            .toLowerCase();

        // Check if the doctor works on this day of the week
        return doctor.schedule[dayOfWeek]?.available === true;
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
                                {doctor.price && (
                                    <p>
                                        <strong>Price:</strong> {doctor.price} ETB
                                    </p>
                                )}
                                <p>
                                    <strong>Name:</strong> {patientName}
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
                            <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto">
                                <div className="text-center mb-2">
                                    <h3 className="text-[#0A3161] font-bold text-lg mb-1">Select Payment Method</h3>
                                    <p className="text-gray-500 text-sm">Choose your preferred way to pay</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Telebirr - Active */}
                                    <button
                                        onClick={() => {
                                            if (paymentHash) {
                                                setShowPaymentModal(true);
                                            } else {
                                                toast.error("Payment hash not available. Please try booking again.");
                                            }
                                        }}
                                        className="
                      group relative overflow-hidden bg-white p-5 rounded-2xl border border-gray-100 
                      hover:border-[#1C603B]/30 shadow-[0_2px_8px_rgba(0,0,0,0.04)] 
                      hover:shadow-[0_8px_24px_rgba(28,96,59,0.12)] hover:-translate-y-1 
                      transition-all duration-300 ease-out
                      text-left flex items-center gap-4 w-full
                    "
                                    >
                                        <div className="relative">
                                            <div className="w-14 h-14 flex-shrink-0 rounded-full bg-gray-50 flex items-center justify-center p-1 border border-gray-100 group-hover:border-[#1C603B]/20 transition-colors relative">
                                                <Image src="/assets/telebirr2.jpg" alt="Telebirr" fill className="object-contain rounded-full" sizes="56px" />
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 bg-[#1C603B] rounded-full w-5 h-5 flex items-center justify-center border-2 border-white opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300 delay-75">
                                                <i className="fas fa-check text-white text-[10px]"></i>
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-lg text-[#0A3161] group-hover:text-[#1C603B] transition-colors">telebirr</div>
                                            {/* <div className="text-xs font-medium text-gray-400 group-hover:text-[#1C603B]/60 transition-colors">Pay Now</div> */}
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#1C603B] transition-colors duration-300">
                                            <i className="fas fa-chevron-right text-gray-400 text-xs group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-0.5"></i>
                                        </div>
                                    </button>

                                    {/* CBE - Coming Soon */}
                                    <button
                                        onClick={() => toast.info("CBE payment integration is coming soon!")}
                                        className="
                      group relative overflow-hidden bg-white p-5 rounded-2xl border border-gray-100 
                      hover:border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] 
                      hover:shadow-md hover:-translate-y-0.5 
                      transition-all duration-300
                      text-left flex items-center gap-4 w-full
                    "
                                    >
                                        <div className="w-14 h-14 flex-shrink-0 rounded-full bg-gray-50 flex items-center justify-center p-1 border border-gray-100 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 relative">
                                            <Image src="/assets/cbe.jpeg" alt="CBE" fill className="object-cover rounded-full" sizes="56px" />
                                        </div>
                                        <div className="flex-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="font-bold text-lg text-gray-700 group-hover:text-[#0A3161] transition-colors">CBE</div>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold  tracking-wider group-hover:bg-gray-200 transition-colors">
                                            Coming Soon
                                        </span>
                                    </button>

                                    {/* Dashen - Coming Soon */}
                                    <button
                                        onClick={() => toast.info("Dashen payment integration is coming soon!")}
                                        className="
                      group relative overflow-hidden bg-white p-5 rounded-2xl border border-gray-100 
                      hover:border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] 
                      hover:shadow-md hover:-translate-y-0.5 
                      transition-all duration-300
                      text-left flex items-center gap-4 w-full
                    "
                                    >
                                        <div className="w-14 h-14 flex-shrink-0 rounded-full bg-gray-50 flex items-center justify-center p-1 border border-gray-100 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 relative">
                                            <Image src="/assets/dashen.png" alt="Dashen" fill className="object-contain rounded-full" sizes="56px" />
                                        </div>
                                        <div className="flex-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="font-bold text-lg text-gray-700 group-hover:text-[#0A3161] transition-colors">Dashen</div>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold  tracking-wider group-hover:bg-gray-200 transition-colors">
                                            Coming Soon
                                        </span>
                                    </button>

                                    {/* M-Pesa - Coming Soon */}
                                    <button
                                        onClick={() => toast.info("M-Pesa payment integration is coming soon!")}
                                        className="
                      group relative overflow-hidden bg-white p-5 rounded-2xl border border-gray-100 
                      hover:border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] 
                      hover:shadow-md hover:-translate-y-0.5 
                      transition-all duration-300
                      text-left flex items-center gap-4 w-full
                    "
                                    >
                                        <div className="w-14 h-14 flex-shrink-0 rounded-full bg-gray-50 flex items-center justify-center p-1 border border-gray-100 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 relative">
                                            <Image src="/assets/mpessa.png" alt="M-Pesa" fill className="object-contain rounded-full" sizes="56px" />
                                        </div>
                                        <div className="flex-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="font-bold text-lg text-gray-700 group-hover:text-[#0A3161] transition-colors">M-Pesa</div>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold tracking-wider group-hover:bg-gray-200 transition-colors">
                                            Coming Soon
                                        </span>
                                    </button>
                                </div>

                                <div className="mt-8">
                                    <button
                                        onClick={() => (window.location.href = "/")}
                                        className="
                      group relative overflow-hidden bg-white p-4 rounded-xl border-2 border-transparent 
                      hover:border-[#0A3161]/30 shadow-sm hover:shadow-md transition-all duration-300
                      flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[200px] mx-auto
                    "
                                    >
                                        <div className="w-8 h-8 rounded-full bg-[#0A3161]/10 flex items-center justify-center group-hover:bg-[#0A3161] transition-colors duration-300">
                                            <ArrowLeft className="w-4 h-4 text-[#0A3161] group-hover:text-white transition-colors duration-300 group-hover:-translate-x-0.5 transform" />
                                        </div>
                                        <span className="font-bold text-[#0A3161]">Back to Home</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Modal */}
                {showPaymentModal && (
                    <div
                        className="fixed inset-0 bg-black/80 flex items-center justify-center p-4"
                        style={{ zIndex: 9999 }}
                        onClick={(e) => {
                            console.log("Modal overlay clicked");
                            if (e.target === e.currentTarget) {
                                setShowPaymentModal(false);
                            }
                        }}
                    >
                        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
                            <button
                                onClick={() => setShowPaymentModal(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <i className="fas fa-times text-xl"></i>
                            </button>

                            <div className="text-center mb-6">
                                <div className="w-35 h-35 mx-auto mb-4  rounded-full flex items-center justify-center relative" style={{ width: '140px', height: '140px' }}>
                                    <Image
                                        src="/assets/telebirr2.jpg"
                                        alt="Telebirr"
                                        fill
                                        className="object-contain"
                                        sizes="140px"
                                    />
                                </div>
                                <h2 className="text-2xl font-bold text-[#0A3161] mb-2">
                                    Complete Payment
                                </h2>
                                <div className="bg-[#1C603B]/5 p-4 rounded-xl border border-[#1C603B]/20 mb-4">
                                    <p className="text-gray-500 text-xs uppercase tracking-wide font-semibold mb-1">Total Amount</p>
                                    <div className="flex items-baseline justify-center gap-1">
                                        <span className="text-3xl font-bold text-[#1C603B]">{doctor.price}</span>
                                        <span className="text-sm font-semibold text-gray-400">ETB</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm">
                                    Please follow the instructions below to complete your payment
                                </p>
                            </div>

                            <div className="bg-[#1C603B]/10 rounded-lg p-4 mb-6 border border-[#B98e2E]">
                                <h3 className="font-semibold text-[#0A3161] mb-3 flex items-center">
                                    <i className="fas fa-mobile-alt mr-2 text-[#1C603B]"></i>
                                    Payment Instructions
                                </h3>
                                <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
                                    <li>Enter your <strong>telebirr PIN code</strong></li>
                                    <li>Confirm the payment</li>
                                    <li>Click <strong>"Check Payment Status"</strong> below after completing payment</li>
                                </ol>
                            </div>

                            <div className="space-y-3">
                                {!ussdPushed ? (
                                    // Step 1: Get Push USSD
                                    <>
                                        <button
                                            onClick={handleGetPushUSSD}
                                            disabled={isCheckingPayment || paymentVerified}
                                            className="w-full bg-gradient-to-r from-[#1C603B] to-[#B98e2E] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isCheckingPayment ? (
                                                <>
                                                    <i className="fas fa-spinner fa-spin"></i>
                                                    Sending USSD...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fas fa-mobile-alt"></i>
                                                    Pay with telebirr
                                                </>
                                            )}
                                        </button>
                                        <p className="text-xs text-gray-600 text-center">
                                            Click to receive USSD push notification on your phone
                                        </p>
                                    </>
                                ) : (
                                    // Step 2: After USSD pushed - show waiting state and check button
                                    <>
                                        {paymentVerified ? (
                                            // Payment completed - show success message with countdown
                                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                                                        <i className="fas fa-check text-white text-xl"></i>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-green-900">Payment Completed!</p>
                                                        <p className="text-xs text-green-700">
                                                            Redirecting to home page in {redirectCountdown} second{redirectCountdown !== 1 ? 's' : ''}...
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            // Payment pending - show waiting message
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="animate-pulse">
                                                        <i className="fas fa-mobile-alt text-blue-600 text-2xl"></i>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-blue-900">Payment Request Sent!</p>
                                                        <p className="text-xs text-blue-700">Please enter your PIN on your phone</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={checkPaymentStatus}
                                            disabled={isCheckingPayment || paymentVerified}
                                            className="w-full bg-gradient-to-r from-[#1C603B] to-[#B98e2E] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isCheckingPayment ? (
                                                <>
                                                    <i className="fas fa-spinner fa-spin"></i>
                                                    Checking Payment...
                                                </>
                                            ) : paymentVerified ? (
                                                <>
                                                    <i className="fas fa-check-circle"></i>
                                                    Payment Verified
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fas fa-check-circle"></i>
                                                    Check Payment Status
                                                </>
                                            )}
                                        </button>

                                        {canResendUSSD && !paymentVerified && (
                                            <button
                                                onClick={() => {
                                                    setUssdPushed(false);
                                                    setCanResendUSSD(false);
                                                    handleGetPushUSSD();
                                                }}
                                                className="w-full border-2 border-[#1C603B] text-[#1C603B] py-3 rounded-lg font-semibold hover:bg-[#1C603B]/5 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <i className="fas fa-redo"></i>
                                                Resend USSD Push
                                            </button>
                                        )}

                                        {!paymentVerified && (
                                            <p className="text-xs text-gray-600 text-center">
                                                Complete the payment on your phone, then click to verify
                                            </p>
                                        )}
                                    </>
                                )}

                                <button
                                    onClick={() => {
                                        setShowPaymentModal(false);
                                        setUssdPushed(false);
                                        setPaymentVerified(false);
                                        setCanResendUSSD(false);
                                    }}
                                    className={`w-full border-2 py-3 rounded-lg font-semibold transition-colors ${paymentVerified
                                        ? 'border-green-600 text-green-600 hover:bg-green-50'
                                        : 'border-[#0A3161] text-[#0A3161] hover:bg-[#0A3161]/5'
                                        }`}
                                >
                                    {paymentVerified ? 'Close' : 'Cancel'}
                                </button>
                            </div>

                            {/* <p className="text-xs text-gray-500 text-center mt-4">
                Payment Hash: <span className="font-mono">{paymentHash}</span>
              </p> */}
                        </div>
                    </div>
                )}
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
                                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[#0A3161]/20 relative">
                                    <Image
                                        src={
                                            doctor.photo ||
                                            `https://appointment.whethiopia.com/images/${doctor.id}.png`
                                        }
                                        alt={doctor.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                                {doctor.price && (
                                    <p className="text-[#1C603B] font-bold text-lg mt-2 bg-green-50 py-1 rounded-md">
                                        <i className="fas fa-tag mr-2"></i>
                                        {doctor.price} ETB Consultation Fee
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
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Enter full name"
                                        value={patientName}
                                        onChange={(e) => setPatientName(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        type="number"
                                        placeholder="e.g. 0911223344"
                                        value={patientPhone}
                                        onChange={(e) => setPatientPhone(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-gray-400 font-normal">(Optional)</span></label>
                                    <input
                                        type="email"
                                        placeholder="name@example.com"
                                        value={patientEmail}
                                        onChange={(e) => setPatientEmail(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender <span className="text-red-500">*</span></label>
                                    <select
                                        required
                                        value={patientGender}
                                        onChange={(e) => setPatientGender(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                                    >
                                        <option value="" disabled>Select Gender</option>
                                        <option value="M">Male</option>
                                        <option value="F">Female</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        type="date"
                                        value={patientDob}
                                        onChange={(e) => setPatientDob(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B98e2E] focus:border-[#B98e2E] transition-all"
                                    />
                                </div>
                            </div>

                            <div className="bg-[#1C603B]/10 p-4 rounded-lg border border-[#B98e2E]">
                                <div className="text-sm font-semibold text-[#0A3161] mb-2">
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

            {/* Payment Modal */}
            {showPaymentModal && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center p-4"
                    style={{ zIndex: 9999 }}
                    onClick={(e) => {
                        console.log("Modal overlay clicked");
                        if (e.target === e.currentTarget) {
                            setShowPaymentModal(false);
                        }
                    }}
                >
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setShowPaymentModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <i className="fas fa-times text-xl"></i>
                        </button>

                        <div className="text-center mb-6">
                            <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center">
                                <Image
                                    src="/assets/Telebirr.png"
                                    alt="telebirr"
                                    className="w-12 h-12 object-contain"
                                    width={48} // Equivalent to w-12
                                    height={48} // Equivalent to h-12
                                />
                            </div>
                            <h2 className="text-2xl font-bold text-[#0A3161] mb-2">
                                Complete Payment
                            </h2>
                            <p className="text-gray-600 text-sm">
                                Please follow the instructions below to complete your payment
                            </p>
                        </div>

                        <div className="bg-[#1C603B]/10 rounded-lg p-4 mb-6 border border-[#B98e2E]">
                            <h3 className="font-semibold text-[#0A3161] mb-3 flex items-center">
                                <i className="fas fa-mobile-alt mr-2 text-[#1C603B]"></i>
                                Payment Instructions
                            </h3>
                            <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
                                <li>Select <strong>telebirr</strong> payment option</li>
                                <li>Enter your <strong>telebirr PIN code</strong></li>
                                <li>Confirm the payment</li>
                                <li>Click <strong>"Done"</strong> below after completing payment</li>
                            </ol>
                        </div>

                        <div className="space-y-3">
                            {!ussdPushed ? (
                                // Step 1: Get Push USSD
                                <>
                                    <button
                                        onClick={handleGetPushUSSD}
                                        disabled={isCheckingPayment}
                                        className="w-full bg-gradient-to-r from-[#1C603B] to-[#B98e2E] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isCheckingPayment ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i>
                                                Sending USSD...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-mobile-alt"></i>
                                                pay with telebirr
                                            </>
                                        )}
                                    </button>
                                    <p className="text-xs text-gray-600 text-center">
                                        Click to receive USSD push notification on your phone
                                    </p>
                                </>
                            ) : (
                                // Step 2: After USSD pushed - show waiting state and check button
                                <>
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="animate-pulse">
                                                <i className="fas fa-mobile-alt text-blue-600 text-2xl"></i>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-blue-900">USSD Push Sent!</p>
                                                <p className="text-xs text-blue-700">Please enter your PIN on your phone</p>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={checkPaymentStatus}
                                        disabled={isCheckingPayment}
                                        className="w-full bg-gradient-to-r from-[#1C603B] to-[#B98e2E] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isCheckingPayment ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i>
                                                Checking Payment...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-check-circle"></i>
                                                Check Payment Status
                                            </>
                                        )}
                                    </button>

                                    {canResendUSSD && (
                                        <button
                                            onClick={() => {
                                                setUssdPushed(false);
                                                setCanResendUSSD(false);
                                                handleGetPushUSSD();
                                            }}
                                            className="w-full border-2 border-[#1C603B] text-[#1C603B] py-3 rounded-lg font-semibold hover:bg-[#1C603B]/5 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <i className="fas fa-redo"></i>
                                            Resend USSD Push
                                        </button>
                                    )}

                                    <p className="text-xs text-gray-600 text-center">
                                        Complete the payment on your phone, then click to verify
                                    </p>
                                </>
                            )}

                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setUssdPushed(false);
                                }}
                                className="w-full border-2 border-[#0A3161] text-[#0A3161] py-3 rounded-lg font-semibold hover:bg-[#0A3161]/5 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>

                        <p className="text-xs text-gray-500 text-center mt-4">
                            Payment Hash: <span className="font-mono">{paymentHash}</span>
                        </p>
                    </div>
                </div>
            )}

            {/* Sonner Toaster */}
            <Toaster />


        </div>
    );
}
