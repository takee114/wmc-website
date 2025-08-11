export async function POST(req) {
  const body = await req.json();
  const { message } = body;

  if (!message) {
    return new Response(JSON.stringify({ error: "Message is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // Forward cookies from the browser to the backend
    const cookieHeader = req.headers.get("cookie") || "";

    const backendRes = await fetch("http://localhost:4000/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: cookieHeader,
      },
      body: JSON.stringify({ question: message }),
      credentials: "include",
    });

    const data = await backendRes.json();

    // Forward Set-Cookie header from backend to browser
    const setCookieHeader = backendRes.headers.get("set-cookie");

    const formatted =
      typeof data.answer === "string"
        ? data.answer
        : Array.isArray(data.answer)
        ? "• " + data.answer.join("\n• ")
        : data.response || "⚠️ No meaningful response received.";

    const headers = { "Content-Type": "application/json" };
    if (setCookieHeader) {
      headers["Set-Cookie"] = setCookieHeader;
    }

    return new Response(JSON.stringify({ response: formatted }), {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error("Search API error:", error);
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
