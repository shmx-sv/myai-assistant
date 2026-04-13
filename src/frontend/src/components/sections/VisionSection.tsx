import { useWaitlist } from "@/App";
import { motion } from "motion/react";

const visionCards = [
  {
    emoji: "🤝",
    title: "Your Daily Companion",
    desc: "From the moment you wake up to when you wind down, MyAI is there — anticipating your needs and supporting every decision with quiet intelligence.",
    gradient:
      "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.15), oklch(0.60 0.10 264 / 0.05))",
    border: "oklch(0.65 0.12 264 / 0.3)",
    glow: "oklch(0.65 0.12 264 / 0.2)",
  },
  {
    emoji: "🧭",
    title: "Your Life Coach",
    desc: "Not just suggestions, but a growth partner. MyAI helps you track patterns, break habits, level up skills, and become the best version of yourself.",
    gradient:
      "linear-gradient(135deg, oklch(0.70 0.18 300 / 0.15), oklch(0.65 0.15 280 / 0.05))",
    border: "oklch(0.70 0.18 300 / 0.3)",
    glow: "oklch(0.70 0.18 300 / 0.2)",
  },
  {
    emoji: "⭐",
    title: "Your Trusted Advisor",
    desc: "Like having a knowledgeable, deeply caring advisor in your pocket — one that knows you better than anyone and always has your best interests at heart.",
    gradient:
      "linear-gradient(135deg, oklch(0.75 0.20 264 / 0.15), oklch(0.68 0.18 300 / 0.05))",
    border: "oklch(0.68 0.16 282 / 0.3)",
    glow: "oklch(0.68 0.16 282 / 0.2)",
  },
];

export default function VisionSection() {
  const { openModal } = useWaitlist();

  return (
    <section
      id="vision"
      className="py-32 relative overflow-hidden bg-background"
      data-ocid="section-vision"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.05)" }}
        />
        <div
          className="absolute top-1/3 right-10 w-64 h-64 rounded-full blur-2xl animate-float"
          style={{ background: "oklch(0.70 0.18 300 / 0.06)" }}
        />
        <div
          className="absolute bottom-1/4 left-16 w-48 h-48 rounded-full blur-2xl"
          style={{
            background: "oklch(0.65 0.12 264 / 0.05)",
            animation: "float 4s ease-in-out infinite 2s",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.65 0.12 264 / 0.2), transparent)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border"
            style={{
              color: "oklch(0.75 0.12 264)",
              borderColor: "oklch(0.65 0.12 264 / 0.25)",
              background: "oklch(0.65 0.12 264 / 0.08)",
            }}
          >
            Future Vision
          </span>
          <h2
            className="font-display text-4xl md:text-6xl font-bold mt-3 mb-6"
            style={{ textShadow: "0 0 40px oklch(0.65 0.12 264 / 0.3)" }}
          >
            The future of{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.75 0.14 264), oklch(0.72 0.20 300), oklch(0.78 0.22 264))",
              }}
            >
              decision-making
            </span>
            <br />
            is personal.
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We're building toward a world where AI doesn't just answer questions
            — it anticipates your needs, supports your growth, and becomes an
            indispensable part of your everyday life.
          </p>
        </motion.div>

        {/* Vision cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
          {visionCards.map((card, i) => (
            <motion.div
              key={card.title}
              data-ocid={`vision-card-${i + 1}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.13 }}
              className="rounded-2xl p-7 text-left transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: card.gradient,
                border: `1px solid ${card.border}`,
                backdropFilter: "blur(16px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 0 32px ${card.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{
                  background: `${card.border.replace("0.3)", "0.12)")}`,
                  border: `1px solid ${card.border}`,
                }}
              >
                {card.emoji}
              </div>
              <h3 className="font-display font-semibold text-lg mb-3 text-foreground">
                {card.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-lg mx-auto"
        >
          <div
            className="rounded-3xl p-10"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.13 0.008 264 / 0.8), oklch(0.11 0.006 300 / 0.6))",
              border: "1px solid oklch(0.65 0.12 264 / 0.2)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 0 48px oklch(0.65 0.12 264 / 0.12)",
            }}
          >
            <h3 className="font-display text-3xl font-bold mb-3 text-foreground">
              Ready to Meet Your AI?
            </h3>
            <p className="text-muted-foreground text-base mb-8 leading-relaxed">
              Be among the first to experience the future of personal AI. No
              spam. No commitments. Just early access.
            </p>
            <button
              type="button"
              onClick={openModal}
              className="btn-primary relative overflow-hidden group hover:scale-105 active:scale-100 transition-smooth"
              style={{
                boxShadow: "0 0 28px oklch(0.65 0.12 264 / 0.4)",
              }}
              data-ocid="cta-vision-waitlist"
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
