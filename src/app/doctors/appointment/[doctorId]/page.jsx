
import { getDoctorById } from "@/lib/doctors";
import AppointmentClient from "./AppointmentClient";
import { ArrowLeft } from "lucide-react";

export default async function AppointmentPage({ params }) {
  const { doctorId } = params;
  const doctor = await getDoctorById(doctorId);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#8A181A] text-xl font-semibold mb-4">
            Doctor not found
          </div>
          <a
            href="/doctors"
            className="inline-flex items-center bg-[#0A3161] text-white px-6 py-2 rounded-lg hover:bg-[#0A3161]/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Doctors
          </a>
        </div>
      </div>
    );
  }

  return <AppointmentClient doctor={doctor} doctorId={doctorId} />;
}
