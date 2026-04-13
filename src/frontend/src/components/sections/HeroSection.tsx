import { useWaitlist } from "@/App";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Neural network canvas background ────────────────────────────────────────

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
  pulse: number;
  pulseSpeed: number;
}

function initNodes(width: number, height: number, count: number): Node[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: 2 + Math.random() * 3,
    hue: 250 + Math.random() * 60,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.01 + Math.random() * 0.02,
  }));
}

function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      nodesRef.current = initNodes(canvas.width, canvas.height, 55);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const MAX_DIST = 160;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.save();
      ctx.strokeStyle = "rgba(90, 100, 200, 0.05)";
      ctx.lineWidth = 0.5;
      const GRID = 64;
      for (let x = 0; x < w; x += GRID) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += GRID) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      const nodes = nodesRef.current;
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += node.pulseSpeed;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.25;
            const hue = (nodes[i].hue + nodes[j].hue) / 2;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `hsla(${hue}, 70%, 65%, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        const glow = Math.sin(node.pulse) * 0.5 + 0.5;
        const r = node.radius + glow * 2;
        const grad = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          r * 4,
        );
        grad.addColorStop(
          0,
          `hsla(${node.hue}, 80%, 70%, ${0.7 + glow * 0.3})`,
        );
        grad.addColorStop(0.4, `hsla(${node.hue}, 70%, 60%, 0.3)`);
        grad.addColorStop(1, `hsla(${node.hue}, 60%, 55%, 0)`);
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${node.hue}, 90%, 80%, 0.9)`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
    />
  );
}

// ─── Floating orbs ────────────────────────────────────────────────────────────

function FloatingOrbs() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="absolute rounded-full blur-3xl animate-float"
        style={{
          top: "15%",
          left: "10%",
          width: 480,
          height: 480,
          background:
            "radial-gradient(circle, oklch(0.55 0.22 264 / 0.18) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl animate-float-delayed"
        style={{
          bottom: "10%",
          right: "8%",
          width: 420,
          height: 420,
          background:
            "radial-gradient(circle, oklch(0.6 0.2 300 / 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full blur-2xl"
        style={{
          top: "55%",
          left: "55%",
          width: 280,
          height: 280,
          background:
            "radial-gradient(circle, oklch(0.65 0.18 280 / 0.12) 0%, transparent 70%)",
          animation: "float 9s ease-in-out infinite 3s",
        }}
      />
      <div
        className="absolute rounded-full border opacity-10"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderColor: "oklch(0.65 0.12 264)",
        }}
      />
      <div
        className="absolute rounded-full border opacity-5"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1050,
          height: 1050,
          borderColor: "oklch(0.65 0.12 264)",
        }}
      />
    </div>
  );
}

// ─── Scroll indicator ─────────────────────────────────────────────────────────

function ScrollIndicator() {
  return (
    <button
      type="button"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-80 transition-smooth cursor-pointer bg-transparent border-0 p-0"
      onClick={() =>
        document
          .getElementById("problem")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      aria-label="Scroll to next section"
    >
      <span className="text-xs text-muted-foreground tracking-widest uppercase font-medium select-none">
        Scroll
      </span>
      <div
        className="w-5 h-9 rounded-full border flex items-start justify-center pt-1.5"
        style={{ borderColor: "oklch(0.65 0.12 264 / 0.5)" }}
      >
        <motion.div
          className="w-1 h-2 rounded-full"
          style={{ background: "oklch(0.65 0.12 264)" }}
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>
    </button>
  );
}

// ─── Animated count-up stat ───────────────────────────────────────────────────

interface StatConfig {
  endValue: number;
  suffix: string;
  prefix: string;
  label: string;
  duration: number;
}

function AnimatedStat({ stat, inView }: { stat: StatConfig; inView: boolean }) {
  const [displayed, setDisplayed] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) {
      setDisplayed(0);
      startRef.current = null;
      return;
    }

    const animate = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / stat.duration, 1);
      // ease-out cubic
      const eased = 1 - (1 - progress) ** 3;
      setDisplayed(Math.round(eased * stat.endValue));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, stat.duration, stat.endValue]);

  const formatted =
    stat.endValue >= 1000
      ? `${(displayed / 1000).toFixed(displayed >= stat.endValue ? 0 : 1)}K`
      : displayed.toString();

  return (
    <div className="text-center">
      <div
        className="text-2xl md:text-3xl font-bold font-display tabular-nums"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.7 0.2 264), oklch(0.72 0.22 300))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 12px oklch(0.65 0.2 264 / 0.5))",
        }}
      >
        {stat.prefix}
        {stat.endValue === 98 ? displayed : formatted}
        {stat.suffix}
      </div>
      <div className="text-xs mt-1" style={{ color: "oklch(0.55 0 0)" }}>
        {stat.label}
      </div>
    </div>
  );
}

// ─── Stats config ─────────────────────────────────────────────────────────────

const HERO_STATS: StatConfig[] = [
  {
    endValue: 50000,
    suffix: "+",
    prefix: "",
    label: "Decisions Helped",
    duration: 2000,
  },
  {
    endValue: 12000,
    suffix: "+",
    prefix: "",
    label: "Active Users",
    duration: 1800,
  },
  {
    endValue: 10,
    suffix: "M+",
    prefix: "",
    label: "Personalized Insights",
    duration: 1600,
  },
  {
    endValue: 98,
    suffix: "%",
    prefix: "",
    label: "Satisfaction Rate",
    duration: 1400,
  },
  {
    endValue: 24,
    suffix: "/7",
    prefix: "",
    label: "Always Learning",
    duration: 1200,
  },
];

// ─── Main HeroSection ─────────────────────────────────────────────────────────

const STAGGER = 0.18;

export default function HeroSection() {
  const { openModal } = useWaitlist();
  const statsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(statsRef, { once: true, margin: "-80px" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      data-ocid="section-hero"
    >
      <NeuralCanvas />
      <FloatingOrbs />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, oklch(0.09 0 0 / 0.65) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 text-center relative z-10 pt-24 pb-32">
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium select-none"
          style={{
            background: "oklch(0.65 0.12 264 / 0.12)",
            border: "1px solid oklch(0.65 0.12 264 / 0.35)",
            color: "oklch(0.75 0.14 264)",
          }}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0 }}
          data-ocid="hero-badge"
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "oklch(0.7 0.18 264)" }}
          />
          <span>AI-Powered</span>
          <span className="opacity-40">•</span>
          <span>Privacy First</span>
          <span className="opacity-40">•</span>
          <span>Always Learning</span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.06]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: STAGGER * 1 }}
          data-ocid="hero-headline"
        >
          <span
            className="block"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.94 0.04 264), oklch(0.97 0 0))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Your Personal AI That
          </span>
          <span
            className="block"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.65 0.22 264), oklch(0.68 0.25 280), oklch(0.7 0.22 310))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 24px oklch(0.65 0.22 264 / 0.45))",
            }}
          >
            Understands You
          </span>
          <span
            className="block"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.94 0.04 264), oklch(0.97 0 0))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Better Every Day
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "oklch(0.65 0 0)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: STAGGER * 2 }}
          data-ocid="hero-subtitle"
        >
          Not general advice.{" "}
          <span style={{ color: "oklch(0.82 0.08 264)" }}>
            Personalized intelligence built for your life.
          </span>{" "}
          MyAI learns your habits, preferences, and patterns to help you make
          smarter decisions — every single day.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: STAGGER * 3 }}
        >
          <button
            type="button"
            data-ocid="cta-join-waitlist"
            onClick={openModal}
            className="relative px-9 py-4 rounded-xl font-semibold text-base overflow-hidden group transition-smooth hover:scale-105 active:scale-100"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.58 0.22 264), oklch(0.62 0.24 290), oklch(0.65 0.2 310))",
              boxShadow:
                "0 0 24px oklch(0.58 0.22 264 / 0.45), 0 4px 20px rgba(0,0,0,0.4)",
              color: "#fff",
            }}
          >
            <span
              className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
              }}
            />
            Join the Waitlist
          </button>

          <button
            type="button"
            data-ocid="cta-explore-features"
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-9 py-4 rounded-xl font-semibold text-base transition-smooth hover:scale-105 active:scale-100"
            style={{
              border: "1px solid oklch(0.65 0.12 264 / 0.35)",
              background: "oklch(0.65 0.12 264 / 0.08)",
              color: "oklch(0.82 0.1 264)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "oklch(0.65 0.22 264 / 0.6)";
              (e.currentTarget as HTMLButtonElement).style.background =
                "oklch(0.65 0.12 264 / 0.14)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 14px oklch(0.65 0.18 264 / 0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "oklch(0.65 0.12 264 / 0.35)";
              (e.currentTarget as HTMLButtonElement).style.background =
                "oklch(0.65 0.12 264 / 0.08)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            Explore Features ↓
          </button>
        </motion.div>

        {/* Animated stats */}
        <motion.div
          ref={statsRef}
          className="grid grid-cols-3 md:grid-cols-5 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: STAGGER * 4 }}
          data-ocid="hero-stats"
        >
          {HERO_STATS.map((stat) => (
            <AnimatedStat key={stat.label} stat={stat} inView={inView} />
          ))}
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
