export function matchIntent(message) {
  const msg = message.toLowerCase();

  if (msg.includes("appointment") || msg.includes("book")) return "appointment";
  if (msg.includes("service") || msg.includes("treatment")) return "services";
  if (msg.includes("location") || msg.includes("branch")) return "location";
  if (msg.includes("doctor") || msg.includes("specialist")) return "specialist";

  return "general"; // fallback to GPT
}
