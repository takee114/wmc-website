
export async function POST(request) {
  try {
    const body = await request.json();
    const { doctorId, patientName, patientPhone, patientEmail, appointmentDate, appointmentTime, gender, dob } = body;

    if (!doctorId || !patientName || !patientPhone || !appointmentDate || !appointmentTime) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Format the appointment date and time for the external API
    const appointmentDateTime = `${appointmentDate} ${appointmentTime}:00`;

    // Prepare the data for the external API
    const appointmentData = {
      fullName: patientName,
      gender: gender || "M", // Default to Male if not provided
      phoneNumber: patientPhone,
      dob: dob || "1990-01-01", // Default date if not provided
      opdunitId: doctorId.toString(),
      appointmentDateTime: appointmentDateTime,
      branch: "",
      email: patientEmail || ""
    };

    // Make the request to the external API
    const response = await fetch("https://appointment.whethiopia.com/filter/makeAppointment.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(appointmentData),
    });

    if (!response.ok) {
      throw new Error(`External API responded with status: ${response.status}`);
    }

    const result = await response.json();

    // Check if the external API returned an error
    if (result.error || result.status === "error") {
      return Response.json({ 
        error: result.message || result.error || "Failed to book appointment" 
      }, { status: 400 });
    }

    return Response.json({
      success: true,
      message: "Appointment booked successfully",
      data: result
    });
  } catch (error) {
    console.error("Error booking appointment:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const doctorIdParam = url.searchParams.get("doctorId");
    const date = url.searchParams.get("date");

    if (!doctorIdParam || !date) {
      return Response.json({ error: "Doctor ID and date are required" }, { status: 400 });
    }

    // Since we're not using MongoDB anymore, we'll return an empty array
    // The available slots will be determined by the doctor's schedule from the external API
    return Response.json([]);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
