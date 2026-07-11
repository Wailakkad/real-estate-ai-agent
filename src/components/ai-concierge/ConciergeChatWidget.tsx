import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface CollectedInfo {
  name: string | null;
  email: string | null;
  phone: string | null;
}

function extractName(text: string): string | null {
  const patterns = [
    /(?:my name is|i'm |i am |call me )([^,.!?]+)/i,
    /(?:name(?:'s| is) )([^,.!?]+)/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[1].trim();
  }
  return null;
}

function extractEmail(text: string): string | null {
  const m = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  return m ? m[1].trim() : null;
}

function extractPhone(text: string): string | null {
  const m = text.match(/([\+]?[\d\-\(\)\s]{7,15})/);
  return m ? m[1].trim() : null;
}

function extractDate(text: string): string | null {
  const patterns = [
    /(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})/,
    /(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})/i,
    /(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(?:january|february|march|april|may|june|july|august|september|october|november|december),?\s*(\d{4})/i,
    /\b(tomorrow|today|next\s+(?:monday|tuesday|wednesday|thursday|friday|saturday))\b/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[0].trim();
  }
  return null;
}

function extractTime(text: string): string | null {
  const patterns = [
    /(\d{1,2}):(\d{2})\s*(AM|PM|am|pm)?/,
    /(\d{1,2})\s*(AM|PM|am|pm)/,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[0].trim();
  }
  return null;
}

function genId(): string {
  return "session_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
}

export default function ConciergeChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Welcome to Horizon Estate! I'm your AI concierge. Ask me about our luxury properties, book a viewing, or let me connect you with a human agent.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const leadSentRef = useRef(false);
  const bookingSentRef = useRef(false);
  const sessionIdRef = useRef(genId());

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const saveMessage = useCallback(async (role: string, content: string) => {
    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionIdRef.current, role, content }),
      });
    } catch {}
  }, []);

  const sendLead = useCallback(async (info: CollectedInfo, raw: string) => {
    if (leadSentRef.current) return;
    if (!info.name || !info.email) return;
    leadSentRef.current = true;
    const body: Record<string, string> = {
      name: info.name,
      email: info.email,
      notes: raw,
      source: "ai-concierge",
    };
    if (info.phone) body.phone = info.phone;
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch {}
  }, []);

  const sendBooking = useCallback(async (booking: {
    name: string; email: string; phone: string | null;
    date: string; time: string | null;
  }) => {
    if (bookingSentRef.current) return;
    bookingSentRef.current = true;
    const body: Record<string, string> = {
      name: booking.name,
      email: booking.email,
      preferred_date: booking.date,
      notes: `Booking via AI concierge`,
      source: "ai-concierge",
    };
    if (booking.phone) body.phone = booking.phone;
    if (booking.time) body.preferred_time = booking.time;
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const errData = await res.json();
        console.error("Booking failed:", errData.error);
      }
    } catch {}
  }, []);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");

    const userMsg: ChatMessage = { role: "user", content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);

    // Save user message
    saveMessage("user", text);

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: updated.slice(0, -1).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        const reply = "Sorry, I'm having trouble connecting right now. Please try again.";
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        saveMessage("assistant", reply);
        return;
      }

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);

      // Save assistant reply
      saveMessage("assistant", data.reply);

      const allMessages = [...updated, { role: "assistant", content: data.reply }];

      // Scan ALL user messages for contact info across entire conversation
      const info: CollectedInfo = { name: null, email: null, phone: null };
      for (const msg of allMessages) {
        if (msg.role !== "user") continue;
        if (!info.name) info.name = extractName(msg.content);
        if (!info.email) info.email = extractEmail(msg.content);
        if (!info.phone) info.phone = extractPhone(msg.content);
      }

      // Send lead once we have name + email
      if (info.name && info.email) {
        sendLead(info, allMessages.map((m) => m.content).join(" | "));
      }

      // Send booking once we have name + email + date + booking intent
      const allText = allMessages.map((m) => m.content).join(" ");
      const lower = allText.toLowerCase();
      const isBookingIntent = /book|viewing|schedule|appointment|tour|visit|see\s+(the\s+)?property/.test(lower);
      if (isBookingIntent && info.name && info.email) {
        let date: string | null = null;
        let time: string | null = null;
        for (const msg of allMessages) {
          if (msg.role !== "user") continue;
          if (!date) date = extractDate(msg.content);
          if (!time) time = extractTime(msg.content);
        }
        if (date) {
          sendBooking({
            name: info.name,
            email: info.email,
            phone: info.phone,
            date,
            time,
          });
        }
      }
    } catch {
      const reply = "Sorry, I'm having trouble connecting right now. Please try again.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      saveMessage("assistant", reply);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9998] md:bg-transparent"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end"
        style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
      >
        {isOpen && (
          <div
            className="mb-3 w-[360px] max-w-[calc(100vw-48px)] bg-white rounded-[20px] shadow-[0_16px_60px_rgba(26,32,44,0.18)] border border-[#E2E8EF] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1A202C] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#F7F8FA]" />
                <span className="text-[14px] font-semibold text-[#F7F8FA] tracking-tight">
                  AI Concierge
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[#F7F8FA] hover:bg-white/20 transition-colors cursor-pointer border-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={listRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-3"
              style={{ maxHeight: "400px", minHeight: "300px" }}
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-[14px] px-4 py-2.5 text-[13px] leading-[1.5] ${
                      msg.role === "user"
                        ? "bg-[#1A202C] text-[#F7F8FA] rounded-tr-[4px]"
                        : "bg-[#F7F8FA] text-[#1A202C] rounded-tl-[4px] border border-[#E2E8EF]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#F7F8FA] text-[#1A202C] rounded-[14px] rounded-tl-[4px] px-4 py-2.5 text-[13px] border border-[#E2E8EF]">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-[#4A5568] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-[#4A5568] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-[#4A5568] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2E8EF] p-3 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about our properties..."
                className="flex-1 bg-[#F7F8FA] border border-[#E2E8EF] rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#1A202C] outline-none focus:border-[#2D3748] focus:shadow-[0_0_0_2px_rgba(45,55,72,0.08)] placeholder-[#CBD2DA]"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-[10px] bg-[#1A202C] text-[#F7F8FA] flex items-center justify-center cursor-pointer hover:bg-[#2D3748] transition-colors border-none disabled:opacity-40 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#1A202C] text-[#F7F8FA] shadow-[0_6px_24px_rgba(26,32,44,0.25)] flex items-center justify-center cursor-pointer hover:bg-[#2D3748] transition-all duration-200 border-none active:scale-95"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </>
  );
}
