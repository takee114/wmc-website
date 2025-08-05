"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const knowledgeBase = {
  branches: {
    boleRwanda: ["General Medicine", "Surgery", "Emergency Care"],
    boleBulbula: ["Maternity Care", "Pediatrics", "Neonatal Care"],
    gurdSholla: ["Cardiology", "Orthopedics", "Physiotherapy"],
  },
  contacts: {
    boleRwanda: "+251-911-111111",
    boleBulbula: "+251-911-222222",
    gurdSholla: "+251-911-333333",
  },
};

const branches = Object.keys(knowledgeBase.branches);

function detectBranch(message) {
  const lower = message.toLowerCase();
  return branches.find((b) => lower.includes(b.toLowerCase())) || "boleRwanda";
}

function detectIntent(message) {
  const msg = message.toLowerCase();
  if (/appointment|book|schedule/.test(msg)) return "appointment";
  if (/service|treatment/.test(msg)) return "services";
  if (/location|branch|where/.test(msg)) return "location";
  if (/doctor|specialist|physician/.test(msg)) return "specialist";
  return "general";
}

export async function handleChat(message, history = []) {
  const intent = detectIntent(message);
  const branch = detectBranch(message);

  try {
    switch (intent) {
      case "services": {
        const services = knowledgeBase.branches[branch];
        return `🏥 Services at ${formatBranch(branch)}:\n• ${services.join(
          "\n• "
        )}`;
      }

      case "location": {
        const contact = knowledgeBase.contacts[branch];
        return `📍 Contact for ${formatBranch(branch)}:\n📞 ${contact}`;
      }

      case "appointment": {
        const res = await fetch(
          "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
        );
        if (!res.ok) throw new Error("Failed to fetch appointments.");
        const data = await res.json();
        const formatted = data
          .map((a) => `- ${a.date} at ${a.time}`)
          .join("\n");
        return `📅 Available appointments:\n${formatted}`;
      }

      case "specialist": {
        const res = await fetch(
          "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
        );
        if (!res.ok) throw new Error("Failed to fetch specialists.");
        const data = await res.json();

        const formatDoctorSchedule = (doctor) => {
          const days = [
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "sunday",
          ];
          const schedule = days
            .filter((day) => doctor[day] === "1")
            .map((day) => {
              const start = doctor[`availableStartTime${capitalize(day)}`];
              const end = doctor[`availableEndTime${capitalize(day)}`];
              return `${capitalize(day)}: ${start?.slice(0, 5)} - ${end?.slice(
                0,
                5
              )}`;
            });

          return `👨‍⚕️ *${doctor.doctorName}* (${
            doctor.specialityTitle || "Specialist"
          })\n🧑‍🏥 Dept: ${
            doctor.doctorDepartment
          }\n🕒 Available:\n${schedule.join("\n")}`;
        };

        const formatted = data.map(formatDoctorSchedule).join("\n\n");
        return `🩺 *Available Specialists & Schedules:*\n\n${formatted}`;
      }

      case "general":
      default: {
        const systemPrompt = `You are a helpful and professional healthcare assistant working at a multi-branch medical center. Use the following knowledge when relevant:
- Branches: ${Object.keys(knowledgeBase.branches)
          .map((b) => formatBranch(b))
          .join(", ")}
- This user's likely location is: ${formatBranch(branch)}.

If the user asks something specific, answer accordingly. If unsure, always recommend visiting a healthcare provider.`;

        const result = await model.generateContent({
          contents: [
            // Instead of role: "system", send as first user message
            {
              role: "user",
              parts: [{ text: systemPrompt }],
            },
            ...history.map((msg) => ({
              role: msg.role,
              parts: [{ text: msg.text }],
            })),
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
        });

        const response = await result.response;
        const reply = response.candidates?.[0]?.content?.parts?.[0]?.text;
        return reply || "🤖 I’m sorry, I don’t have an answer to that.";
      }
    }
  } catch (err) {
    console.error("Chat error:", err);
    return "⚠️ Sorry, something went wrong. Please try again later.";
  }
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatBranch(branchKey) {
  return branchKey
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
}
