const express = require("express");
const axios = require("axios");
const { NlpManager } = require("node-nlp");
const cookieParser = require("cookie-parser");
const { v4: uuidv4 } = require("uuid");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const app = express();
app.use(express.json());
app.use(cookieParser());

const branches = {
  "Rwanda Branch": [
    "Internal Medicine",
    "Obstetrics and Gynecology",
    "Pediatrics",
    "Pulmonology",
    "Gastroenterology",
    "Nephrology",
    "Endocrinology",
    "Neurology",
    "Oncology",
    "Cardiology",
    "Rheumatology",
    "ENT",
    "Hematology",
    "Psychiatry",
    "Dermatology",
    "Dialysis",
    "Endoscopy",
    "Spirometry",
    "Adult ICU",
    "Out Patient Department",
    "Emergency Services",
    "Imaging Services",
    "Laboratory Services",
    "NICU",
    "Advanced Life Support Ambulance Services",
    "Travel Medicine",
  ],
  "Bulbula Branch": [
    "General Surgery",
    "Orthopedic Surgery",
    "Laparoscopic Surgery",
    "Endocrine Surgery",
    "Plastic Surgery",
    "Vascular Surgery",
    "ENT Surgery",
    "Neurosurgery",
    "Hip and Knee Replacement Surgery",
    "Uro-surgery",
    "Hepatobiliary surgery",
    "Colorectal Surgery",
    "Pediatrics Surgery",
    "Internal Medicine",
    "Obstetrics and Gynecology",
    "Pediatrics",
    "Out Patient Department",
    "Emergency Services",
    "Adult ICU",
    "Laboratory Services",
    "Advanced Life Support Ambulance Services",
  ],
};

const contacts = ["6511", "+251-939515151", "+251-939525252"];

const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const manager = new NlpManager({ languages: ["en"], nlu: { log: false } });

let cachedDoctors = [];
const sessionMemory = {}; // Session memory for multi-turn context

const setupNLP = async () => {
  const { data: doctors } = await axios.get(
    "https://appointment.whethiopia.com/filter/getAppointmentOpdUnitList.php"
  );
  cachedDoctors = doctors;

  // Entities
  days.forEach((day) => manager.addNamedEntityText("day", day, ["en"], [day]));

  const doctorNames = [
    ...new Set(doctors.map((d) => d.doctorName.split(" (")[0])),
  ];
  doctorNames.forEach((name) =>
    manager.addNamedEntityText("doctor", name, ["en"], [name])
  );

  const specialties = [
    ...new Set(
      doctors.map((d) => d.specialityTitle?.toLowerCase()).filter(Boolean)
    ),
  ];
  specialties.forEach((spec) =>
    manager.addNamedEntityText("specialty", spec, ["en"], [spec])
  );

  // Intents
  manager.addDocument(
    "en",
    "when is %doctor% available",
    "doctor.availability"
  );
  manager.addDocument("en", "availability of %doctor%", "doctor.availability");
  manager.addDocument(
    "en",
    "what day can I visit %doctor%",
    "doctor.availability"
  );
  manager.addDocument("en", "doctor working on %day%", "doctor.by_day");
  manager.addDocument(
    "en",
    "which doctors are available on %day%",
    "doctor.by_day"
  );
  manager.addDocument(
    "en",
    "show doctors for %specialty%",
    "doctor.by_specialty"
  );
  manager.addDocument("en", "who is the %specialty%", "doctor.by_specialty");
  manager.addDocument(
    "en",
    "i want to see a %specialty%",
    "doctor.by_specialty"
  );

  manager.addDocument("en", "which branches do you have", "list.branches");
  manager.addDocument("en", "what branches do you have", "list.branches");

  manager.addDocument("en", "services in rwanda", "services.rwanda");
  manager.addDocument(
    "en",
    "departments in bulbula branch",
    "services.bulbula"
  );

  manager.addDocument("en", "list doctors", "list.doctors");

  manager.addDocument("en", "emergency number", "emergency.contact");
  manager.addDocument(
    "en",
    "how do I contact in emergency",
    "emergency.contact"
  );

  manager.addDocument("en", "schedule for %doctor%", "doctor.availability");
  manager.addDocument(
    "en",
    "show schedule for %doctor%",
    "doctor.availability"
  );
  manager.addDocument("en", "doctor %doctor% schedule", "doctor.availability");
  manager.addDocument(
    "en",
    "what is the schedule for %doctor%",
    "doctor.availability"
  );
  manager.addDocument(
    "en",
    "doctor %specialty% schedule",
    "doctor.by_specialty"
  );
  manager.addDocument("en", "schedule for %specialty%", "doctor.by_specialty");
  manager.addDocument(
    "en",
    "show schedule for %specialty%",
    "doctor.by_specialty"
  );

  await manager.train();
  await manager.save();
};

setupNLP();

// Pronoun resolution layer
function resolvePronouns(input, memory) {
  let output = input;

  // Plural doctor pronouns
  if (memory.doctors && memory.doctors.length > 1) {
    output = output.replace(
      /\b(they|them|those doctors|these doctors|doctors)\b/gi,
      memory.doctors.join(", ")
    );
  }

  // Singular doctor pronouns
  if (memory.doctor) {
    output = output.replace(
      /\b(him|her|that doctor|he|she|this doctor|doctor)\b/gi,
      memory.doctor
    );
  }

  if (memory.specialty) {
    output = output.replace(
      /\b(that specialty|this specialty|specialist|specialty)\b/gi,
      memory.specialty
    );
  }

  if (memory.day) {
    output = output.replace(/\b(that day|this day|day)\b/gi, memory.day);
  }

  return output;
}

app.post("/search", async (req, res) => {
  let sessionId = req.cookies.sessionId;

  // Create session if missing
  if (!sessionId) {
    sessionId = uuidv4();
    res.cookie("sessionId", sessionId, {
      httpOnly: true,
      maxAge: 5 * 60 * 1000, // 5 minutes
    });
  }

  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "No question provided" });

  if (!sessionMemory[sessionId]) sessionMemory[sessionId] = {};
  const memory = sessionMemory[sessionId];

  // Resolve pronouns with memory
  const resolvedQuestion = resolvePronouns(question, memory);
  const result = await manager.process("en", resolvedQuestion);
  const { intent, entities } = result;

  // Save detected entities
  entities.forEach((e) => {
    memory[e.entity] = e.sourceText;
  });

  // Static Intents
  if (intent === "list.branches") {
    return res.json({ answer: Object.keys(branches) });
  }

  if (intent === "services.rwanda") {
    return res.json({ answer: branches["Rwanda Branch"] });
  }

  if (intent === "services.bulbula") {
    return res.json({ answer: branches["Bulbula Branch"] });
  }

  if (intent === "emergency.contact") {
    return res.json({ answer: `Call: ${contacts.join(", ")}` });
  }

  if (intent === "list.doctors") {
    return res.json({ answer: cachedDoctors.map((d) => d.doctorName) });
  }

  // Doctor Availability
  if (intent === "doctor.availability") {
    let doctorNames = [];

    // Always prefer memory.doctors if present and > 1
    if (memory.doctors && memory.doctors.length > 1) {
      doctorNames = memory.doctors;
    } else if (entities.find((e) => e.entity === "doctor")) {
      doctorNames = [entities.find((e) => e.entity === "doctor").sourceText];
    } else if (memory.doctor) {
      doctorNames = [memory.doctor];
    }

    if (doctorNames.length === 0)
      return res.json({ answer: "Please provide a doctor's name." });

    const answers = [];
    for (const name of doctorNames) {
      const doctor = cachedDoctors.find((d) =>
        d.doctorName.toLowerCase().includes(name.toLowerCase())
      );
      if (!doctor) {
        answers.push(`Doctor "${name}" not found.`);
        continue;
      }
      const availability = days
        .filter((day) => doctor[day] === "1")
        .map((day) => {
          const start = doctor[`availableStartTime${capitalize(day)}`];
          const end = doctor[`availableEndTime${capitalize(day)}`];
          return `${capitalize(day)}: ${start} - ${end}`;
        });
      answers.push(
        `${doctor.doctorName} is available on:`,
        ...availability,
        ""
      );
    }

    return res.json({ answer: answers });
  }

  // Doctors by Day
  if (intent === "doctor.by_day") {
    const day =
      entities.find((e) => e.entity === "day")?.sourceText?.toLowerCase() ||
      memory.day;
    if (!day || !days.includes(day)) {
      return res.json({ answer: "Please specify a valid day." });
    }

    const availableDoctors = cachedDoctors
      .filter((d) => d[day] === "1")
      .map((d) => `${d.doctorName} (${d.doctorDepartment})`);

    if (availableDoctors.length === 0) {
      return res.json({
        answer: `No doctors available on ${capitalize(day)}.`,
      });
    }

    return res.json({ answer: availableDoctors });
  }

  // Doctors by Specialty
  if (intent === "doctor.by_specialty") {
    const specialty =
      entities
        .find((e) => e.entity === "specialty")
        ?.sourceText?.toLowerCase() || memory.specialty;
    if (!specialty) return res.json({ answer: "Please specify a specialty." });

    const matches = cachedDoctors.filter((d) => {
      const spec = d.specialityTitle?.toLowerCase() || "";
      const dept = d.doctorDepartment?.toLowerCase() || "";
      return spec.includes(specialty) || dept.includes(specialty);
    });

    if (matches.length === 0) {
      return res.json({
        answer: `No doctors found for specialty: ${specialty}`,
      });
    }

    // Store doctor(s) in memory
    if (matches.length === 1) {
      memory.doctor = matches[0].doctorName.split(" (")[0];
      delete memory.doctors;
    } else {
      memory.doctors = matches.map((d) => d.doctorName.split(" (")[0]);
      delete memory.doctor;
    }

    return res.json({
      answer: matches.map((d) => `${d.doctorName} (${d.doctorDepartment})`),
    });
  }

  return res.json({ answer: "Sorry, I didn't understand. Can you rephrase?" });
});

// Optional session reset
app.post("/reset", (req, res) => {
  const sessionId = req.cookies.sessionId;
  if (sessionId && sessionMemory[sessionId]) {
    delete sessionMemory[sessionId];
  }
  res.clearCookie("sessionId");
  res.json({ success: true });
});

app.post("/gemini", async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message) return res.status(400).json({ error: "No message provided" });

  try {
    // Compose a detailed system prompt for Washington Healthcare Assistant
    const systemPrompt = `
You are Washington, a helpful and professional healthcare assistant working at a multi-branch Helathcare in Ethiopia.
You answer general healthcare questions, as well as questions about doctors, specialties, services, departments, branches, and emergency contacts.
Available branches:
${Object.entries(branches)
  .map(
    ([branch, services]) =>
      `- ${branch}: ${services.slice(0, 5).join(", ")}${
        services.length > 5 ? ", ..." : ""
      }`
  )
  .join("\n")}
Emergency contacts: ${contacts.join(", ")}

If you do not know the answer, politely say so and suggest contacting the medical center directly.
`;

    const result = await model.generateContent({
      contents: [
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
    res.json({ answer: reply || "Sorry, I don't have an answer for that." });
  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({ error: "Gemini API error" });
  }
});

app.listen(4000, () => {
  console.log("✅ NLP expert system running on http://localhost:4000");
});
