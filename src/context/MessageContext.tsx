import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export interface Message {
  id: string;
  subject: string;
  content: string;
  from: string;
  to: string;
  date: string;
  read: boolean;
  type: "inbox" | "sent";
}

interface MessageContextValue {
  messages: Message[];
  unreadCount: number;
  sendMessage: (subject: string, content: string, to?: string) => void;
  markAsRead: (messageId: string) => void;
  deleteMessage: (messageId: string) => void;
}

const MessageContext = createContext<MessageContextValue | undefined>(undefined);

const MESSAGES_KEY = "luxdrive-messages";

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = window.localStorage.getItem(MESSAGES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
  }, [messages]);

  const userMessages = messages.filter((m) => m.to === user?.email || m.from === user?.email);
  const unreadCount = userMessages.filter((m) => !m.read && m.type === "inbox").length;

  const sendMessage = (subject: string, content: string, to: string = "support@luxdrive.com") => {
    if (!user) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      subject,
      content,
      from: user.email,
      to,
      date: new Date().toISOString(),
      read: false,
      type: "sent",
    };

    // Auto-reply from support (demo)
    const autoReply: Message = {
      id: `msg-${Date.now() + 1}`,
      subject: `Re: ${subject}`,
      content: `Thank you for your message. Our concierge team has received your inquiry and will respond within 24 hours. We appreciate your interest in LuxDrive Motors.\n\nBest regards,\nLuxDrive Support Team`,
      from: to,
      to: user.email,
      date: new Date(Date.now() + 2000).toISOString(),
      read: false,
      type: "inbox",
    };

    setMessages((prev) => [...prev, newMessage, autoReply]);
  };

  const markAsRead = (messageId: string) => {
    setMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, read: true } : m)));
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== messageId));
  };

  return (
    <MessageContext.Provider value={{ messages: userMessages, unreadCount, sendMessage, markAsRead, deleteMessage }}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessages = () => {
  const ctx = useContext(MessageContext);
  if (!ctx) throw new Error("useMessages must be used within MessageProvider");
  return ctx;
};
