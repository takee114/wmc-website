import clientPromise from '@/lib/mongodb';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const doctorId = url.searchParams.get("doctorId");
    const date = url.searchParams.get("date");

    if (!doctorId || !date) {
      return Response.json(
        { error: "Doctor ID and date are required" },
        { status: 400 }
      );
    }

    // Fetch doctor data from external API
    const response = await fetch(
      "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch doctors from external API");
    }

    const doctors = await response.json();

    // Find the specific doctor
    const doctorData = doctors.find((doctor) => doctor.id === doctorId);

    if (!doctorData) {
      return Response.json({ error: "Doctor not found" }, { status: 404 });
    }

    // Parse the date to get day of week (0 = Sunday, 1 = Monday, etc.)
    const requestDate = new Date(date);
    const dayOfWeek = requestDate.getDay();

    // Map day of week to day name
    const dayNames = [
      "sunday",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ];
    const dayName = dayNames[dayOfWeek];

    // Check if doctor is available on this day
    if (doctorData[dayName] !== "1") {
      return Response.json([]); // No availability for this day
    }

    // Get start and end times for the day
    const startTimeField = `availableStartTime${dayName.charAt(0).toUpperCase() + dayName.slice(1)}`;
    const endTimeField = `availableEndTime${dayName.charAt(0).toUpperCase() + dayName.slice(1)}`;

    const startTime = doctorData[startTimeField];
    const endTime = doctorData[endTimeField];

    // Skip if times are 00:00:00 (not available)
    if (startTime === "00:00:00" || endTime === "00:00:00") {
      return Response.json([]);
    }

    // Get existing appointments from MongoDB
    let bookedTimes = [];
    try {
      const client = await clientPromise;
      const db = client.db("healthcare");
      const collection = db.collection("appointments");

      const existingAppointments = await collection.find({
        doctorId: doctorId,
        appointmentDate: date,
        status: { $ne: "cancelled" }
      }).toArray();

      bookedTimes = existingAppointments.map((apt) => apt.appointmentTime);
    } catch (error) {
      console.error("Error fetching appointments from MongoDB:", error);
      bookedTimes = []; // If DB fails, treat as no booked slots
    }

    // Generate time slots with 30 minute intervals
    const timeSlots = generateTimeSlots(startTime, endTime, 30);

    // Filter out booked slots
    const availableSlots = timeSlots
      .filter((slot) => !bookedTimes.includes(slot))
      .map((time) => ({ time }));

    return Response.json(availableSlots);
  } catch (error) {
    console.error("Error fetching available slots:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

function generateTimeSlots(startTime, endTime, intervalMinutes) {
  const slots = [];

  // Parse time strings (format: "HH:MM" or "HH:MM:SS")
  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [endHour, endMinute] = endTime.split(":").map(Number);

  let currentHour = startHour;
  let currentMinute = startMinute;

  while (
    currentHour < endHour ||
    (currentHour === endHour && currentMinute < endMinute)
  ) {
    // Format time as HH:MM
    const timeString = `${currentHour.toString().padStart(2, "0")}:${currentMinute.toString().padStart(2, "0")}`;
    slots.push(timeString);

    // Add interval
    currentMinute += intervalMinutes;
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60);
      currentMinute = currentMinute % 60;
    }
  }

  return slots;
}
