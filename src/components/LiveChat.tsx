import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ChatIcon } from "./icons/ChatIcon";
import { CheckmarkIcon } from "./icons/CheckmarkIcon";

interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "agent";
  timestamp: Date;
  delivered: boolean;
}

export const LiveChat: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      text: "Welcome to LuxDrive Motors! How may I assist you today?",
      sender: "agent",
      timestamp: new Date(),
      delivered: true,
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      text: message,
      sender: "user",
      timestamp: new Date(),
      delivered: false,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    // Simulate delivery after 500ms
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMessage.id ? { ...m, delivered: true } : m))
      );
    }, 500);

    // Simulate agent response after 2 seconds
    setTimeout(() => {
      const agentResponse: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        text: "Thank you for your message. A specialist will respond shortly. In the meantime, feel free to browse our inventory or ask any questions!",
        sender: "agent",
        timestamp: new Date(),
        delivered: true,
      };
      setMessages((prev) => [...prev, agentResponse]);
    }, 2000);
  };

  const sendToWhatsApp = (carDetails?: string) => {
    let whatsappMessage = "";
    
    if (carDetails) {
      whatsappMessage = encodeURIComponent(carDetails);
    } else {
      whatsappMessage = encodeURIComponent(
        `Hi! I'm interested in your luxury cars. I'm currently viewing: ${window.location.href}\n\nPlease provide more details.`
      );
    }

    // WhatsApp link - https://wa.me/923490799233
    const whatsappUrl = `https://wa.me/923490799233?text=${whatsappMessage}`;
    
    // Open WhatsApp chat
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const sendCarDetailsToWhatsApp = () => {
    // Check if on car details page
    const carMatch = location.pathname.match(/\/cars\/(\d+)/);
    
    if (carMatch) {
      const carId = carMatch[1];
      const carData = {
        "1": { brand: "BMW", model: "M8 Competition Coupe", price: "$189,900" },
        "2": { brand: "Mercedes-Benz", model: "AMG GT 63 S E Performance", price: "$204,500" },
        "3": { brand: "Audi", model: "RS e-tron GT", price: "$151,900" },
        "4": { brand: "Tesla", model: "Model S Plaid", price: "$135,000" },
      };

      const car = carData[carId as keyof typeof carData];
      
      if (car) {
        const details = `🏎️ *${car.brand} ${car.model}*\n\n💰 Price: ${car.price}\n\n🔗 View: ${window.location.href}\n\n✨ I'm interested in this vehicle. Please send me more details!`;
        sendToWhatsApp(details);
      } else {
        sendToWhatsApp();
      }
    } else {
      sendToWhatsApp();
    }
  };

  return (
    <>
      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex w-80 flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/95 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between border-b border-slate-800 bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-green-400"></div>
              <p className="text-xs font-semibold text-white">Live Chat</p>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] text-white">
                Online
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-white/80 transition hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="flex max-h-80 flex-1 flex-col gap-3 overflow-y-auto p-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.sender === "user"
                      ? "bg-sky-500 text-white"
                      : "bg-slate-900/70 text-slate-300"
                  }`}
                >
                  {msg.sender === "agent" && (
                    <p className="mb-1 text-[10px] font-semibold text-white">
                      LuxDrive Specialist
                    </p>
                  )}
                  <p className="text-[11px]">{msg.text}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[9px] opacity-70">
                    <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {msg.sender === "user" && (
                      <CheckmarkIcon 
                        className={`h-3 w-3 ${msg.delivered ? 'text-green-300' : 'text-slate-400'}`} 
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="border-t border-slate-800 p-3">
            <div className="mb-2 flex gap-2">
              <button
                type="button"
                onClick={sendCarDetailsToWhatsApp}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-500"
              >
                <span className="text-base">📱</span>
                <span>Send to WhatsApp</span>
              </button>
            </div>
            <div className="flex gap-2">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-4 text-xs font-semibold text-white transition hover:bg-sky-400"
              >
                Send
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-500">
              💬 Quick response via WhatsApp: 03490799233
            </p>
          </form>
        </div>
      )}

      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-sky-600 to-sky-500 shadow-2xl transition hover:scale-110 hover:shadow-sky-500/50"
        title="Live Chat"
      >
        <ChatIcon className="h-7 w-7 text-white" animated={!isOpen} />
        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500"></span>
          </span>
        )}
      </button>
    </>
  );
};
