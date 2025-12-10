export const dynamic = "force-dynamic";
export async function GET(_req, { params }) {
  try {
    const { doctorId } = params;
    const response = await fetch(
      "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
    );
    if (!response.ok) {
      throw new Error("Failed to fetch doctors from external API");
    }
    const doctors = await response.json();

    const raw = doctors.find((d) => String(d.id) === String(doctorId));
    if (!raw) {
      return Response.json({ error: "Doctor not found" }, { status: 404 });
    }

    const doctor = {
      id: parseInt(raw.id),
      name: raw.doctorName,
      specialty: raw.specialityTitle || raw.doctorDepartment,
      department: raw.doctorDepartment,
      experience: raw.doctorExperience || null,
      price: raw.price || "0",
      photo: `https://appointment.whethiopia.com/images/${raw.id}.png`,
      schedule: {
        monday:
          raw.monday === "1"
            ? { available: true, startTime: raw.availableStartTimeMonday, endTime: raw.availableEndTimeMonday }
            : { available: false },
        tuesday:
          raw.tuesday === "1"
            ? { available: true, startTime: raw.availableStartTimeTuesday, endTime: raw.availableEndTimeTuesday }
            : { available: false },
        wednesday:
          raw.wednesday === "1"
            ? { available: true, startTime: raw.availableStartTimeWednesday, endTime: raw.availableEndTimeWednesday }
            : { available: false },
        thursday:
          raw.thursday === "1"
            ? { available: true, startTime: raw.availableStartTimeThursday, endTime: raw.availableEndTimeThursday }
            : { available: false },
        friday:
          raw.friday === "1"
            ? { available: true, startTime: raw.availableStartTimeFriday, endTime: raw.availableEndTimeFriday }
            : { available: false },
        saturday:
          raw.saturday === "1"
            ? { available: true, startTime: raw.availableStartTimeSaturday, endTime: raw.availableEndTimeSaturday }
            : { available: false },
        sunday:
          raw.sunday === "1"
            ? { available: true, startTime: raw.availableStartTimeSunday, endTime: raw.availableEndTimeSunday }
            : { available: false },
      },
    };

    return Response.json(doctor);
  } catch (e) {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
