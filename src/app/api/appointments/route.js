export async function POST(request) {
  try {
    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error("Failed to parse request body:", parseError);
      return Response.json({
        error: "Invalid request format. Please provide valid JSON data."
      }, { status: 400 });
    }

    const { doctorId, patientName, patientPhone, patientEmail, appointmentDate, appointmentTime, gender, dob } = body;

    // Validate required fields
    const missingFields = [];
    if (!doctorId) missingFields.push("doctorId");
    if (!patientName) missingFields.push("patientName");
    if (!patientPhone) missingFields.push("patientPhone");
    if (!appointmentDate) missingFields.push("appointmentDate");
    if (!appointmentTime) missingFields.push("appointmentTime");

    if (missingFields.length > 0) {
      console.error("Missing required fields:", missingFields);
      return Response.json({
        error: `Missing required fields: ${missingFields.join(", ")}`,
        missingFields
      }, { status: 400 });
    }

    // Validate phone number format (basic validation)
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(patientPhone)) {
      return Response.json({
        error: "Invalid phone number format"
      }, { status: 400 });
    }

    // Validate email format if provided
    if (patientEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(patientEmail)) {
        return Response.json({
          error: "Invalid email format"
        }, { status: 400 });
      }
    }

    // Format the appointment date and time for the external API
    const appointmentDateTime = `${appointmentDate} ${appointmentTime}:00`;

    // Prepare the data for the external API
    const appointmentData = {
      fullName: patientName.trim(),
      gender: gender || null,
      phoneNumber: patientPhone.trim(),
      dob: dob || null,
      opdunitId: doctorId.toString(),
      appointmentDateTime: appointmentDateTime,
      branch: "",
      email: patientEmail ? patientEmail.trim() : ""
    };

    console.log("Booking appointment with data:", {
      ...appointmentData,
      phoneNumber: "***" // Hide sensitive data in logs 
    });

    // Make the request to the external API with timeout
    let response;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

      response = await fetch("https://appointment.whethiopia.com/filter/makeAppointment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
    } catch (fetchError) {
      console.error("Failed to connect to appointment system:", fetchError);
      if (fetchError.name === 'AbortError') {
        return Response.json({
          error: "Request timeout. The appointment system is taking too long to respond. Please try again."
        }, { status: 504 });
      }
      return Response.json({
        error: "Unable to connect to the appointment system. Please check your internet connection and try again."
      }, { status: 503 });
    }

    // Check if external API responded successfully
    if (!response.ok) {
      console.error(`External API error: ${response.status} ${response.statusText}`);
      return Response.json({
        error: `Appointment system error (${response.status}). Please try again later.`
      }, { status: 502 });
    }

    // The external API returns the hash directly as plain text
    let paymentHash;
    try {
      paymentHash = await response.text();
    } catch (textError) {
      console.error("Failed to read response from appointment system:", textError);
      return Response.json({
        error: "Failed to process appointment system response"
      }, { status: 500 });
    }

    console.log("Raw response from appointment API:", paymentHash);

    // Trim any whitespace
    const cleanHash = paymentHash.trim();

    // Check if the API returned -2 (time slot not available)
    if (cleanHash === "-2") {
      console.log("Time slot not available for:", appointmentDateTime);
      return Response.json({
        code: -2,
        error: "This time slot is no longer available. Please select a different time.",
        slotUnavailable: true
      }, { status: 409 }); // 409 Conflict
    }

    // Check if the API returned -1 or other error codes
    if (cleanHash.startsWith("-")) {
      console.error("Appointment system returned error code:", cleanHash);
      return Response.json({
        code: parseInt(cleanHash),
        error: "Unable to book appointment. Please try a different time slot.",
        systemError: true
      }, { status: 422 }); // 422 Unprocessable Entity
    }

    // Validate hash format
    if (!cleanHash || cleanHash.length < 10) {
      console.error("Invalid or empty hash received:", cleanHash);
      return Response.json({
        error: "Received invalid confirmation from appointment system. Please try again."
      }, { status: 500 });
    }

    // Success response
    console.log("Appointment booked successfully. Hash:", cleanHash.substring(0, 8) + "...");
    return Response.json({
      success: true,
      message: "Appointment booked successfully",
      paymentHash: cleanHash,
      appointmentDateTime: appointmentDateTime
    }, { status: 201 }); // 201 Created

  } catch (error) {
    console.error("Unexpected error in appointment booking:", error);
    return Response.json({
      error: "An unexpected error occurred. Please try again.",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const paymentHash = url.searchParams.get("hash");

    if (!paymentHash) {
      return Response.json({
        error: "Payment hash is required"
      }, { status: 400 });
    }

    // Validate hash format
    if (paymentHash.length < 10) {
      return Response.json({
        error: "Invalid payment hash format"
      }, { status: 400 });
    }

    console.log("Checking payment status for hash:", paymentHash.substring(0, 8) + "...");

    // Call the external API to check payment status with timeout
    let response;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

      response = await fetch(
        `http://appointment.whethiopia.com/filter/check_pasd39sjsa_sasenA.php?id=${paymentHash}`,
        { signal: controller.signal }
      );

      clearTimeout(timeoutId);
    } catch (fetchError) {
      console.error("Failed to check payment status:", fetchError);
      if (fetchError.name === 'AbortError') {
        return Response.json({
          error: "Request timeout. Please try again."
        }, { status: 504 });
      }
      return Response.json({
        error: "Unable to connect to payment verification system"
      }, { status: 503 });
    }

    if (!response.ok) {
      console.error(`Payment check API error: ${response.status}`);
      return Response.json({
        error: "Failed to verify payment status"
      }, { status: 502 });
    }

    const data = await response.json();
    console.log("Payment status:", data.paymentDone ? "PAID" : "PENDING");

    return Response.json({
      success: true,
      paymentDone: data.paymentDone || false,
      appointmentDetails: {
        opdUnit: data.opdUnit,
        dateOfAppointment: data.dateOfAppointment,
        fullName: data.fullName,
        telephone: data.telephone,
        email: data.email
      }
    });
  } catch (error) {
    console.error("Error checking payment status:", error);
    return Response.json({
      error: "Failed to check payment status",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}
