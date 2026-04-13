import { useEffect, useRef, useState } from "react";

interface Turn {
  aiMessage: string;
  pills: string[];
  userResponse?: string;
  aiReply?: string;
}

const SCRIPT: Turn[] = [
  {
    aiMessage:
      "Hey! 👋 I'm MyAI — your personal life companion. What would you like help with today?",
    pills: [
      "Plan my study schedule",
      "What should I wear today?",
      "How am I feeling?",
    ],
  },
  {
    aiMessage:
      "Great choice! Based on your upcoming exam in 3 days and your best focus window (9–11 AM), here's your plan: 2-hour deep work mornings, 30-min review sessions at 4 PM, and light reading before bed. Want me to set reminders?",
    userResponse: "Plan my study schedule",
    pills: [
      "Yes, set reminders!",
      "Suggest a lunch break too",
      "What about my mood?",
    ],
  },
  {
    aiMessage:
      "Done! 🍽️ You tend to eat heavy around lunch which dips your energy. How about a light Mediterranean bowl from that spot you loved last month — it's $12 and fits your weekly budget perfectly.",
    userResponse: "Suggest a lunch break too",
    pills: ["Perfect! What should I wear?", "Check my mood", "Career advice?"],
  },
  {
    aiMessage:
      "It's 22°C and sunny today ☀️. Based on your style history and color preferences, your navy blazer over a white tee would look amazing. You wore it 3 weeks ago and got compliments — people loved it!",
    userResponse: "Perfect! What should I wear?",
    pills: [
      "Nice! What's my mood like?",
      "Any career tips?",
      "I'm feeling off today",
    ],
  },
  {
    aiMessage:
      "I noticed you've been listening to calmer playlists this week and reducing social time — that usually means you're in a reflective mood. That's actually great for deep learning! Should I adjust your schedule to lean into that energy? 🎵",
    userResponse: "Nice! What's my mood like?",
    pills: [
      "Yes, adjust it!",
      "Give me career guidance",
      "You really know me 😊",
    ],
  },
  {
    aiMessage:
      "You've been consuming a lot of design and tech content lately — I'm seeing a strong pattern toward UX and product thinking. Based on your interests, I'd suggest exploring 'Product Design Fundamentals' on Coursera. It aligns perfectly with your career trajectory! 🚀",
    userResponse: "Give me career guidance",
    pills: ["This is amazing!", "Tell me more", "Start over"],
  },
  {
    aiMessage:
      "I'm here whenever you need me 💙 Whether it's your morning outfit, afternoon slump, or late-night career doubts — I've got you. This is just the beginning of what personalized AI can do for your life.",
    userResponse: "This is amazing!",
    pills: [],
  },
];

interface Message {
  id: string;
  from: "ai" | "user";
  text: string;
}

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "msg-0", from: "ai", text: SCRIPT[0].aiMessage },
  ]);
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [done, setDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }); // intentional: run after every render for auto-scroll

  const handlePill = (pill: string) => {
    if (isTyping) return;

    const nextStep = step + 1;
    const nextTurn = SCRIPT[nextStep];

    if (pill === "Start over") {
      setMessages([{ id: "msg-0", from: "ai", text: SCRIPT[0].aiMessage }]);
      setStep(0);
      setDone(false);
      return;
    }

    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: `msg-u-${prev.length}`, from: "user", text: pill },
    ]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      if (nextTurn) {
        setMessages((prev) => [
          ...prev,
          { id: `msg-a-${prev.length}`, from: "ai", text: nextTurn.aiMessage },
        ]);
        setStep(nextStep);
        if (nextTurn.pills.length === 0) {
          setDone(true);
        }
      }
    }, 700);
  };

  const currentPills = done ? [] : (SCRIPT[step]?.pills ?? []);

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.11 0.008 264 / 0.9)",
        border: "1px solid oklch(0.65 0.12 264 / 0.2)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 0 40px oklch(0.65 0.12 264 / 0.12)",
      }}
      data-ocid="chat-demo"
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4 border-b"
        style={{ borderColor: "oklch(0.65 0.12 264 / 0.15)" }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
          }}
        >
          M
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-foreground">MyAI</div>
          <div className="text-xs text-muted-foreground">
            Personal Assistant
          </div>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "oklch(0.75 0.18 142)" }}
          />
          <span className="text-xs" style={{ color: "oklch(0.75 0.18 142)" }}>
            Online
          </span>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="px-4 py-5 space-y-3 overflow-y-auto"
        style={{ maxHeight: "340px" }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            style={{
              animation: "chat-slide-in 0.3s ease-out forwards",
            }}
          >
            {msg.from === "ai" && (
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white mr-2 flex-shrink-0 self-end"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
                }}
              >
                M
              </div>
            )}
            <div
              className="max-w-[78%] px-4 py-2.5 text-sm leading-relaxed"
              style={
                msg.from === "ai"
                  ? {
                      background:
                        "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.12), oklch(0.7 0.18 300 / 0.08))",
                      border: "1px solid oklch(0.65 0.12 264 / 0.2)",
                      color: "oklch(0.92 0 0)",
                      borderRadius: "16px 16px 16px 4px",
                    }
                  : {
                      background:
                        "linear-gradient(135deg, oklch(0.58 0.18 264), oklch(0.62 0.22 300))",
                      color: "white",
                      borderRadius: "16px 16px 4px 16px",
                    }
              }
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div
            className="flex justify-start"
            style={{ animation: "chat-slide-in 0.3s ease-out forwards" }}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white mr-2 flex-shrink-0 self-end"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
              }}
            >
              M
            </div>
            <div
              className="px-4 py-3 flex items-center gap-1.5"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.12), oklch(0.7 0.18 300 / 0.08))",
                border: "1px solid oklch(0.65 0.12 264 / 0.2)",
                borderRadius: "16px 16px 16px 4px",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "oklch(0.65 0.12 264)",
                    animation: `typing-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pill choices or restart */}
      <div
        className="px-4 pb-4 pt-1"
        style={{ borderTop: "1px solid oklch(0.65 0.12 264 / 0.1)" }}
      >
        {done ? (
          <button
            type="button"
            onClick={() => {
              setMessages([
                { id: "msg-0", from: "ai", text: SCRIPT[0].aiMessage },
              ]);
              setStep(0);
              setDone(false);
            }}
            className="w-full text-sm py-2.5 rounded-xl font-medium transition-smooth"
            style={{
              background: "oklch(0.65 0.12 264 / 0.15)",
              border: "1px solid oklch(0.65 0.12 264 / 0.3)",
              color: "oklch(0.78 0.12 264)",
            }}
            data-ocid="chat-restart-btn"
          >
            ↺ Start Over
          </button>
        ) : (
          <div className="flex flex-wrap gap-2">
            {currentPills.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => handlePill(pill)}
                disabled={isTyping}
                className="text-xs px-3 py-1.5 rounded-full font-medium transition-smooth disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                style={{
                  background: "oklch(0.65 0.12 264 / 0.12)",
                  border: "1px solid oklch(0.65 0.12 264 / 0.3)",
                  color: "oklch(0.78 0.12 264)",
                }}
                data-ocid={`chat-pill-${pill.toLowerCase().replace(/\s+/g, "-").slice(0, 20)}`}
              >
                {pill}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes chat-slide-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes typing-dot {
          0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
          30%            { opacity: 1;   transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}
