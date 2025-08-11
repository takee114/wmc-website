import clientPromise, { getDb, ensureAppointmentsCollection } from '@/lib/mongodb';

export async function POST(request) {
  try {
    const body = await request.json();
    const { doctorId, patientName, patientPhone, patientEmail, appointmentDate, appointmentTime } = body;

    if (!doctorId || !patientName || !patientPhone || !appointmentDate || !appointmentTime) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = await getDb();
    await ensureAppointmentsCollection(db);
    const collection = db.collection("appointments");

    const doctorIdNum = Number(doctorId);

    const existingAppointment = await collection.findOne({
      doctorId: doctorIdNum,
      appointmentDate,
      appointmentTime,
      status: { $ne: "cancelled" },
    });

    if (existingAppointment) {
      return Response.json({ error: "This time slot is already booked" }, { status: 409 });
    }

    const appointment = {
      doctorId: doctorIdNum,
      patientName,
      patientPhone,
      patientEmail: patientEmail || null,
      appointmentDate,
      appointmentTime,
      status: "booked",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await collection.insertOne(appointment);

    return Response.json({
      success: true,
      appointmentId: result.insertedId,
      message: "Appointment booked successfully",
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

    const db = await getDb();
    await ensureAppointmentsCollection(db);
    const collection = db.collection("appointments");

    const doctorIdNum = Number(doctorIdParam);

    const appointments = await collection
      .find({
        doctorId: doctorIdNum,
        appointmentDate: date,
        status: { $ne: "cancelled" },
      })
      .toArray();

    return Response.json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
