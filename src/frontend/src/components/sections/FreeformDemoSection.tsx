import { ArrowUp, Play, Square, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Voice personality type ───────────────────────────────────────────────────

type VoicePersonality = "calm" | "friendly" | "energetic";

interface PersonalityConfig {
  label: string;
  emoji: string;
  rate: number;
  pitch: number;
}

const PERSONALITY_CONFIGS: Record<VoicePersonality, PersonalityConfig> = {
  calm: { label: "Calm", emoji: "🌙", rate: 0.85, pitch: 0.95 },
  friendly: { label: "Friendly", emoji: "✨", rate: 0.95, pitch: 1.05 },
  energetic: { label: "Energetic", emoji: "⚡", rate: 1.15, pitch: 1.2 },
};

const PREVIEW_SAMPLES: Record<VoicePersonality, string> = {
  calm: "Take a deep breath. I'm here with you, ready to help you navigate whatever comes your way.",
  friendly:
    "Hey there! I'm so excited to help you out today — let's make something great happen together!",
  energetic:
    "Let's GO! I'm fired up and ready to help you crush your goals right now!",
};

// ─── SpeechRecognition type declarations ─────────────────────────────────────

interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: ((ev: Event) => void) | null;
  onresult: ((ev: SpeechRecognitionEvent) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEvent) => void) | null;
  onend: ((ev: Event) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

// ─── Response map ─────────────────────────────────────────────────────────────

interface ResponseEntry {
  keywords: string[];
  response: string;
}

const RESPONSE_MAP: ResponseEntry[] = [
  {
    keywords: [
      "wear",
      "outfit",
      "clothes",
      "dress",
      "style",
      "shirt",
      "jacket",
    ],
    response:
      "Based on your style profile, I'd suggest something comfortable yet confident — maybe a relaxed blazer with your favorite jeans. You always look best when you're comfortable in what you're wearing! 😊 Want me to suggest a full outfit for a specific occasion?",
  },
  {
    keywords: [
      "study",
      "learn",
      "read",
      "homework",
      "exam",
      "revision",
      "school",
      "class",
    ],
    response:
      "Looking at your energy patterns, your peak focus time is usually between 9–11 AM and 4–6 PM. I'd suggest a 45-minute focused session followed by a 10-minute break. You've been building great study habits lately — keep it up! 🎯",
  },
  {
    keywords: [
      "eat",
      "food",
      "lunch",
      "breakfast",
      "dinner",
      "hungry",
      "meal",
      "snack",
    ],
    response:
      "Based on your activity level today, I'd suggest something balanced — maybe a protein-rich meal like grilled chicken with veggies, or if you're on the go, a hearty grain bowl. You tend to feel more energized after lighter meals during the workday! 🥗",
  },
  {
    keywords: [
      "productive",
      "focus",
      "concentrate",
      "efficiency",
      "distracted",
      "deep work",
    ],
    response:
      "Your most productive window is in the morning — you've been crushing it during 9–11 AM sessions! Try the Pomodoro technique: 25 minutes of deep work, 5-minute break. Also, a bit of lo-fi music and a tidy desk does wonders for you. ⚡",
  },
  {
    keywords: ["morning", "routine", "wake", "start day", "wakeup", "get up"],
    response:
      "Your ideal morning: 7:00 AM wake up, 10 minutes of stretching or light movement, a good breakfast (you do best with protein!), then 15 minutes of planning your day. Starting calm sets the tone for everything else. ☀️",
  },
  {
    keywords: [
      "break",
      "rest",
      "tired",
      "exhausted",
      "pause",
      "relax",
      "nap",
      "burnout",
    ],
    response:
      "Absolutely — you've been focused for a while and a short break is exactly what your brain needs right now! Even 5–10 minutes away from screens can boost your next focus session by up to 30%. You've earned it! 🧘",
  },
  {
    keywords: [
      "career",
      "job",
      "internship",
      "interview",
      "profession",
      "opportunity",
    ],
    response:
      "Based on your learning style and interests, you're well-suited for roles that blend creativity with problem-solving — think product design, tech entrepreneurship, or UX research. Your curiosity is genuinely one of your greatest career assets. 🚀",
  },
  {
    keywords: [
      "mood",
      "feel",
      "feeling",
      "sad",
      "happy",
      "anxious",
      "stress",
      "worried",
      "overwhelmed",
    ],
    response:
      "I can sense you might need a little support right now. That's totally okay — everyone has those moments. Try taking 3 deep breaths, or step outside for 5 minutes. You're stronger than you think, and I'm always here for you. 💙",
  },
  {
    keywords: ["work", "task", "project", "deadline", "meeting"],
    response:
      "Your most productive window is in the morning — you've been crushing it during 9–11 AM sessions! Try the Pomodoro technique: 25 minutes of deep work, 5-minute break. Also, your environment matters — a bit of lo-fi music and a tidy desk does wonders for you. ⚡",
  },
  {
    keywords: ["sleep", "insomnia", "night", "bedtime"],
    response:
      "Quality sleep is everything! Based on your activity patterns, you do best with 7–8 hours starting around 10:30 PM. Try dimming lights an hour before bed and putting your phone down at least 30 minutes before sleep. Your body will thank you! 🌙",
  },
];

const DEFAULT_RESPONSE =
  "That's a great question! Based on what I know about you, I'd approach this thoughtfully: start by understanding what matters most to you right now, then take one small step toward it. Every big win starts with a single good decision. 😊 Want me to help you think through this step by step?";

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const entry of RESPONSE_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response;
    }
  }
  return DEFAULT_RESPONSE;
}

// ─── Prompt chips ─────────────────────────────────────────────────────────────

const INITIAL_CHIPS = [
  "What should I wear today? 👗",
  "When should I study? 📚",
  "What should I eat for lunch? 🍜",
  "How can I be more productive? ⚡",
  "What's my ideal morning routine? ☀️",
  "Should I take a break now? 🧘",
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  from: "user" | "ai";
  text: string;
}

const WELCOME_MSG: ChatMessage = {
  id: "welcome",
  from: "ai",
  text: "Hi! I'm MyAI 👋 Ask me anything about your day, schedule, style, or life — I'm here to help!",
};

const MAX_VISIBLE = 6;
const CHAR_LIMIT = 150;
const TYPING_DELAY = 1500;

// ─── Voice synthesis helper ───────────────────────────────────────────────────

function speakText(
  text: string,
  isSpeaking: (s: boolean) => void,
  personality: VoicePersonality = "friendly",
) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();

  const config = PERSONALITY_CONFIGS[personality];

  // Energetic: prepend an upbeat opener to spoken text only
  const spokenText =
    personality === "energetic" ? `Oh, great question! ${text}` : text;

  // Strip emoji characters for cleaner speech
  const cleanText = spokenText.replace(
    /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27FF}]/gu,
    "",
  );

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = config.rate;
  utterance.pitch = config.pitch;
  utterance.lang = "en-US";

  // Prefer a warm female English voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(
    (v) =>
      v.lang.startsWith("en") &&
      (v.name.toLowerCase().includes("female") ||
        v.name.includes("Google UK English Female") ||
        v.name.includes("Samantha") ||
        v.name.includes("Karen") ||
        v.name.includes("Victoria")),
  );
  if (preferred) utterance.voice = preferred;

  utterance.onstart = () => isSpeaking(true);
  utterance.onend = () => isSpeaking(false);
  utterance.onerror = () => isSpeaking(false);

  window.speechSynthesis.speak(utterance);
}

// ─── Mic SVG icons ────────────────────────────────────────────────────────────

function MicIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <line x1="8" y1="21" x2="16" y2="21" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  );
}

// ─── AI Avatar ────────────────────────────────────────────────────────────────

function AiAvatar() {
  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 self-end"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
        boxShadow: "0 0 12px oklch(0.65 0.12 264 / 0.4)",
      }}
      aria-hidden="true"
    >
      AI
    </div>
  );
}

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <motion.div
      key="typing"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.25 }}
      className="flex justify-start items-end gap-2"
    >
      <AiAvatar />
      <div
        className="px-4 py-3 flex items-center gap-1.5"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.12), oklch(0.7 0.18 300 / 0.08))",
          border: "1px solid oklch(0.65 0.12 264 / 0.2)",
          borderRadius: "16px 16px 16px 4px",
        }}
      >
        <span
          className="text-xs mr-1"
          style={{ color: "oklch(0.65 0.15 264)" }}
        >
          MyAI is thinking
        </span>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{
              background: "oklch(0.65 0.12 264)",
              animation: `freeform-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Message bubble ───────────────────────────────────────────────────────────

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.from === "user";
  return (
    <motion.div
      key={msg.id}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.3,
        type: "spring",
        stiffness: 260,
        damping: 24,
      }}
      className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && <AiAvatar />}
      <div
        className="max-w-[78%] px-4 py-2.5 text-sm leading-relaxed"
        style={
          isUser
            ? {
                background:
                  "linear-gradient(135deg, oklch(0.58 0.18 264), oklch(0.62 0.22 300))",
                color: "white",
                borderRadius: "16px 16px 4px 16px",
              }
            : {
                background:
                  "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.12), oklch(0.7 0.18 300 / 0.08))",
                border: "1px solid oklch(0.65 0.12 264 / 0.2)",
                color: "oklch(0.92 0 0)",
                borderRadius: "16px 16px 16px 4px",
              }
        }
      >
        {msg.text}
      </div>
    </motion.div>
  );
}

// ─── Voice error toast ────────────────────────────────────────────────────────

function VoiceErrorToast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.95 }}
          transition={{ duration: 0.22 }}
          className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap"
          style={{
            background: "oklch(0.18 0.008 264 / 0.95)",
            border: "1px solid oklch(0.65 0.19 22 / 0.5)",
            color: "oklch(0.82 0.1 22)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 4px 20px oklch(0 0 0 / 0.4)",
          }}
          role="alert"
          aria-live="assertive"
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: "oklch(0.65 0.19 22)" }}
          />
          Could not hear you — try again
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Voice output toggle ──────────────────────────────────────────────────────

function VoiceOutputToggle({
  enabled,
  speaking,
  onToggle,
}: {
  enabled: boolean;
  speaking: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 cursor-pointer flex-shrink-0"
      style={{
        background: enabled
          ? "oklch(0.65 0.12 264 / 0.2)"
          : "oklch(0.16 0.004 264 / 0.5)",
        border: `1px solid ${enabled ? "oklch(0.65 0.12 264 / 0.5)" : "oklch(0.3 0.006 264 / 0.4)"}`,
        color: enabled ? "oklch(0.75 0.12 264)" : "oklch(0.45 0 0)",
        boxShadow: enabled ? "0 0 10px oklch(0.65 0.12 264 / 0.25)" : "none",
      }}
      aria-label={enabled ? "Mute voice output" : "Enable voice output"}
      aria-pressed={enabled}
      data-ocid="freeform-voice-output-toggle"
    >
      {/* Pulsing ring when speaking */}
      {speaking && (
        <span
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{ animation: "voice-out-ring 1.4s ease-out infinite" }}
          aria-hidden="true"
        />
      )}
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5 relative z-10" strokeWidth={2} />
      ) : (
        <VolumeX className="w-3.5 h-3.5 relative z-10" strokeWidth={2} />
      )}
    </motion.button>
  );
}

// ─── Voice preview button ─────────────────────────────────────────────────────

function VoicePreviewButton({
  personality,
  isPreviewing,
  onPreview,
}: {
  personality: VoicePersonality;
  isPreviewing: boolean;
  onPreview: (p: VoicePersonality) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onPreview(personality);
      }}
      whileHover={{ scale: 1.15, opacity: 1 }}
      whileTap={{ scale: 0.9 }}
      className="relative flex items-center justify-center rounded-full cursor-pointer transition-opacity duration-200 flex-shrink-0"
      style={{
        width: "20px",
        height: "20px",
        opacity: isPreviewing ? 1 : 0.6,
        color: isPreviewing ? "oklch(0.78 0.18 264)" : "currentColor",
        background: "none",
        border: "none",
        padding: 0,
        zIndex: 10,
      }}
      aria-label={
        isPreviewing
          ? `Stop ${personality} preview`
          : `Preview ${personality} voice`
      }
      aria-pressed={isPreviewing}
      data-ocid={`voice-preview-${personality}`}
    >
      {/* Pulsing glow ring when active */}
      {isPreviewing && (
        <span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ animation: "preview-ring 1.3s ease-out infinite" }}
          aria-hidden="true"
        />
      )}
      {isPreviewing ? (
        <Square className="w-2.5 h-2.5 relative z-10" strokeWidth={2.5} />
      ) : (
        <Play className="w-2.5 h-2.5 relative z-10" strokeWidth={2.5} />
      )}
    </motion.button>
  );
}

// ─── Voice personality selector ──────────────────────────────────────────────

function VoicePersonalitySelector({
  selected,
  enabled,
  previewingPersonality,
  onChange,
  onPreview,
}: {
  selected: VoicePersonality;
  enabled: boolean;
  previewingPersonality: VoicePersonality | null;
  onChange: (p: VoicePersonality) => void;
  onPreview: (p: VoicePersonality) => void;
}) {
  const personalities: VoicePersonality[] = ["calm", "friendly", "energetic"];

  return (
    <div
      className="transition-opacity duration-300"
      style={{ opacity: enabled ? 1 : 0.5 }}
      data-ocid="voice-personality-selector"
    >
      <p
        className="text-xs font-medium mb-1.5 tracking-wide uppercase text-center"
        style={{ color: "oklch(0.55 0.06 264)" }}
      >
        Voice Personality
      </p>
      <fieldset
        className="flex items-center gap-1 p-1 rounded-full border-none m-0"
        style={{
          background: "oklch(0.13 0.008 264 / 0.8)",
          outline: "1px solid oklch(0.65 0.12 264 / 0.15)",
          backdropFilter: "blur(8px)",
          padding: "4px",
        }}
        aria-label="Voice personality"
      >
        {personalities.map((p) => {
          const config = PERSONALITY_CONFIGS[p];
          const isSelected = selected === p;
          const isPreviewing = previewingPersonality === p;
          return (
            <div key={p} className="relative flex items-center">
              <motion.button
                type="button"
                onClick={() => onChange(p)}
                whileTap={{ scale: 0.94 }}
                className="relative flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer select-none"
                style={{
                  color: isSelected ? "white" : "oklch(0.52 0.06 264)",
                  zIndex: 1,
                }}
                aria-pressed={isSelected}
                aria-label={`${config.label} voice`}
                data-ocid={`voice-personality-${p}`}
              >
                {/* Animated background pill */}
                {isSelected && (
                  <motion.span
                    layoutId="personality-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.58 0.18 264), oklch(0.62 0.22 300))",
                      boxShadow:
                        "0 0 12px oklch(0.65 0.18 264 / 0.5), inset 0 1px 0 oklch(1 0 0 / 0.1)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{config.emoji}</span>
                <span className="relative z-10">{config.label}</span>
              </motion.button>
              {/* Preview button sits outside the selection button */}
              <div className="relative z-10 ml-0.5 mr-1">
                <VoicePreviewButton
                  personality={p}
                  isPreviewing={isPreviewing}
                  onPreview={onPreview}
                />
              </div>
            </div>
          );
        })}
      </fieldset>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export default function FreeformDemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const [usedChips, setUsedChips] = useState<Set<string>>(new Set());
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState(false);
  // Voice output state — default muted
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  // Voice personality — default friendly
  const [selectedPersonality, setSelectedPersonality] =
    useState<VoicePersonality>("friendly");
  // Voice preview state — null when no preview is playing
  const [previewingPersonality, setPreviewingPersonality] =
    useState<VoicePersonality | null>(null);
  const previewUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Detect browser Speech API support
  const speechSupported =
    typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  const voiceOutputSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const visibleMessages = messages.slice(-MAX_VISIBLE);
  const availableChips = INITIAL_CHIPS.filter((c) => !usedChips.has(c));
  const charCount = inputValue.length;
  const isOverLimit = charCount > CHAR_LIMIT;
  const canSend = inputValue.trim().length > 0 && !isTyping && !isOverLimit;

  // Auto-scroll to bottom on new messages / typing state
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }); // intentional: run after every render for reliable auto-scroll

  // Cleanup on unmount: stop recognition + cancel speech
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function sendMessage(text: string) {
    if (!text.trim() || isTyping || text.length > CHAR_LIMIT) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      from: "user",
      text: text.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const responseText = getAIResponse(text);
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        from: "ai",
        text: responseText,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);

      // Speak the response if voice output is enabled
      if (voiceOutputEnabled && voiceOutputSupported) {
        speakText(responseText, setIsSpeaking, selectedPersonality);
      }
    }, TYPING_DELAY);
  }

  function handleChipClick(chip: string) {
    if (isTyping) return;
    setUsedChips((prev) => new Set([...prev, chip]));
    sendMessage(chip);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) sendMessage(inputValue);
    }
  }

  function showVoiceError() {
    setVoiceError(true);
    setTimeout(() => setVoiceError(false), 3500);
  }

  function handleVoiceOutputToggle() {
    const next = !voiceOutputEnabled;
    setVoiceOutputEnabled(next);
    // Cancel any active speech when muting
    if (!next && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }

  function handleVoicePreview(p: VoicePersonality) {
    if (!voiceOutputSupported) return;

    // Toggle off: same personality clicked while previewing
    if (previewingPersonality === p) {
      window.speechSynthesis.cancel();
      setPreviewingPersonality(null);
      previewUtteranceRef.current = null;
      return;
    }

    // Cancel any running preview or main speech first
    window.speechSynthesis.cancel();
    setIsSpeaking(false);

    const config = PERSONALITY_CONFIGS[p];
    const utterance = new SpeechSynthesisUtterance(PREVIEW_SAMPLES[p]);
    utterance.rate = config.rate;
    utterance.pitch = config.pitch;
    utterance.lang = "en-US";

    // Prefer a warm female English voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.toLowerCase().includes("female") ||
          v.name.includes("Google UK English Female") ||
          v.name.includes("Samantha") ||
          v.name.includes("Karen") ||
          v.name.includes("Victoria")),
    );
    if (preferred) utterance.voice = preferred;

    utterance.onend = () => {
      setPreviewingPersonality(null);
      previewUtteranceRef.current = null;
    };
    utterance.onerror = () => {
      setPreviewingPersonality(null);
      previewUtteranceRef.current = null;
    };

    previewUtteranceRef.current = utterance;
    setPreviewingPersonality(p);
    window.speechSynthesis.speak(utterance);
  }

  function handleMicClick() {
    if (!speechSupported) return;

    // If already listening, stop
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionCtor();
    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      // Populate input and auto-send if within limit
      const trimmed = transcript.trim();
      if (trimmed.length > 0 && trimmed.length <= CHAR_LIMIT) {
        sendMessage(trimmed);
      } else if (trimmed.length > CHAR_LIMIT) {
        // Over limit — just populate so user can edit
        setInputValue(trimmed.slice(0, CHAR_LIMIT));
        inputRef.current?.focus();
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setIsListening(false);
      if (event.error !== "aborted") {
        showVoiceError();
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      showVoiceError();
    }
  }

  return (
    <section
      id="ask-myai"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: "oklch(0.09 0.004 264)" }}
      data-ocid="section-ask-myai"
    >
      {/* Background glows */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.65 0.12 264 / 0.25), transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.7 0.18 300 / 0.2), transparent)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.06)" }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "oklch(0.7 0.18 300 / 0.04)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-3xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          {/* Live Demo badge */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full border"
              style={{
                color: "oklch(0.75 0.12 264)",
                borderColor: "oklch(0.65 0.12 264 / 0.3)",
                background: "oklch(0.65 0.12 264 / 0.08)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "oklch(0.75 0.18 142)",
                  boxShadow: "0 0 6px oklch(0.75 0.18 142)",
                  animation: "freeform-pulse 1.8s ease-in-out infinite",
                }}
              />
              Live Demo
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Ask </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.72 0.18 264), oklch(0.75 0.22 300))",
              }}
            >
              MyAI
            </span>
            <span className="text-foreground"> Anything</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Type or{" "}
            <span
              className="font-medium"
              style={{ color: "oklch(0.72 0.15 264)" }}
            >
              speak
            </span>{" "}
            your question — just like a real conversation.
          </p>
        </motion.div>

        {/* Main chat card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, oklch(0.13 0.008 264 / 0.95), oklch(0.11 0.006 280 / 0.95))",
            border: "1px solid oklch(0.65 0.12 264 / 0.25)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 0 0 1px oklch(0.65 0.12 264 / 0.08), 0 24px 64px oklch(0 0 0 / 0.4), 0 0 60px oklch(0.65 0.12 264 / 0.1)",
          }}
          data-ocid="freeform-chat-card"
        >
          {/* Card header */}
          <div
            className="flex items-center gap-3 px-5 py-4"
            style={{
              borderBottom: "1px solid oklch(0.65 0.12 264 / 0.15)",
              background: "oklch(0.11 0.006 264 / 0.6)",
            }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
                boxShadow: "0 0 16px oklch(0.65 0.12 264 / 0.5)",
              }}
            >
              M
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-foreground">
                MyAI Assistant
              </div>
              <div className="text-xs text-muted-foreground">
                Personal Decision Intelligence
              </div>
            </div>
            <div className="ml-auto flex items-center gap-3">
              {/* Voice output toggle + personality */}
              {voiceOutputSupported && (
                <div className="flex items-center gap-1.5">
                  <AnimatePresence>
                    {isSpeaking && voiceOutputEnabled && (
                      <motion.span
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 6 }}
                        transition={{ duration: 0.18 }}
                        className="text-xs font-medium"
                        style={{ color: "oklch(0.72 0.15 264)" }}
                      >
                        Speaking…
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <VoiceOutputToggle
                    enabled={voiceOutputEnabled}
                    speaking={isSpeaking}
                    onToggle={handleVoiceOutputToggle}
                  />
                </div>
              )}
              {/* Online indicator */}
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "oklch(0.75 0.18 142)",
                    boxShadow: "0 0 6px oklch(0.75 0.18 142 / 0.8)",
                    animation: "freeform-pulse 1.8s ease-in-out infinite",
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{ color: "oklch(0.75 0.18 142)" }}
                >
                  Online
                </span>
              </div>
            </div>
          </div>

          {/* Voice personality selector — shown when voice output is supported */}
          {voiceOutputSupported && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center px-5 py-3"
              style={{
                borderBottom: "1px solid oklch(0.65 0.12 264 / 0.1)",
                background: "oklch(0.105 0.006 264 / 0.5)",
              }}
            >
              <VoicePersonalitySelector
                selected={selectedPersonality}
                enabled={voiceOutputEnabled}
                previewingPersonality={previewingPersonality}
                onChange={setSelectedPersonality}
                onPreview={handleVoicePreview}
              />
            </motion.div>
          )}

          {/* Prompt chips */}
          <AnimatePresence>
            {availableChips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="px-5 pt-4 pb-2"
                style={{
                  borderBottom: "1px solid oklch(0.65 0.12 264 / 0.08)",
                }}
              >
                <p className="text-xs text-muted-foreground mb-2.5 font-medium tracking-wide uppercase">
                  Try asking…
                </p>
                <div className="flex flex-wrap gap-2">
                  {availableChips.map((chip, i) => (
                    <motion.button
                      key={chip}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      disabled={isTyping}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06, duration: 0.25 }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="text-xs px-3.5 py-1.5 rounded-full font-medium transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      style={{
                        background: "oklch(0.65 0.12 264 / 0.1)",
                        border: "1px solid oklch(0.65 0.12 264 / 0.28)",
                        color: "oklch(0.82 0.1 264)",
                      }}
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.borderColor = "oklch(0.65 0.12 264 / 0.55)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "0 0 10px oklch(0.65 0.12 264 / 0.2)";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.borderColor = "oklch(0.65 0.12 264 / 0.28)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "none";
                      }}
                      data-ocid={`freeform-chip-${i}`}
                    >
                      {chip}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Messages area */}
          <div
            ref={scrollRef}
            className="px-5 py-5 space-y-4 overflow-y-auto"
            style={{ minHeight: "280px", maxHeight: "360px" }}
            data-ocid="freeform-messages"
          >
            <AnimatePresence initial={false}>
              {visibleMessages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
              {isTyping && <TypingIndicator key="typing-indicator" />}
            </AnimatePresence>
          </div>

          {/* Input area */}
          <div
            className="px-5 py-4 relative"
            style={{ borderTop: "1px solid oklch(0.65 0.12 264 / 0.15)" }}
          >
            {/* Voice error toast — floats above input */}
            <VoiceErrorToast visible={voiceError} />

            <div className="flex gap-2 items-end">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isListening
                      ? "Listening… speak your question"
                      : "Ask me anything about your day, style, schedule…"
                  }
                  rows={1}
                  disabled={isTyping}
                  className="w-full resize-none rounded-xl px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-300 disabled:opacity-50"
                  style={{
                    background: isListening
                      ? "oklch(0.18 0.04 10 / 0.3)"
                      : "oklch(0.16 0.008 264 / 0.6)",
                    border: `1px solid ${
                      isListening
                        ? "oklch(0.65 0.19 22 / 0.5)"
                        : isOverLimit
                          ? "oklch(0.65 0.19 22 / 0.6)"
                          : "oklch(0.65 0.12 264 / 0.2)"
                    }`,
                    maxHeight: "96px",
                    scrollbarWidth: "none",
                    transition: "background 0.3s ease, border-color 0.3s ease",
                  }}
                  onFocus={(e) => {
                    if (!isOverLimit && !isListening) {
                      e.currentTarget.style.borderColor =
                        "oklch(0.65 0.12 264 / 0.5)";
                      e.currentTarget.style.boxShadow =
                        "0 0 12px oklch(0.65 0.12 264 / 0.2)";
                    }
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = isOverLimit
                      ? "oklch(0.65 0.19 22 / 0.6)"
                      : "oklch(0.65 0.12 264 / 0.2)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  aria-label="Ask MyAI a question"
                  data-ocid="freeform-input"
                />
                {/* Char counter */}
                <span
                  className="absolute right-3 bottom-3 text-xs font-mono tabular-nums select-none"
                  style={{
                    color: isOverLimit
                      ? "oklch(0.65 0.19 22)"
                      : charCount > CHAR_LIMIT * 0.8
                        ? "oklch(0.72 0.14 50)"
                        : "oklch(0.45 0 0)",
                  }}
                >
                  {charCount}/{CHAR_LIMIT}
                </span>
              </div>

              {/* Mic button — only shown when speech API is available */}
              {speechSupported && (
                <div className="relative flex-shrink-0">
                  {/* Pulsing ring when listening */}
                  {isListening && (
                    <span
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      style={{
                        animation: "mic-ring-pulse 1.2s ease-out infinite",
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <motion.button
                    type="button"
                    onClick={handleMicClick}
                    disabled={isTyping}
                    whileHover={!isTyping ? { scale: 1.05 } : {}}
                    whileTap={!isTyping ? { scale: 0.95 } : {}}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer relative z-10"
                    style={{
                      background: isListening
                        ? "linear-gradient(135deg, oklch(0.55 0.22 22), oklch(0.6 0.25 15))"
                        : "oklch(0.65 0.12 264 / 0.15)",
                      border: `1px solid ${isListening ? "oklch(0.65 0.22 22 / 0.7)" : "oklch(0.65 0.12 264 / 0.3)"}`,
                      color: isListening ? "white" : "oklch(0.75 0.12 264)",
                      boxShadow: isListening
                        ? "0 0 20px oklch(0.65 0.22 22 / 0.5)"
                        : "none",
                    }}
                    aria-label={
                      isListening ? "Stop listening" : "Start voice input"
                    }
                    aria-pressed={isListening}
                    data-ocid="freeform-mic-btn"
                  >
                    {isListening ? <StopIcon /> : <MicIcon />}
                  </motion.button>
                </div>
              )}

              {/* Send button */}
              <motion.button
                type="button"
                onClick={() => canSend && sendMessage(inputValue)}
                disabled={!canSend}
                whileHover={canSend ? { scale: 1.05 } : {}}
                whileTap={canSend ? { scale: 0.95 } : {}}
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: canSend
                    ? "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))"
                    : "oklch(0.22 0.008 264)",
                  boxShadow: canSend
                    ? "0 0 16px oklch(0.65 0.12 264 / 0.4)"
                    : "none",
                }}
                aria-label="Send message"
                data-ocid="freeform-send-btn"
              >
                <ArrowUp className="w-4 h-4 text-white" strokeWidth={2.5} />
              </motion.button>
            </div>

            <p className="text-xs text-muted-foreground/50 mt-2 text-center">
              Press{" "}
              <kbd
                className="px-1 py-0.5 rounded text-xs"
                style={{
                  background: "oklch(0.22 0.008 264)",
                  border: "1px solid oklch(0.32 0.01 264)",
                  color: "oklch(0.6 0 0)",
                }}
              >
                Enter
              </kbd>{" "}
              to send · Shift+Enter for new line
              {speechSupported && (
                <span className="ml-2 opacity-60">
                  · 🎙️ Voice input available
                </span>
              )}
              {voiceOutputSupported && (
                <span className="ml-2 opacity-60">
                  · 🔊 Voice output {voiceOutputEnabled ? "on" : "off"}
                </span>
              )}
            </p>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-center text-xs text-muted-foreground/50 mt-5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          ✨ Simulated responses for demo purposes — real MyAI learns uniquely
          from you.
        </motion.p>
      </div>

      {/* Scoped animations */}
      <style>{`
        @keyframes freeform-dot {
          0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
          30%            { opacity: 1;   transform: translateY(-4px); }
        }
        @keyframes freeform-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.6; transform: scale(0.85); }
        }
        @keyframes mic-ring-pulse {
          0%   { box-shadow: 0 0 0 0 oklch(0.65 0.22 22 / 0.6); opacity: 1; }
          70%  { box-shadow: 0 0 0 10px oklch(0.65 0.22 22 / 0); opacity: 0.8; }
          100% { box-shadow: 0 0 0 0 oklch(0.65 0.22 22 / 0); opacity: 0; }
        }
        @keyframes voice-out-ring {
          0%   { box-shadow: 0 0 0 0 oklch(0.65 0.12 264 / 0.7); opacity: 1; }
          70%  { box-shadow: 0 0 0 8px oklch(0.65 0.12 264 / 0); opacity: 0.8; }
          100% { box-shadow: 0 0 0 0 oklch(0.65 0.12 264 / 0); opacity: 0; }
        }
        @keyframes preview-ring {
          0%   { box-shadow: 0 0 0 0 oklch(0.65 0.18 264 / 0.8); opacity: 1; }
          70%  { box-shadow: 0 0 0 6px oklch(0.65 0.18 264 / 0); opacity: 0.7; }
          100% { box-shadow: 0 0 0 0 oklch(0.65 0.18 264 / 0); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
