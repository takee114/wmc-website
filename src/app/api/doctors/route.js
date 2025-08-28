export const dynamic = "force-dynamic";
export async function GET(request) {
  try {
    const response = await fetch(
      "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch doctors from external API");
    }

    const doctors = await response.json();

    // Transform the external API data to our format
    const transformedDoctors = doctors.map((doctor) => ({
      id: parseInt(doctor.id),
      name: doctor.doctorName,
      specialty: doctor.specialityTitle || doctor.doctorDepartment,
      department: doctor.doctorDepartment,
      experience: doctor.doctorExperience || null,
      photo: `https://appointment.whethiopia.com/images/${doctor.id}.png`,
      schedule: {
        monday:
          doctor.monday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeMonday,
                endTime: doctor.availableEndTimeMonday,
              }
            : { available: false },
        tuesday:
          doctor.tuesday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeTuesday,
                endTime: doctor.availableEndTimeTuesday,
              }
            : { available: false },
        wednesday:
          doctor.wednesday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeWednesday,
                endTime: doctor.availableEndTimeWednesday,
              }
            : { available: false },
        thursday:
          doctor.thursday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeThursday,
                endTime: doctor.availableEndTimeThursday,
              }
            : { available: false },
        friday:
          doctor.friday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeFriday,
                endTime: doctor.availableEndTimeFriday,
              }
            : { available: false },
        saturday:
          doctor.saturday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeSaturday,
                endTime: doctor.availableEndTimeSaturday,
              }
            : { available: false },
        sunday:
          doctor.sunday === "1"
            ? {
                available: true,
                startTime: doctor.availableStartTimeSunday,
                endTime: doctor.availableEndTimeSunday,
              }
            : { available: false },
      },
    }));

    // Apply filters if provided
    const url = new URL(request.url);
    const specialty = url.searchParams.get("specialty");
    const search = url.searchParams.get("search");

    let filteredDoctors = transformedDoctors;

    if (specialty) {
      filteredDoctors = filteredDoctors.filter((doctor) =>
        doctor.specialty.toLowerCase().includes(specialty.toLowerCase()),
      );
    }

    if (search) {
      filteredDoctors = filteredDoctors.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(search.toLowerCase()) ||
          doctor.specialty.toLowerCase().includes(search.toLowerCase()) ||
          doctor.department.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return Response.json(filteredDoctors);
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return Response.json({ error: "Failed to fetch doctors" }, { status: 500 });
  }
}

// export async function POST(request) {
//   try {
//     const body = await request.json();
//     const {
//       name,
//       specialty,
//       photo,
//       experience,
//       qualifications,
//       phone,
//       email,
//       location,
//     } = body;

//     // Validate required fields
//     if (!name || !specialty) {
//       return Response.json(
//         {
//           error: "Name and specialty are required",
//         },
//         { status: 400 },
//       );
//     }

//     // For now, just return success without saving to database
//     // You can implement MongoDB storage here if needed
//     return Response.json({
//       success: true,
//       message: "Doctor created successfully (not saved to database)",
//     });
//   } catch (error) {
//     console.error("Error creating doctor:", error);
//     return Response.json({ error: "Internal server error" }, { status: 500 });
//   }
// }
