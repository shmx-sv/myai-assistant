import { useWaitlist } from "@/App";
import { Download } from "lucide-react";
import { AnimatePresence, motion, useAnimation } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Quiz data ────────────────────────────────────────────────────────────────

interface QuizStep {
  question: string;
  options: string[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    question: "What describes you best?",
    options: ["Student", "Professional", "Creative", "Entrepreneur"],
  },
  {
    question: "What is your main goal?",
    options: [
      "Improve productivity",
      "Better lifestyle choices",
      "Career growth",
      "Emotional wellbeing",
    ],
  },
  {
    question: "How do you prefer to learn?",
    options: ["Visual content", "Reading", "Hands-on", "Videos & podcasts"],
  },
  {
    question: "How would you describe your daily routine?",
    options: [
      "Highly structured",
      "Flexible and spontaneous",
      "Mixed",
      "Always changing",
    ],
  },
  {
    question: "What matters most to you right now?",
    options: [
      "Health & fitness",
      "Career & skills",
      "Relationships",
      "Personal growth",
    ],
  },
];

// ─── Result profiles ──────────────────────────────────────────────────────────

interface InsightData {
  peakTime: string;
  focusStyle: string;
  growthArea: string;
  dailyHabit: string;
}

interface ResultProfile {
  id: string;
  title: string;
  badge: string;
  emoji: string;
  message: string;
  encouragement: string;
  suggestions: string[];
  actionPlan: string[];
  insights: InsightData;
  gradientFrom: string;
  gradientTo: string;
  productivityScore: number;
  lifestyleTags: string[];
}

const RESULT_PROFILES: ResultProfile[] = [
  {
    id: "achiever",
    title: "Ambitious Achiever",
    badge: "🚀 High-Drive Profile",
    emoji: "✨",
    message:
      "You have a rare combination of drive and creativity. MyAI would focus your mornings on deep work, suggest career-aligned content during breaks, and celebrate every milestone with you.",
    encouragement:
      "You have the drive and focus of someone who makes things happen. Your best work is yet to come — and I'll be with you every step of the way. 🌟",
    suggestions: [
      "Morning deep-work blocks tailored to your peak energy hours",
      "Career-aligned content recommendations during your downtime",
      "Milestone celebrations and progress tracking built into your day",
    ],
    actionPlan: [
      "🎯 Block 9–11 AM daily for your most important task",
      "📊 Set 3 weekly goals every Sunday evening",
      "🚀 Join a leadership challenge or accountability group",
    ],
    insights: {
      peakTime: "9:00 AM – 11:30 AM",
      focusStyle: "Deep Work Sprints (90 min)",
      growthArea: "Leadership & Strategy",
      dailyHabit: "Morning planning + goal review",
    },
    gradientFrom: "oklch(0.58 0.22 264)",
    gradientTo: "oklch(0.62 0.24 290)",
    productivityScore: 92,
    lifestyleTags: ["⚡ Early Riser", "🎯 Goal-Driven", "📈 High Performer"],
  },
  {
    id: "explorer",
    title: "Mindful Explorer",
    badge: "🌿 Balanced Lifestyle Profile",
    emoji: "🌱",
    message:
      "You thrive when life feels balanced and meaningful. MyAI would gently remind you to take breaks, curate content that feeds your curiosity, and help you find joy in small decisions.",
    encouragement:
      "Your thoughtfulness is genuinely rare. You approach life with curiosity and care, and that makes you incredible to learn from. Keep exploring! 🌱",
    suggestions: [
      "Gentle break reminders synced to your natural energy dips",
      "Curiosity-driven content tailored to your evolving interests",
      "Micro-joy moments woven into your daily schedule",
    ],
    actionPlan: [
      "🧘 Start each day with 5 minutes of mindful breathing",
      "📖 Explore one new topic per week aligned with your curiosity",
      "🌿 Take a nature walk 3x per week to reset",
    ],
    insights: {
      peakTime: "8:00 AM – 10:00 AM",
      focusStyle: "Mindful Flow (45 min)",
      growthArea: "Mindfulness & Balance",
      dailyHabit: "5-min breathing before tasks",
    },
    gradientFrom: "oklch(0.55 0.18 160)",
    gradientTo: "oklch(0.6 0.22 200)",
    productivityScore: 78,
    lifestyleTags: ["🧘 Mindful", "🌙 Balanced", "🌍 Curious Learner"],
  },
  {
    id: "seeker",
    title: "Growth Seeker",
    badge: "✨ Self-Discovery Profile",
    emoji: "💪",
    message:
      "You are on an exciting journey of self-discovery. MyAI would build a personalized learning path, suggest mood-boosting activities, and be your biggest cheerleader.",
    encouragement:
      "Every day you choose to grow, you're becoming more of who you're meant to be. Your dedication is inspiring, and I'm excited to learn with you. 💪",
    suggestions: [
      "A personalized learning path evolving with every interaction",
      "Mood-boosting activity suggestions based on your patterns",
      "Daily affirmations and progress nudges to keep you inspired",
    ],
    actionPlan: [
      "📚 Commit to 30 minutes of focused learning daily",
      "🔁 Review your progress every Friday — celebrate wins!",
      "💬 Find a mentor or learning partner in your field",
    ],
    insights: {
      peakTime: "7:00 PM – 9:00 PM",
      focusStyle: "Pomodoro Cycles (25 min)",
      growthArea: "Learning & Skill Building",
      dailyHabit: "Read 15 min + reflect daily",
    },
    gradientFrom: "oklch(0.6 0.22 290)",
    gradientTo: "oklch(0.65 0.2 320)",
    productivityScore: 85,
    lifestyleTags: ["📚 Deep Learner", "💡 Growth Mindset", "🔥 Motivated"],
  },
  {
    id: "visionary",
    title: "Creative Visionary",
    badge: "🎨 Creative Intelligence Profile",
    emoji: "🎨",
    message:
      "Your unique perspective is your superpower. MyAI would protect your creative time, help you channel ideas into action, and keep you inspired every single day.",
    encouragement:
      "Your imagination is your greatest gift. You see possibilities others miss, and that's a superpower worth protecting and nurturing. Dream big! 🎨",
    suggestions: [
      "Protected creative focus windows when your mind is sharpest",
      "Idea capture and action-planning built into your flow",
      "Daily inspiration feeds curated to your creative style",
    ],
    actionPlan: [
      "🎨 Dedicate 30 minutes each evening to creative exploration",
      "📓 Keep an idea journal — capture every spark",
      "🌙 Protect your late-night focus time — it's your superpower",
    ],
    insights: {
      peakTime: "10:00 PM – 12:00 AM",
      focusStyle: "Creative Bursts (60 min)",
      growthArea: "Creative Expression",
      dailyHabit: "Free-write 10 min each morning",
    },
    gradientFrom: "oklch(0.62 0.24 310)",
    gradientTo: "oklch(0.68 0.2 30)",
    productivityScore: 88,
    lifestyleTags: ["🌙 Night Owl", "🎭 Creative Mind", "💫 Big Thinker"],
  },
];

// ─── Determine result from answers ───────────────────────────────────────────

export function getResult(answers: number[]): ResultProfile {
  const score = answers.reduce((sum, a) => sum + a, 0);
  const idx = score % RESULT_PROFILES.length;
  const identity = answers[0]; // 0=Student,1=Professional,2=Creative,3=Entrepreneur
  const goal = answers[1]; // 0=productivity,1=lifestyle,2=career,3=emotional
  if (identity === 2 || goal === 3) return RESULT_PROFILES[3]; // Creative Visionary
  if (goal === 0 || identity === 3) return RESULT_PROFILES[0]; // Ambitious Achiever
  if (goal === 1) return RESULT_PROFILES[1]; // Mindful Explorer
  if (goal === 2) return RESULT_PROFILES[0]; // Achiever
  return RESULT_PROFILES[idx];
}

// ─── Confetti canvas ──────────────────────────────────────────────────────────

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  width: number;
  height: number;
  alpha: number;
}

const CONFETTI_COLORS = [
  "#6366f1",
  "#a855f7",
  "#06b6d4",
  "#ec4899",
  "#ffffff",
  "#818cf8",
  "#c084fc",
];

function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Spawn particles from center-top area
    const particles: ConfettiParticle[] = Array.from({ length: 80 }, () => {
      const angle = (Math.random() * Math.PI) / 1.5 - Math.PI / 1.2;
      const speed = 4 + Math.random() * 9;
      return {
        x: W * 0.35 + Math.random() * W * 0.3,
        y: H * 0.2 + Math.random() * H * 0.05,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        width: 6 + Math.random() * 8,
        height: 4 + Math.random() * 4,
        alpha: 1,
      };
    });

    const startTime = performance.now();
    const DURATION = 3000;
    let rafId: number;

    function draw(now: number) {
      const elapsed = now - startTime;
      if (elapsed > DURATION) {
        ctx!.clearRect(0, 0, W, H);
        return;
      }
      ctx!.clearRect(0, 0, W, H);
      const progress = elapsed / DURATION;

      for (const p of particles) {
        // Physics
        p.vy += 0.18; // gravity
        p.vx *= 0.995; // air resistance
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        // Fade out in last third
        p.alpha = progress > 0.6 ? 1 - (progress - 0.6) / 0.4 : 1;

        ctx!.save();
        ctx!.globalAlpha = p.alpha;
        ctx!.translate(p.x, p.y);
        ctx!.rotate(p.rotation);
        ctx!.fillStyle = p.color;
        // Draw rounded rect confetti piece
        const r = Math.min(p.width, p.height) * 0.25;
        const x = -p.width / 2;
        const y = -p.height / 2;
        ctx!.beginPath();
        ctx!.moveTo(x + r, y);
        ctx!.lineTo(x + p.width - r, y);
        ctx!.arcTo(x + p.width, y, x + p.width, y + r, r);
        ctx!.lineTo(x + p.width, y + p.height - r);
        ctx!.arcTo(x + p.width, y + p.height, x + p.width - r, y + p.height, r);
        ctx!.lineTo(x + r, y + p.height);
        ctx!.arcTo(x, y + p.height, x, y + p.height - r, r);
        ctx!.lineTo(x, y + r);
        ctx!.arcTo(x, y, x + r, y, r);
        ctx!.closePath();
        ctx!.fill();
        ctx!.restore();
      }

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 50 }}
    />
  );
}

// ─── Download as image ────────────────────────────────────────────────────────

// Parse oklch string to an approximate hex/rgb for canvas rendering
// We use a predefined map of profile colors to avoid parsing OKLCH in canvas
const OKLCH_TO_HEX: Record<string, string> = {
  "oklch(0.58 0.22 264)": "#4f46e5",
  "oklch(0.62 0.24 290)": "#7c3aed",
  "oklch(0.55 0.18 160)": "#059669",
  "oklch(0.6 0.22 200)": "#0891b2",
  "oklch(0.6 0.22 290)": "#7c3aed",
  "oklch(0.65 0.2 320)": "#c026d3",
  "oklch(0.62 0.24 310)": "#a21caf",
  "oklch(0.68 0.2 30)": "#ea580c",
};

function resolveColor(oklch: string): string {
  return OKLCH_TO_HEX[oklch] ?? "#6366f1";
}

function drawDownloadCanvas(profile: ResultProfile): HTMLCanvasElement {
  const W = 800;
  const H = 620;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const c1 = resolveColor(profile.gradientFrom);
  const c2 = resolveColor(profile.gradientTo);

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0a0a12");
  bg.addColorStop(1, "#0d0b18");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle top glow
  const glow = ctx.createRadialGradient(W / 2, 0, 0, W / 2, 0, H * 0.65);
  glow.addColorStop(0, `${c1}28`);
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Top accent line
  const topLine = ctx.createLinearGradient(0, 0, W, 0);
  topLine.addColorStop(0, "transparent");
  topLine.addColorStop(0.5, c1);
  topLine.addColorStop(1, "transparent");
  ctx.strokeStyle = topLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.stroke();

  // Card border
  ctx.strokeStyle = `${c1}55`;
  ctx.lineWidth = 1.5;
  roundRect(ctx, 0, 0, W, H, 0);
  ctx.stroke();

  // Profile title
  const titleGrad = ctx.createLinearGradient(W * 0.2, 60, W * 0.8, 60);
  titleGrad.addColorStop(0, c1);
  titleGrad.addColorStop(1, c2);
  ctx.fillStyle = titleGrad;
  ctx.font =
    "bold 38px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(profile.title, W / 2, 72);

  // Subtitle
  ctx.fillStyle = "#888";
  ctx.font = "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("Your MyAI Personality Profile", W / 2, 100);

  // Badge
  ctx.fillStyle = `${c1}22`;
  roundRect(ctx, W / 2 - 130, 112, 260, 28, 14);
  ctx.fill();
  ctx.fillStyle = c1;
  ctx.font =
    "bold 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(profile.badge, W / 2, 131);

  // Divider
  ctx.strokeStyle = `${c1}35`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 156);
  ctx.lineTo(W - 60, 156);
  ctx.stroke();

  // Productivity score section
  ctx.fillStyle = "#555";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("PRODUCTIVITY POTENTIAL", 60, 180);
  ctx.textAlign = "right";
  const scoreGrad = ctx.createLinearGradient(W - 120, 170, W - 60, 170);
  scoreGrad.addColorStop(0, c1);
  scoreGrad.addColorStop(1, c2);
  ctx.fillStyle = scoreGrad;
  ctx.font =
    "bold 14px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${profile.productivityScore}/100`, W - 60, 180);

  // Progress bar track
  ctx.fillStyle = "#1a1a2e";
  roundRect(ctx, 60, 188, W - 120, 8, 4);
  ctx.fill();
  // Progress bar fill
  const barFill = ctx.createLinearGradient(
    60,
    0,
    60 + (W - 120) * (profile.productivityScore / 100),
    0,
  );
  barFill.addColorStop(0, c1);
  barFill.addColorStop(1, c2);
  ctx.fillStyle = barFill;
  roundRect(ctx, 60, 188, (W - 120) * (profile.productivityScore / 100), 8, 4);
  ctx.fill();

  // Insights grid — 4 cards in 2×2
  const insightValues = [
    profile.insights.peakTime,
    profile.insights.focusStyle,
    profile.insights.growthArea,
    profile.insights.dailyHabit,
  ];
  const insightLabels = [
    "Peak Productivity Time",
    "Focus Style",
    "Growth Area",
    "Daily Habit",
  ];
  const insightIcons = ["⚡", "🎯", "🌱", "💡"];
  const cardW = (W - 140) / 2;
  const cardH = 80;
  const cardY = 212;
  const gap = 20;

  for (let i = 0; i < 4; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = 60 + col * (cardW + gap);
    const cy = cardY + row * (cardH + 12);

    ctx.fillStyle = "#0d0d1a";
    roundRect(ctx, cx, cy, cardW, cardH, 10);
    ctx.fill();
    ctx.strokeStyle = `${c1}30`;
    ctx.lineWidth = 1;
    roundRect(ctx, cx, cy, cardW, cardH, 10);
    ctx.stroke();

    ctx.font = "18px serif";
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.fillText(insightIcons[i], cx + 14, cy + 28);

    ctx.fillStyle = "#e0e0e0";
    ctx.font =
      "bold 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText(insightValues[i], cx + 14, cy + 48);

    ctx.fillStyle = "#555";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText(insightLabels[i], cx + 14, cy + 66);
  }

  // Lifestyle tags
  const tagsY = cardY + 2 * (cardH + 12) + 16;
  ctx.fillStyle = "#555";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("LIFESTYLE SNAPSHOT", 60, tagsY);

  let tagX = 60;
  const tagY = tagsY + 14;
  ctx.font = "12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  for (const tag of profile.lifestyleTags) {
    const tw = ctx.measureText(tag).width + 24;
    ctx.fillStyle = `${c1}18`;
    roundRect(ctx, tagX, tagY, tw, 26, 13);
    ctx.fill();
    ctx.strokeStyle = `${c1}40`;
    ctx.lineWidth = 1;
    roundRect(ctx, tagX, tagY, tw, 26, 13);
    ctx.stroke();
    ctx.fillStyle = "#b0b0c0";
    ctx.textAlign = "center";
    ctx.fillText(tag, tagX + tw / 2, tagY + 17);
    ctx.textAlign = "left";
    tagX += tw + 10;
  }

  // Action plan
  const planY = tagY + 46;
  ctx.fillStyle = "#555";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("YOUR ACTION PLAN", 60, planY);

  for (let i = 0; i < Math.min(3, profile.actionPlan.length); i++) {
    const ay = planY + 18 + i * 32;
    ctx.fillStyle = "#0d0d1a";
    roundRect(ctx, 60, ay, W - 120, 26, 8);
    ctx.fill();
    ctx.strokeStyle = c1;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(60, ay + 4);
    ctx.lineTo(60, ay + 22);
    ctx.stroke();
    ctx.fillStyle = "#d0d0d8";
    ctx.font =
      "12.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.textAlign = "left";
    // strip emoji for canvas rendering
    const cleanAction = profile.actionPlan[i]
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27FF}]/gu, "")
      .trim();
    ctx.fillText(cleanAction, 72, ay + 17);
  }

  // Bottom branding
  const brandY = H - 26;
  ctx.fillStyle = `${c1}40`;
  ctx.font =
    "bold 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("myai.app — Personal Decision Intelligence", W / 2, brandY);

  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

// ─── Download button ──────────────────────────────────────────────────────────

function DownloadButton({
  profile,
  gradientFrom,
  gradientTo,
}: {
  profile: ResultProfile;
  gradientFrom: string;
  gradientTo: string;
}) {
  const [saving, setSaving] = useState(false);

  const handleDownload = () => {
    setSaving(true);
    // Use rAF to let the state update render first
    requestAnimationFrame(() => {
      const canvas = drawDownloadCanvas(profile);
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `myai-${profile.id}-profile.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => setSaving(false), 1200);
    });
  };

  return (
    <button
      type="button"
      data-ocid="quiz-result-download"
      onClick={handleDownload}
      disabled={saving}
      className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-smooth hover:scale-105 active:scale-100 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}10, ${gradientTo}08)`,
        border: `1px solid ${gradientFrom}40`,
        color: "oklch(0.78 0.08 264)",
        backdropFilter: "blur(10px)",
        boxShadow: saving
          ? `0 0 18px ${gradientFrom}35`
          : `0 0 12px ${gradientFrom}18`,
      }}
    >
      <AnimatePresence mode="wait">
        {saving ? (
          <motion.span
            key="saving"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
            style={{ color: `${gradientFrom}` }}
          >
            <span
              className="w-3 h-3 rounded-full border-2 border-current border-t-transparent"
              style={{ animation: "spin 0.7s linear infinite" }}
            />
            <span>Saving…</span>
          </motion.span>
        ) : (
          <motion.span
            key="download"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Card</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

export function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <span
          className="text-xs font-medium"
          style={{ color: "oklch(0.6 0 0)" }}
        >
          Step {step} of {total}
        </span>
        <span
          className="text-xs font-medium"
          style={{ color: "oklch(0.7 0.14 264)" }}
        >
          {Math.round((step / total) * 100)}% complete
        </span>
      </div>
      <div
        className="w-full h-1.5 rounded-full"
        style={{ background: "oklch(0.2 0 0)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.65 0.22 264), oklch(0.68 0.22 300))",
            boxShadow: "0 0 8px oklch(0.65 0.22 264 / 0.6)",
          }}
          initial={false}
          animate={{ width: `${(step / total) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// ─── Option card ──────────────────────────────────────────────────────────────

export function OptionCard({
  label,
  index,
  selected,
  onSelect,
}: {
  label: string;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      data-ocid={`quiz-option-${index}`}
      className="w-full text-left px-5 py-4 rounded-xl font-medium text-sm transition-all duration-200 relative overflow-hidden group"
      style={
        selected
          ? {
              background: "oklch(0.65 0.12 264 / 0.22)",
              border: "1px solid oklch(0.65 0.22 264 / 0.7)",
              color: "oklch(0.92 0 0)",
              boxShadow:
                "0 0 20px oklch(0.65 0.22 264 / 0.3), inset 0 0 20px oklch(0.65 0.12 264 / 0.08)",
            }
          : {
              background: "oklch(0.15 0 0 / 0.6)",
              border: "1px solid oklch(0.28 0 0 / 0.6)",
              color: "oklch(0.7 0 0)",
            }
      }
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-200"
          style={
            selected
              ? {
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.22 264), oklch(0.68 0.22 300))",
                  color: "#fff",
                  boxShadow: "0 0 12px oklch(0.65 0.22 264 / 0.7)",
                }
              : {
                  background: "oklch(0.22 0 0)",
                  color: "oklch(0.55 0 0)",
                }
          }
        >
          {String.fromCharCode(65 + index)}
        </div>
        <span>{label}</span>
      </div>
      {!selected && (
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none rounded-xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.06)" }}
        />
      )}
    </motion.button>
  );
}

// ─── Insight card ─────────────────────────────────────────────────────────────

const INSIGHT_ICONS = ["⚡", "🎯", "🌱", "💡"];
const INSIGHT_LABELS = [
  "Peak Productivity Time",
  "Focus Style",
  "Growth Area",
  "Daily Habit Suggestion",
];

export function InsightCard({
  icon,
  label,
  value,
  gradientFrom,
  delay,
}: {
  icon: string;
  label: string;
  value: string;
  gradientFrom: string;
  gradientTo?: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      className="rounded-xl p-4 flex flex-col gap-2 relative overflow-hidden"
      style={{
        background: "oklch(0.10 0 0 / 0.7)",
        border: `1px solid ${gradientFrom}40`,
        boxShadow: `0 0 20px ${gradientFrom}20, inset 0 0 20px ${gradientFrom}08`,
      }}
    >
      {/* Glow orb behind */}
      <div
        className="absolute -top-4 -right-4 w-16 h-16 rounded-full pointer-events-none blur-xl"
        style={{ background: `${gradientFrom}25` }}
        aria-hidden="true"
      />
      <span className="text-2xl leading-none relative z-10">{icon}</span>
      <p
        className="text-sm font-bold leading-snug relative z-10"
        style={{ color: "oklch(0.90 0 0)" }}
      >
        {value}
      </p>
      <p
        className="text-xs font-medium relative z-10"
        style={{ color: "oklch(0.5 0 0)" }}
      >
        {label}
      </p>
    </motion.div>
  );
}

// ─── Lifestyle tag pill ───────────────────────────────────────────────────────

function LifestyleTag({
  label,
  gradientFrom,
  gradientTo,
  delay,
}: {
  label: string;
  gradientFrom: string;
  gradientTo: string;
  delay: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay, ease: "backOut" }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}18, ${gradientTo}14)`,
        border: `1px solid ${gradientFrom}45`,
        color: "oklch(0.80 0.06 264)",
        backdropFilter: "blur(8px)",
      }}
    >
      {label}
    </motion.span>
  );
}

// ─── Productivity score bar ───────────────────────────────────────────────────

function ProductivityBar({
  score,
  gradientFrom,
  gradientTo,
}: {
  score: number;
  gradientFrom: string;
  gradientTo: string;
}) {
  const controls = useAnimation();

  useEffect(() => {
    // Small delay to let card entrance finish before filling
    const t = setTimeout(() => {
      controls.start({ width: `${score}%` });
    }, 600);
    return () => clearTimeout(t);
  }, [controls, score]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
    >
      <div className="flex justify-between items-center mb-2">
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "oklch(0.55 0.1 264)" }}
        >
          Productivity Potential
        </span>
        <span
          className="text-sm font-bold tabular-nums"
          style={{
            background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {score}/100
        </span>
      </div>
      <div
        className="w-full h-2.5 rounded-full overflow-hidden"
        style={{ background: "oklch(0.18 0 0)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: "0%" }}
          animate={controls}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          style={{
            background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
            boxShadow: `0 0 12px ${gradientFrom}70`,
          }}
        />
      </div>
    </motion.div>
  );
}

// ─── Share button with clipboard ─────────────────────────────────────────────

function ShareButton({
  profileTitle,
  gradientFrom,
  gradientTo,
}: {
  profileTitle: string;
  gradientFrom: string;
  gradientTo: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = `I just discovered my MyAI profile: ${profileTitle}! 🚀 Take your quiz at myai.app #MyAI #PersonalGrowth`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback: silent fail — clipboard API may be restricted
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button
      type="button"
      data-ocid="quiz-result-share"
      onClick={handleShare}
      className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-smooth hover:scale-105 active:scale-100 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}18, ${gradientTo}12)`,
        border: `1px solid ${gradientFrom}45`,
        color: "oklch(0.78 0.08 264)",
        backdropFilter: "blur(10px)",
        boxShadow: `0 0 16px ${gradientFrom}20`,
      }}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
            style={{ color: "oklch(0.72 0.18 142)" }}
          >
            <span>✓</span>
            <span>Copied!</span>
          </motion.span>
        ) : (
          <motion.span
            key="share"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <span>🔗</span>
            <span>Share Your Profile</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

// ─── Premium Result card ──────────────────────────────────────────────────────

export function ResultCard({
  profile,
  onReset,
}: {
  profile: ResultProfile;
  onReset: () => void;
}) {
  const { openModal } = useWaitlist();
  const insights = [
    profile.insights.peakTime,
    profile.insights.focusStyle,
    profile.insights.growthArea,
    profile.insights.dailyHabit,
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        minHeight: 520,
        boxShadow: `0 0 60px ${profile.gradientFrom}35, 0 0 100px ${profile.gradientTo}18, 0 24px 48px rgba(0,0,0,0.5)`,
        border: `1px solid ${profile.gradientFrom}45`,
      }}
    >
      {/* Card background with gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 0%, ${profile.gradientFrom}22 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 100% 100%, ${profile.gradientTo}18 0%, transparent 60%),
            oklch(0.10 0 0 / 0.95)
          `,
        }}
      />

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(${profile.gradientFrom}30 1px, transparent 1px),
            linear-gradient(90deg, ${profile.gradientFrom}30 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 100% 70% at 50% 0%, black, transparent)",
        }}
      />

      <div className="relative z-10 p-6 sm:p-8 space-y-5">
        {/* ── Header ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-center"
        >
          {/* Large profile emoji */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.15,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="text-6xl mb-4 leading-none select-none"
            aria-hidden="true"
          >
            {profile.emoji}
          </motion.div>

          <h3
            className="font-display text-3xl font-bold mb-1 leading-tight"
            style={{
              background: `linear-gradient(135deg, ${profile.gradientFrom}, ${profile.gradientTo})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: `drop-shadow(0 0 18px ${profile.gradientFrom}55)`,
            }}
          >
            {profile.title}
          </h3>

          <p className="text-sm mb-4" style={{ color: "oklch(0.5 0 0)" }}>
            Your MyAI Personality Profile
          </p>

          {/* Decorative divider */}
          <div className="flex items-center gap-3 mb-1">
            <div
              className="flex-1 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${profile.gradientFrom}50, transparent)`,
              }}
            />
            <span
              className="text-xs font-bold tracking-widest uppercase px-2"
              style={{ color: `${profile.gradientFrom}`, opacity: 0.7 }}
            >
              {profile.badge}
            </span>
            <div
              className="flex-1 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${profile.gradientFrom}50, transparent)`,
              }}
            />
          </div>
        </motion.div>

        {/* ── Productivity Score ─────────────────────────────────────── */}
        <ProductivityBar
          score={profile.productivityScore}
          gradientFrom={profile.gradientFrom}
          gradientTo={profile.gradientTo}
        />

        {/* ── Insight cards — 2×2 grid ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "oklch(0.55 0.1 264)" }}
          >
            Your Personalized Insights
          </p>
          <div className="grid grid-cols-2 gap-3">
            {insights.map((value, i) => (
              <InsightCard
                key={INSIGHT_LABELS[i]}
                icon={INSIGHT_ICONS[i]}
                label={INSIGHT_LABELS[i]}
                value={value}
                gradientFrom={profile.gradientFrom}
                gradientTo={profile.gradientTo}
                delay={0.4 + i * 0.07}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Lifestyle Snapshot ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55, ease: "easeOut" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "oklch(0.55 0.1 264)" }}
          >
            Lifestyle Snapshot
          </p>
          <div className="flex flex-wrap gap-2">
            {profile.lifestyleTags.map((tag, i) => (
              <LifestyleTag
                key={tag}
                label={tag}
                gradientFrom={profile.gradientFrom}
                gradientTo={profile.gradientTo}
                delay={0.6 + i * 0.07}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Action plan ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.65, ease: "easeOut" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "oklch(0.55 0.1 264)" }}
          >
            Your Personalized Action Plan
          </p>
          <div className="space-y-2.5">
            {profile.actionPlan.map((action, i) => (
              <motion.div
                key={action}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.7 + i * 0.08,
                  ease: "easeOut",
                }}
                className="flex items-start gap-3 rounded-xl p-3.5 relative overflow-hidden"
                style={{
                  background: "oklch(0.10 0 0 / 0.55)",
                  borderLeft: `3px solid ${profile.gradientFrom}`,
                  border: `1px solid ${profile.gradientFrom}22`,
                  borderLeftWidth: "3px",
                  borderLeftColor: profile.gradientFrom,
                }}
              >
                <span
                  className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${profile.gradientFrom}35, ${profile.gradientTo}30)`,
                    border: `1px solid ${profile.gradientFrom}50`,
                    color: "oklch(0.75 0.12 264)",
                  }}
                >
                  {i + 1}
                </span>
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(0.70 0 0)" }}
                >
                  {action}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── AI encouragement quote ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.95, ease: "easeOut" }}
          className="rounded-xl p-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${profile.gradientFrom}12, ${profile.gradientTo}10)`,
            border: `1px solid ${profile.gradientFrom}40`,
            boxShadow: `0 0 24px ${profile.gradientFrom}18`,
          }}
        >
          <span
            className="absolute top-3 left-4 text-4xl font-serif leading-none pointer-events-none select-none"
            style={{ color: `${profile.gradientFrom}40` }}
            aria-hidden="true"
          >
            "
          </span>
          <div className="pl-6 pr-2">
            <p
              className="text-sm leading-relaxed italic font-medium"
              style={{ color: "oklch(0.78 0.06 264)" }}
            >
              {profile.encouragement}
            </p>
            <p
              className="mt-2 text-xs font-semibold"
              style={{
                background: `linear-gradient(90deg, ${profile.gradientFrom}, ${profile.gradientTo})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              — MyAI
            </p>
          </div>
        </motion.div>

        {/* ── CTAs ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.05, ease: "easeOut" }}
          className="space-y-3 pt-1"
        >
          {/* Primary CTA */}
          <button
            type="button"
            data-ocid="quiz-result-waitlist-cta"
            onClick={openModal}
            className="w-full py-3.5 rounded-xl font-semibold text-sm transition-smooth hover:scale-105 active:scale-100"
            style={{
              background: `linear-gradient(135deg, ${profile.gradientFrom}, ${profile.gradientTo})`,
              boxShadow: `0 0 22px ${profile.gradientFrom}50`,
              color: "#fff",
            }}
          >
            Get Early Access →
          </button>

          {/* Share + Download row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <ShareButton
              profileTitle={profile.title}
              gradientFrom={profile.gradientFrom}
              gradientTo={profile.gradientTo}
            />
            <DownloadButton
              profile={profile}
              gradientFrom={profile.gradientFrom}
              gradientTo={profile.gradientTo}
            />
          </div>

          {/* Retake */}
          <button
            type="button"
            data-ocid="quiz-result-restart"
            onClick={onReset}
            className="w-full py-2.5 rounded-xl font-medium text-sm transition-smooth hover:bg-muted/10"
            style={{
              border: "1px solid oklch(0.28 0 0 / 0.5)",
              color: "oklch(0.45 0 0)",
            }}
          >
            ↺ Retake Quiz
          </button>
        </motion.div>
      </div>

      {/* ── Watermark ─────────────────────────────────────────────────────── */}
      <div
        className="absolute bottom-3 right-4 text-xs font-mono pointer-events-none select-none"
        style={{ color: `${profile.gradientFrom}50`, letterSpacing: "0.05em" }}
        aria-hidden="true"
      >
        myai.app
      </div>
    </motion.div>
  );
}

// ─── Main OnboardingSection ───────────────────────────────────────────────────

export default function OnboardingSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);
  const [result, setResult] = useState<ResultProfile | null>(null);
  const [direction, setDirection] = useState(1);

  const step = QUIZ_STEPS[currentStep];
  const total = QUIZ_STEPS.length;

  const handleSelect = (idx: number) => setSelected(idx);

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    if (currentStep < total - 1) {
      setDirection(1);
      setAnswers(newAnswers);
      setCurrentStep((s) => s + 1);
      setSelected(null);
    } else {
      const profile = getResult(newAnswers);
      setResult(profile);
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setSelected(null);
    setCompleted(false);
    setResult(null);
    setDirection(-1);
  };

  return (
    <section
      id="onboarding"
      className="relative py-24 overflow-hidden"
      style={{ background: "oklch(0.10 0.01 264 / 1)" }}
      data-ocid="section-onboarding"
    >
      {/* Confetti burst on completion */}
      {completed && <ConfettiCanvas key="confetti" />}

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.18 264 / 0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.65 0.18 264 / 0.4), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-5"
            style={{
              background: "oklch(0.65 0.12 264 / 0.12)",
              border: "1px solid oklch(0.65 0.12 264 / 0.3)",
              color: "oklch(0.75 0.14 264)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "oklch(0.7 0.2 264)" }}
            />
            Interactive Demo
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.94 0.04 264), oklch(0.97 0 0))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Discover Your
            </span>{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.22 264), oklch(0.68 0.25 280), oklch(0.7 0.22 310))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 16px oklch(0.65 0.22 264 / 0.4))",
              }}
            >
              AI Profile
            </span>
          </h2>
          <p
            className="text-base md:text-lg max-w-xl mx-auto"
            style={{ color: "oklch(0.6 0 0)" }}
          >
            Answer 5 quick questions and see what MyAI would say to you
            personally
          </p>
        </motion.div>

        {/* Quiz / Result card */}
        <motion.div
          className="max-w-xl mx-auto"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={`step-${currentStep}`}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="rounded-2xl p-6 sm:p-8 backdrop-blur-sm"
                style={{
                  background: "oklch(0.13 0 0 / 0.85)",
                  border: "1px solid oklch(0.65 0.12 264 / 0.2)",
                  boxShadow:
                    "0 0 60px oklch(0.55 0.18 264 / 0.1), 0 24px 48px rgba(0,0,0,0.4)",
                }}
              >
                <ProgressBar step={currentStep + 1} total={total} />

                <h3
                  className="font-display text-xl font-semibold mb-6 leading-snug"
                  style={{ color: "oklch(0.92 0 0)" }}
                >
                  {step.question}
                </h3>

                <fieldset className="space-y-3 mb-8">
                  <legend className="sr-only">Quiz options</legend>
                  {step.options.map((opt, idx) => (
                    <OptionCard
                      key={opt}
                      label={opt}
                      index={idx}
                      selected={selected === idx}
                      onSelect={() => handleSelect(idx)}
                    />
                  ))}
                </fieldset>

                <div className="flex items-center justify-between">
                  {currentStep > 0 ? (
                    <button
                      type="button"
                      data-ocid="quiz-back"
                      onClick={() => {
                        setDirection(-1);
                        setCurrentStep((s) => s - 1);
                        setAnswers((a) => a.slice(0, -1));
                        setSelected(answers[currentStep - 1] ?? null);
                      }}
                      className="px-5 py-2.5 rounded-lg text-sm font-medium transition-smooth hover:bg-muted/20"
                      style={{
                        border: "1px solid oklch(0.28 0 0 / 0.6)",
                        color: "oklch(0.55 0 0)",
                      }}
                    >
                      ← Back
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    data-ocid="quiz-next"
                    onClick={handleNext}
                    disabled={selected === null}
                    className="px-7 py-2.5 rounded-lg text-sm font-semibold transition-smooth hover:scale-105 active:scale-100 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={
                      selected !== null
                        ? {
                            background:
                              "linear-gradient(135deg, oklch(0.58 0.22 264), oklch(0.62 0.24 290))",
                            boxShadow: "0 0 16px oklch(0.58 0.22 264 / 0.4)",
                            color: "#fff",
                          }
                        : {
                            background: "oklch(0.22 0 0)",
                            color: "oklch(0.45 0 0)",
                          }
                    }
                  >
                    {currentStep === total - 1 ? "See My Profile →" : "Next →"}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {result && (
                  <ResultCard profile={result} onReset={handleReset} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Scoped spin keyframe for download button */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
