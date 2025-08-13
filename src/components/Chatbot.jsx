// Chatbot.jsx
"use client";

import { useEffect, useRef, useState } from "react";


const intentsList = [
  "When is Dr. available",
  "Availability of Dr.",
  "What day can I visit Dr.",
  "Doctor working on %day%",
  "Which doctors are available on %day%",
  "Show doctors for %specialty%",
  "Who is the %specialty%",
  "I want to see a %specialty%",
  "Which branches do you have",
  "What branches do you have",
  "Services in Rwanda",
  "Departments in Bulbula branch",
  "List doctors",
  "Emergency number",
  "How do I contact in emergency",
  "Schedule for %doctor%",
  "Show schedule for %doctor%",
  "Doctor schedule",
  "What is the schedule for %doctor%",
  "Doctor %specialty% schedule",
  "Schedule for %specialty%",
  "Show schedule for %specialty%",
];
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

function correctSpelling(input) {
  // Just return input as-is for now (no spell correction)
  return input;
}

function getSuggestions(input) {
  if (!input) return [];
  return intentsList
    .filter((q) => q.toLowerCase().includes(input.toLowerCase()))
    .slice(0, 5);
}

const Chatbot = () => {
  const [showChatBot, setShowChatBot] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      message: "Hello! I'm Washington Healthcare AI Assistant.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [suggestions, setSuggestions] = useState([]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  const quickQuestions = [
    "What are your contact numbers?",
    "What branches do you have?",
    "What services are available in each branch?",
  ];

  const handleQuickQuestion = (question) => {
    let botMessage = "";
    if (question === "What are your contact numbers?") {
      botMessage = (
        <div>
          <div className="font-semibold mb-1">Emergency & Contact Numbers:</div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>
              <span className="font-bold text-[#1C603B]">6511</span>
            </li>
            <li>
              <span className="font-bold text-[#1C603B]">0939515151</span>
            </li>
            <li>
              <span className="font-bold text-[#1C603B]">0939525252</span>
            </li>
          </ul>
        </div>
      );
    } else if (question === "What branches do you have?") {
      botMessage = (
        <div>
          <div className="font-semibold mb-1">Our Branches:</div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>
              <span className="font-bold text-[#1C603B]">Rwanda Branch</span>
              <span className="ml-1 text-gray-600">(in front of Rwanda Embassy)</span>
            </li>
            <li>
              <span className="font-bold text-[#1C603B]">Bulbula Branch</span>
              <span className="ml-1 text-gray-600">(Bole Bulbula, around Mariam Mazoriya)</span>
            </li>
          </ul>
        </div>
      );
    }else if (question === "What services are available in each branch?") {
    botMessage = (
      <div>
        {Object.entries(branches).map(([branch, services]) => (
          <div key={branch} className="mb-2">
            <div className="font-semibold text-[#1C603B]">{branch}:</div>
            <ul className="list-disc list-inside text-sm ml-4">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  } else {
      setCurrentMessage(question);
      handleSendMessage();
      return;
    }

    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setChatMessages((prev) => [
      ...prev,
      { type: "user", message: question, timestamp },
      { type: "bot", message: botMessage, timestamp },
    ]);
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;
    const correctedMessage = correctSpelling(currentMessage.trim());
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setChatMessages((prev) => [
      ...prev,
      { type: "user", message: correctedMessage, timestamp },
    ]);
    setCurrentMessage("");
    setSuggestions([]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/model/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: correctedMessage }),
        credentials: "include",
      });
      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        {
          type: "bot",
          message: data.response,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          type: "bot",
          message: "⚠️ Sorry, something went wrong. Please try again later.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }
    setIsTyping(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setCurrentMessage(value);
    setSuggestions(getSuggestions(value));
  };

  const handleSuggestionClick = (suggestion) => {
    setCurrentMessage(suggestion);
    setSuggestions([]);
  };

  const renderChatBot = () => (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-20 z-40"
        onClick={() => setShowChatBot(false)}
      ></div>

      <div className="fixed bottom-24 right-6 w-80 max-w-[calc(100vw-3rem)] z-50 md:w-96">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-[#1C603B] to-[#28965B] p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-robot text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold">AI Health Assistant</h4>
                  <p className="text-xs opacity-90">Always here to help</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowChatBot(false);
                }}
                className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white/10 rounded-full flex items-center justify-center min-w-[32px] min-h-[32px]"
                title="Close chat"
              >
                <i className="fas fa-times text-lg font-bold"></i>
              </button>
            </div>
          </div>

          <div className="h-80 max-h-[50vh] overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-4">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2 rounded-2xl ${
                      msg.type === "user"
                        ? "bg-[#1C603B] text-white"
                        : "bg-white text-gray-800 shadow-sm border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">
                      {typeof msg.message === "string" ? msg.message : msg.message}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.type === "user" ? "text-green-100" : "text-gray-500"
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 shadow-sm border px-4 py-2 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <>
            <div className="p-3 border-t bg-white">
              <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors text-gray-700"
                  >
                    {question.length > 60 ? question.substring(0, 20) + "..." : question}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-t bg-white relative">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={currentMessage}
                  onChange={handleInputChange}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#1C603B]"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-[#1C603B] hover:bg-[#28965B] text-white px-4 py-2 rounded-full transition-colors"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>

              {suggestions.length > 0 && (
                <div className="absolute left-4 right-4 bg-white border rounded-lg shadow-md mt-1 z-50">
                  {suggestions.map((s, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      onClick={() => handleSuggestionClick(s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-500 mt-2 text-center">
                ⚠️ For medical emergencies, call 6511
              </p>
            </div>
          </>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowChatBot((prev) => !prev)}
          className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-pulse"
        >
          <i className="fas fa-robot text-xl"></i>
        </button>
      </div>
      {showChatBot && renderChatBot()}
    </>
  );
};

export default Chatbot;
