
import { getDoctors } from "@/lib/doctors";
import DoctorsClient from "./DoctorsClient";

export const dynamic = "force-dynamic";

export default async function DoctorsPage() {
  const doctors = await getDoctors();

  return <DoctorsClient initialDoctors={doctors} />;
}
