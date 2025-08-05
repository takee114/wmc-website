import { NextResponse } from "next/server";
import { matchIntent } from "@/lib/matchIntent";
import { getBranchServices, getContactInfo } from "@/lib/knowledgeBase";
import { askGPT } from "@/lib/openaiClient";
import { appointmentApi } from "@/utils/apiRoutes";

export async function POST(req) {
  const { message } = await req.json();
  const intent = matchIntent(message);

  if (intent === "services") {
    return NextResponse.json({ reply: "🏥 Services:\n" + Object.entries(getBranchServices("bole rwanda")).join(", ") });
  }

  if (intent === "location") {
    return NextResponse.json({ reply: "📍 Contact:\n" + getContactInfo("bole rwanda") });
  }

  if (intent === "appointment") {
    const res = await fetch(`${appointmentApi}/2`);
    const data = await res.json();
    return NextResponse.json({ reply: `📅 Appointment Info:\n${JSON.stringify(data, null, 2)}` });
  }

  if (intent === "general") {
    const answer = await askGPT(message);
    return NextResponse.json({ reply: answer });
  }

  return NextResponse.json({ reply: "Let me help you with that!" });
}
