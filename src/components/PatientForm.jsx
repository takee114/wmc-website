"use client";

import { useState } from "react";

export default function PatientForm() {
    const [formData, setFormData] = useState({
        patientName: "",
        phoneNumber: "",
        email: "",
        gender: "",
        dateOfBirth: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        // alert("Form submitted! (Check console for data)");
    };

    return (
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-10 border border-white/20 ring-1 ring-gray-100">
            <div className="mb-8 text-center">
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                    Health Package Booking Form
                </h3>
                <p className="text-gray-500 font-light">
                    Please fill in your details to proceed with the booking.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Patient Name */}
                <div className="group">
                    <label
                        htmlFor="patientName"
                        className="block text-sm font-semibold text-gray-700 mb-1.5 transition-colors group-focus-within:text-blue-600"
                    >
                        Patient Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="patientName"
                        name="patientName"
                        required
                        value={formData.patientName}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none placeholder:text-gray-400 font-medium"
                        placeholder="Enter full name"
                    />
                </div>

                {/* Phone Number & Email Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="group">
                        <label
                            htmlFor="phoneNumber"
                            className="block text-sm font-semibold text-gray-700 mb-1.5 transition-colors group-focus-within:text-blue-600"
                        >
                            Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            id="phoneNumber"
                            name="phoneNumber"
                            required
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none placeholder:text-gray-400 font-medium"
                            placeholder="+251..."
                        />
                    </div>
                    <div className="group">
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-700 mb-1.5 transition-colors group-focus-within:text-blue-600"
                        >
                            Email <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none placeholder:text-gray-400 font-medium"
                            placeholder="name@example.com"
                        />
                    </div>
                </div>

                {/* Gender & DOB Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="group">
                        <label
                            htmlFor="gender"
                            className="block text-sm font-semibold text-gray-700 mb-1.5 transition-colors group-focus-within:text-blue-600"
                        >
                            Gender <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                id="gender"
                                name="gender"
                                required
                                value={formData.gender}
                                onChange={handleChange}
                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none appearance-none font-medium text-gray-700"
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div className="group">
                        <label
                            htmlFor="dateOfBirth"
                            className="block text-sm font-semibold text-gray-700 mb-1.5 transition-colors group-focus-within:text-blue-600"
                        >
                            Date of Birth <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            id="dateOfBirth"
                            name="dateOfBirth"
                            required
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 outline-none font-medium text-gray-700"
                        />
                    </div>
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0 active:shadow-md"
                    >
                        Confirm & Book Package
                    </button>
                </div>
            </form>
        </div>
    );
}
