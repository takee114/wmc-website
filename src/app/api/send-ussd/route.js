
export async function POST(request) {
    try {
        const body = await request.json();
        const { paymentHash } = body;

        if (!paymentHash) {
            return Response.json({ error: "Payment hash is required" }, { status: 400 });
        }

        // Call the external API to send USSD push
        const response = await fetch(
            `http://appointment.whethiopia.com/filter/generate_request_djebe.php?id=${paymentHash}`
        );

        if (!response.ok) {
            throw new Error(`External API responded with status: ${response.status}`);
        }

        const data = await response.json();
        console.log("USSD push response:", data);

        return Response.json({
            success: true,
            message: "USSD push sent successfully",
            data: data
        });
    } catch (error) {
        console.error("Error sending USSD push:", error);
        return Response.json({ error: "Failed to send USSD push" }, { status: 500 });
    }
}
