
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
      gender: gender || null,
      phoneNumber: patientPhone,
      dob: dob || null,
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

    // The external API returns the hash directly as plain text
    const paymentHash = await response.text();
    console.log("Payment hash received from API:", paymentHash);

    // Trim any whitespace and validate it looks like a hash
    const cleanHash = paymentHash.trim();

    // Check if the API returned -2 (time slot not available)
    if (cleanHash === "-2") {
      console.log("Time slot not available");
      return Response.json({
        error: "Can't book appointment. Please choose another time."
      }, { status: 400 });
    }

    if (!cleanHash || cleanHash.length < 10) {
      console.error("Invalid hash received:", cleanHash);
      return Response.json({
        error: "Failed to get payment hash from appointment system"
      }, { status: 500 });
    }

    return Response.json({
      success: true,
      message: "Appointment booked successfully",
      paymentHash: cleanHash
    });
  } catch (error) {
    console.error("Error booking appointment:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
