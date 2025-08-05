import React, { useState, useRef, useEffect } from "react";
import axios from 'axios';
const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const Chatbot = () => {
  const [showChatBot, setShowChatBot] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");
   const [messages, setMessages] = useState([]);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      message: "Hello! I'm your AI Health Assistant. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  const quickQuestions = [
    "What are your emergency contact numbers?",
    "How can I book an appointment?",
    "What are your operating hours?",
    "What services do you offer?",
    "Where are your branch locations?",
  ];
  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("emergency") || message.includes("urgent")) {
      return "🚨 For emergencies, please call 6511 immediately or visit your nearest hospital. Our emergency services are available 24/7 at all branches.";
    }

    if (message.includes("appointment") || message.includes("book")) {
      return "📅 You can book an appointment by clicking the 'Book Appointment' button on our website or calling any of our branches. Would you like me to help you find the right branch for your needs?";
    }

    if (
      message.includes("hours") ||
      message.includes("time") ||
      message.includes("open")
    ) {
      return "🕒 Our regular hours are 8:00 AM - 6:00 PM daily. Emergency services are available 24/7. Each branch may have specific department hours - would you like information about a particular branch?";
    }

    if (message.includes("services") || message.includes("treatment")) {
      return "🏥 We offer comprehensive medical services across our three branches:\n• Bole Rwanda: General Medicine, Surgery, Emergency Care\n• Bole Bulbula: Maternity Care, Pediatrics, Neonatal Care\n• Gurd Sholla: Cardiology, Orthopedics, Physiotherapy\n\nWhich service interests you?";
    }

    if (
      message.includes("location") ||
      message.includes("branch") ||
      message.includes("address")
    ) {
      return "📍 We have three convenient locations:\n• Bole Rwanda: +251-911-111111\n• Bole Bulbula: +251-911-222222\n• Gurd Sholla: +251-911-333333\n\nWhich branch would you like to visit?";
    }

    if (message.includes("doctor") || message.includes("specialist")) {
      return "👨‍⚕️ Our experienced medical team includes specialists in various fields. Each branch has dedicated doctors. Would you like information about doctors at a specific branch or specialty?";
    }

    if (
      message.includes("cost") ||
      message.includes("price") ||
      message.includes("fee")
    ) {
      return "💰 For information about consultation fees and treatment costs, please contact the specific branch directly. Our staff can provide detailed pricing information based on your needs.";
    }

    return "Thank you for your question. For specific medical concerns, please consult with our healthcare professionals. You can book an appointment or contact our branches directly for personalized assistance.";
  };
const handleSendMessage = async () => {
  if (!currentMessage.trim()) return;

  const userText = currentMessage.trim();
  const timestamp = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Add user message
  const userMsg = {
    type: 'user',
    message: userText,
    timestamp,
  };
  setChatMessages((prev) => [...prev, userMsg]);
  setCurrentMessage('');
  setIsTyping(true);

  try {
    const intent = detectIntent(userText.toLowerCase());
    let botText = '';

    switch (intent) {
      case 'appointment':
        const appointmentRes = await axios.get('https://appointment.whethiopia.com/api/appointments');
        botText = `📅 Available appointments:\n${appointmentRes.data
          .map(app => `- ${app.date} at ${app.time}`)
          .join('\n')}`;
        break;

      case 'service':
        const serviceRes = await axios.get('https://appointment.whethiopia.com/api/services');
        botText = `🏥 Our services include:\n${serviceRes.data
          .map(s => `- ${s.name}`)
          .join('\n')}`;
        break;

      case 'specialist':
        const specialistRes = await axios.get('https://appointment.whethiopia.com/api/specialists');
        botText = `👨‍⚕️ Available specialists:\n${specialistRes.data
          .map(doc => `- Dr. ${doc.name} (${doc.specialty})`)
          .join('\n')}`;
        break;

      default:
        // GPT fallback
        const openaiRes = await axios.post(
          'https://api.openai.com/v1/chat/completions',
          {
            model: 'gpt-3.5-turbo',
            messages: [
              { role: 'system', content: 'You are a helpful healthcare assistant for an Ethiopian hospital.' },
              { role: 'user', content: userText },
            ],
            temperature: 0.5,
          },
          {
            headers: {
              'Authorization': `Bearer ${OPENAI_API_KEY}`,
              'Content-Type': 'application/json',
            },
          }
        );

        botText = openaiRes.data.choices[0].message.content;
        break;
    }

    const botMsg = {
      type: 'bot',
      message: botText,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setChatMessages((prev) => [...prev, botMsg]);
  } catch (error) {
    console.error('Chatbot error:', error);
    setChatMessages((prev) => [
      ...prev,
      {
        type: 'bot',
        message: '⚠️ Sorry, something went wrong. Please try again later.',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
  } finally {
    setIsTyping(false);
  }
};


  const handleQuickQuestion = (question) => {
    const userMessage = {
      type: "user",
      message: question,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        type: "bot",
        message: getBotResponse(question),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  // Move the chatbot UI into a function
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
                  className={`flex ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2 rounded-2xl ${
                      msg.type === "user"
                        ? "bg-[#1C603B] text-white"
                        : "bg-white text-gray-800 shadow-sm border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{msg.message}</p>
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
              {/* Add this dummy div for scrolling */}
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

          <div className="p-3 border-t bg-white">
            <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-1">
              {quickQuestions.slice(0, 3).map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full transition-colors text-gray-700"
                >
                  {question.length > 20
                    ? question.substring(0, 20) + "..."
                    : question}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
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
            <p className="text-xs text-gray-500 mt-2 text-center">
              ⚠️ For medical emergencies, call 6511
            </p>
          </div>
        </div>
      </div>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>
    </>
  );

  return (
    <>
      {/* Chatbot icon button - always visible */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowChatBot((prev) => !prev)}
          className="bg-gradient-to-r from-[#1C603B] to-[#28965B] hover:from-[#28965B] hover:to-[#1C603B] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-pulse"
        >
          <i className="fas fa-robot text-xl"></i>
        </button>
      </div>
      {/* Chatbot UI */}
      {showChatBot && renderChatBot()}
    </>
  );
};

export default Chatbot;
