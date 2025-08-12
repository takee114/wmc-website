// app/api/reset/route.js

// Assuming sessionMemory is defined somewhere globally or imported
import { cookies } from "next/headers";

// You must have a global/session memory map to hold session data
const sessionMemory = global.sessionMemory || (global.sessionMemory = {});

export async function POST() {
  const cookieStore = cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  if (sessionId && sessionMemory[sessionId]) {
    delete sessionMemory[sessionId];
  }

  // Clear the sessionId cookie
  cookieStore.set({
    name: "sessionId",
    value: "",
    path: "/",
    maxAge: 0,
  });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
