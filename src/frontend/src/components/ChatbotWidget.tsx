import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bot, ChevronDown, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FAQ_ENTRIES } from "../types";

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
}

function findAnswer(input: string): string {
  const lower = input.toLowerCase();
  for (const faq of FAQ_ENTRIES) {
    const keywords = faq.question
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3);
    if (keywords.some((kw) => lower.includes(kw))) {
      return faq.answer;
    }
  }
  return "I'm not sure about that. For more help, check our FAQ entries below or contact support. You can also ask about subscriptions, products, pricing, or AI tools.";
}

const WELCOME: Message = {
  id: 0,
  role: "bot",
  text: "Hi! I'm the AutoRevenue AI assistant. Ask me anything about subscriptions, products, pricing, or how to earn with this platform.",
};

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [showFaq, setShowFaq] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [open]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", text };
    const botMsg: Message = {
      id: Date.now() + 1,
      role: "bot",
      text: findAnswer(text),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      data-ocid="chatbot-widget"
    >
      {/* Chat window */}
      {open && (
        <div className="w-80 sm:w-96 rounded-2xl border border-border bg-card shadow-elevated flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Bot className="h-5 w-5 text-primary" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent pulse-soft" />
              </div>
              <div>
                <p className="text-sm font-semibold font-display">
                  AutoRevenue AI
                </p>
                <p className="text-xs text-muted-foreground">
                  Assistant · Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close chat"
              data-ocid="chatbot-close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-72">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-secondary text-foreground rounded-tl-sm",
                  )}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick FAQ */}
          <div className="border-t border-border">
            <button
              type="button"
              className="w-full flex items-center justify-between px-4 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-smooth"
              onClick={() => setShowFaq((v) => !v)}
              data-ocid="chatbot-faq-toggle"
            >
              <span>Quick Questions</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  showFaq && "rotate-180",
                )}
              />
            </button>
            {showFaq && (
              <div className="px-4 pb-3 space-y-1.5 max-h-36 overflow-y-auto">
                {FAQ_ENTRIES.slice(0, 5).map((faq) => (
                  <button
                    key={faq.question}
                    type="button"
                    className="block w-full text-left text-xs text-primary hover:text-primary/80 hover:underline transition-smooth truncate"
                    onClick={() => {
                      sendMessage(faq.question);
                      setShowFaq(false);
                    }}
                    data-ocid="chatbot-faq-item"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex gap-2 p-3 border-t border-border"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 rounded-lg bg-secondary/50 border border-input px-3 py-1.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              data-ocid="chatbot-input"
            />
            <Button
              type="submit"
              size="icon"
              className="h-8 w-8 shrink-0 bg-primary/90 hover:bg-primary"
              data-ocid="chatbot-send"
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      )}

      {/* Toggle bubble */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative h-12 w-12 rounded-full bg-primary flex items-center justify-center shadow-elevated glow-primary hover:scale-105 transition-smooth"
        aria-label="Open chat assistant"
        data-ocid="chatbot-toggle"
      >
        {open ? (
          <X className="h-5 w-5 text-primary-foreground" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5 text-primary-foreground" />
            <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-accent border-2 border-card pulse-soft" />
          </>
        )}
      </button>
    </div>
  );
}
