"use client";
import SecondNaveBar from "@/components/SecondNavBar";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";

function DoctorsClient({ initialDoctors }) {
    const [selectedSpecialties, setSelectedSpecialties] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [doctors, setDoctors] = useState(initialDoctors); // Initialize with server data
    const [isSpecialtyCollapsed, setIsSpecialtyCollapsed] = useState(true);
    const [specialtiesHeight, setSpecialtiesHeight] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const specialtiesRef = useRef(null);
    const router = useRouter();

    // Detect mobile on client
    useEffect(() => {
        if (typeof window !== "undefined") {
            const checkMobile = () => setIsMobile(window.innerWidth < 1024);
            checkMobile();
            window.addEventListener("resize", checkMobile);
            return () => window.removeEventListener("resize", checkMobile);
        }
    }, []);

    const normalizeSpecialties = (specialty) => {
        if (!specialty) return [];
        const specialtyMap = {
            "internal medicine": "Internal Medicine",
            pulmonology: "Pulmonology",
            "critical care": "Critical Care",
            "orthopedic surgeon": "Orthopedic Surgeon",
            orthopedic: "Orthopedic Surgeon",
            orthopaedic: "Orthopedic Surgeon",
            cardiology: "Cardiology",
            dermatology: "Dermatology",
            neurology: "Neurology",
            pediatrics: "Pediatrics",
            psychiatry: "Psychiatry",
            "general surgery": "General Surgery",
            surgery: "General Surgery",
            gynecology: "Gynecology",
            obstetrics: "Obstetrics & Gynecology",
            "obstetrics and gynecology": "Obstetrics & Gynecology",
            "obstetrics & gynecology": "Obstetrics & Gynecology",
            ophthalmology: "Ophthalmology",
            ent: "ENT",
            otolaryngology: "ENT",
            urology: "Urology",
            oncology: "Oncology",
            radiology: "Radiology",
            anesthesiology: "Anesthesiology",
            "emergency medicine": "Emergency Medicine",
            "family medicine": "Family Medicine",
        };

        const raw = String(specialty).replace(/\s+/g, " ").trim();
        const parts = raw.split(/\s*\/\s*|\s*,\s*/);
        const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

        const mapped = parts
            .map((p) => p.toLowerCase().trim())
            .filter(Boolean)
            .map((p) => specialtyMap[p] ?? titleCase(p));

        const rawLower = raw.toLowerCase();
        if (rawLower.includes("internal medicine") && !mapped.includes("Internal Medicine")) {
            mapped.push("Internal Medicine");
        }
        if ((rawLower.includes("orthopedic") || rawLower.includes("orthopaedic")) && !mapped.includes("Orthopedic Surgeon")) {
            mapped.push("Orthopedic Surgeon");
        }

        return Array.from(new Set(mapped));
    };

    // Enhance doctors with normalized specialties if not already done on server (but server just passes raw usually unless we transform there)
    // Let's do it on init for consistency
    const enhancedDoctors = doctors.map((doctor) => ({
        ...doctor,
        normalizedSpecialties: normalizeSpecialties(doctor.specialityTitle?.trim()),
    }));

    const specialties = Array.from(
        new Set(
            enhancedDoctors.flatMap((doc) => doc.normalizedSpecialties || []).filter(Boolean)
        )
    ).sort();

    const handleSpecialtyChange = (specialty) => {
        setSelectedSpecialties((prev) => {
            const updated = prev.includes(specialty)
                ? prev.filter((s) => s !== specialty)
                : [...prev, specialty];

            if (isMobile) {
                setIsSpecialtyCollapsed(true);
            }

            return updated;
        });
    };

    const filteredDoctors = enhancedDoctors
        .filter((doctor) => {
            const matchesSpecialty =
                selectedSpecialties.length === 0 ||
                (doctor.normalizedSpecialties || []).some((s) =>
                    selectedSpecialties.includes(s)
                );

            const term = searchTerm.toLowerCase();
            const matchesSearch =
                doctor.doctorName.toLowerCase().includes(term) ||
                doctor.doctorDepartment.toLowerCase().includes(term) ||
                (doctor.specialityTitle?.toLowerCase() || "").includes(term) ||
                (doctor.normalizedSpecialties || []).some((s) =>
                    s.toLowerCase().includes(term)
                );

            return matchesSpecialty && matchesSearch;
        })
        .sort((a, b) => a.doctorName.localeCompare(b.doctorName));

    // Measure specialties list height for animation
    useEffect(() => {
        if (specialtiesRef.current) {
            setSpecialtiesHeight(specialtiesRef.current.scrollHeight);
        }
    }, [specialties, selectedSpecialties]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <SecondNaveBar />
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
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-[#0A3161] flex items-center">
                                    <i className="fas fa-filter mr-3 text-[#1C603B]"></i>
                                    Filter by Specialty
                                </h2>
                                <button
                                    className="lg:hidden text-[#0A3161] text-xl font-bold"
                                    onClick={() => setIsSpecialtyCollapsed(!isSpecialtyCollapsed)}
                                >
                                    <i className={`fas ${isSpecialtyCollapsed ? "fa-chevron-down" : "fa-chevron-up"}`}></i>
                                </button>
                            </div>

                            <div
                                className="overflow-hidden transition-all duration-300 lg:overflow-visible lg:h-auto"
                                style={{
                                    height: isSpecialtyCollapsed && isMobile ? 0 : specialtiesHeight,
                                }}
                            >
                                <div ref={specialtiesRef}>
                                    <div
                                        className="space-y-2 max-h-96 overflow-y-auto pr-2"
                                        style={{ scrollbarWidth: "thin" }}
                                    >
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
                                            onClick={() => {
                                                setSelectedSpecialties([]);
                                                if (isMobile) {
                                                    setIsSpecialtyCollapsed(true);
                                                }
                                            }}
                                            className="mt-6 w-full bg-[#8A181A] hover:bg-[#8A181A]/90 text-white py-3 px-4 rounded-lg transition-all duration-200 font-semibold"
                                        >
                                            <i className="fas fa-times mr-2"></i>
                                            Clear All Filters
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Doctors Grid */}
                    <div className="lg:w-3/4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {filteredDoctors.map((doctor) => (
                                <div
                                    key={doctor.id}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-[#1C603B]"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="relative w-24 h-24 flex-shrink-0">
                                                <Image
                                                    src={
                                                        doctor.picture
                                                            ? doctor.picture
                                                            : `https://appointment.whethiopia.com/images/${doctor.id}.png`
                                                    }
                                                    alt={doctor.doctorName}
                                                    fill
                                                    className="rounded-full object-cover border-4 border-[#0A3161]/20"
                                                    sizes="96px"
                                                    onError={(e) => {
                                                        // Basic error handling for Next.js Image
                                                        // For static placeholder, we can set it in src if we knew before hand
                                                        // But here we rely on the primary src mostly.
                                                        // If we really need fallback, we might stick to img or complex state, 
                                                        // but optimizing implies using next/image. 
                                                        // I will leave it as is for now as directed in previous step.
                                                    }}
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-[#0A3161] mb-1">
                                                    {doctor.doctorName}
                                                </h3>
                                                <p className="text-[#1C603B] font-semibold text-lg mb-2">
                                                    {(doctor.normalizedSpecialties &&
                                                        doctor.normalizedSpecialties.join(" / ")) ||
                                                        doctor.specialityTitle ||
                                                        doctor.doctorDepartment}
                                                </p>
                                                <p className="text-gray-600 text-sm mb-1">
                                                    <i className="fas fa-building mr-2 text-[#0A3161]"></i>
                                                    {doctor.doctorDepartment}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mb-4 p-3 bg-[#1C603B]/10 rounded-lg border border-[#B98e2E]">
                                            <div className="flex flex-wrap gap-2 items-center">
                                                <i className="fas fa-calendar-check text-[#B98e2E] text-lg"></i>
                                                {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
                                                    .filter((day) => doctor[day] === "1" || doctor[day] === "2")
                                                    .map((day) => {
                                                        const start = doctor[`availableStartTime${capitalize(day)}`];
                                                        const end = doctor[`availableEndTime${capitalize(day)}`];
                                                        return (
                                                            <span
                                                                key={day}
                                                                className="px-2 py-1 rounded bg-[#B98e2E]/10 border border-[#B98e2E] text-[#B98e2E] text-xs font-medium"
                                                            >
                                                                {capitalize(day).slice(0, 3)}: {start} - {end}
                                                            </span>
                                                        );
                                                    })}
                                            </div>
                                        </div>
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() =>
                                                    router.push(`/doctors/appointment/${doctor.id}`)
                                                }
                                                className="flex-1 bg-[#0A3161] hover:bg-[#0A3161]/90 text-white py-3 px-4 rounded-lg transition-all duration-200 font-semibold text-center"
                                            >
                                                <i className="fas fa-calendar-plus mr-2"></i>
                                                Book Appointment
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {filteredDoctors.length === 0 && (
                            <div className="text-center py-16 bg-white rounded-xl shadow-lg border-t-4 border-[#0A3161]">
                                <div className="text-[#0A3161]/40 text-8xl mb-6">
                                    <i className="fas fa-user-md"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-[#0A3161] mb-4">
                                    No doctors found
                                </h3>
                                <p className="text-gray-600 text-lg mb-6">
                                    Try adjusting your search terms or specialty filters to see more results.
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
    );
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export default DoctorsClient;
