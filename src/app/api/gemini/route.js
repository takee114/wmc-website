export async function POST(req) {
  const body = await req.json();
  const { message, history = [] } = body;
  const BACKEND_URL = process.env.BACKEND_URL;
  if (!message) {
    return new Response(JSON.stringify({ error: "Message is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const response = await fetch(`${BACKEND_URL}/gemini`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });

    const data = await response.json();

    const formatted =
      typeof data.answer === "string"
        ? data.answer
        : Array.isArray(data.answer)
        ? "• " + data.answer.join("\n• ")
        : data.response || "⚠️ No meaningful response received.";

    return new Response(JSON.stringify({ response: formatted }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return new Response(
      JSON.stringify({
        response: "⚠️ Something went wrong. Please try again later.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
