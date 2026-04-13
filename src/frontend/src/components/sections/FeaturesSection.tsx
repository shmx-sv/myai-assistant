import { useWaitlist } from "@/App";
import { motion } from "motion/react";

const features = [
  {
    emoji: "🎓",
    title: "Personalized Learning System",
    desc: "Learns from your answers and preferences with smart onboarding questions. Continuously improves its recommendations over time, getting sharper with every interaction. Think of it as a study partner that truly understands how you learn.",
    badge: "AI-Powered",
    badgeType: "accent" as const,
  },
  {
    emoji: "📊",
    title: "Behavior-Based Intelligence",
    desc: "Identifies your productive and distracted time periods by tracking real usage patterns (with your permission). Builds personalized schedules that align with your natural energy rhythms. No more forcing productivity against your own biology.",
    badge: "Smart",
    badgeType: "accent" as const,
  },
  {
    emoji: "👗",
    title: "Smart Lifestyle Assistant",
    desc: "Suggests outfits based on weather, style history, and color suitability — so you always look your best. Recommends food based on budget, recent eating habits, and nutritional needs. Travel packing lists tailored to your destination and trip length.",
    badge: "AI-Powered",
    badgeType: "accent" as const,
  },
  {
    emoji: "🎵",
    title: "Mood Detection System",
    desc: "Uses activity patterns and optional music data to detect your mood indirectly and respond like a supportive best friend. Adapts its tone and recommendations to match your emotional state. When you're off, MyAI notices — and helps.",
    badge: "Empathetic",
    badgeType: "accent" as const,
  },
  {
    emoji: "🚀",
    title: "Career & Learning Guidance",
    desc: "Analyzes content consumption to identify your interests automatically — no manual input needed. Suggests relevant courses, skills, and career paths that align with your emerging strengths. Your next breakthrough might be one suggestion away.",
    badge: "Smart",
    badgeType: "accent" as const,
  },
  {
    emoji: "💰",
    title: "Smart Budget Assistant",
    desc: "Helps you avoid overspending with intelligent purchase and food choice suggestions. Works within your optional financial preferences and real spending patterns. Saving money doesn't have to mean sacrificing quality of life.",
    badge: "Privacy-Safe",
    badgeType: "accent" as const,
  },
  {
    emoji: "🔐",
    title: "Privacy Control",
    desc: "You control exactly what MyAI can access — and can turn permissions on or off at any time. Transparent, ethical AI by design with no hidden data sharing or third-party access. Your data is a tool for your benefit, never anyone else's.",
    badge: "Privacy-Safe",
    badgeType: "accent" as const,
  },
];

const glowColors = [
  "oklch(0.65 0.12 264)",
  "oklch(0.7 0.18 300)",
  "oklch(0.65 0.12 264)",
  "oklch(0.68 0.20 300)",
  "oklch(0.65 0.14 280)",
  "oklch(0.65 0.12 264)",
  "oklch(0.72 0.18 142)",
];

const staggerClasses = [
  "animate-stagger-1",
  "animate-stagger-2",
  "animate-stagger-3",
  "animate-stagger-4",
  "",
  "",
  "",
];

export default function FeaturesSection() {
  const { openModal } = useWaitlist();
  return (
    <section
      id="features"
      className="py-28 relative overflow-hidden"
      data-ocid="section-features"
      style={{ background: "oklch(0.10 0.008 264)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.65 0.12 264 / 0.3), transparent)",
          }}
        />
        <div
          className="absolute top-1/4 right-10 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.05)" }}
        />
        <div
          className="absolute bottom-1/4 left-10 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "oklch(0.7 0.18 300 / 0.04)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border"
            style={{
              color: "oklch(0.75 0.12 264)",
              borderColor: "oklch(0.65 0.12 264 / 0.25)",
              background: "oklch(0.65 0.12 264 / 0.08)",
            }}
          >
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
            Everything you need,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.72 0.20 300))",
              }}
            >
              personalized for you
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            From morning outfit choices to long-term career planning, MyAI has
            your back with intelligence built just for you.
          </p>
        </motion.div>

        {/* Feature grid: 3-2-2 on desktop */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {features.slice(0, 3).map((feat, i) => (
              <FeatureCard
                key={feat.title}
                feat={feat}
                index={i}
                glowColor={glowColors[i]}
                staggerClass={staggerClasses[i]}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5 lg:max-w-[66.67%] lg:mx-auto">
            {features.slice(3, 5).map((feat, i) => (
              <FeatureCard
                key={feat.title}
                feat={feat}
                index={i + 3}
                glowColor={glowColors[i + 3]}
                staggerClass={staggerClasses[i + 3]}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:max-w-[66.67%] lg:mx-auto">
            {features.slice(5, 7).map((feat, i) => (
              <FeatureCard
                key={feat.title}
                feat={feat}
                index={i + 5}
                glowColor={glowColors[i + 5]}
                staggerClass={staggerClasses[i + 5]}
              />
            ))}
          </div>
        </div>

        {/* CTA after feature grid */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p
            className="text-sm font-medium mb-4"
            style={{ color: "oklch(0.65 0 0)" }}
          >
            Try MyAI today
          </p>
          <button
            type="button"
            onClick={openModal}
            className="btn-primary"
            data-ocid="features-cta-waitlist"
          >
            Join the Waitlist →
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({
  feat,
  index,
  glowColor,
  staggerClass,
}: {
  feat: {
    emoji: string;
    title: string;
    desc: string;
    badge: string;
    badgeType: "accent";
  };
  index: number;
  glowColor: string;
  staggerClass: string;
}) {
  return (
    <motion.div
      data-ocid={`feature-card-${feat.title.toLowerCase().replace(/\s+/g, "-")}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className={`feature-card group rounded-2xl p-6 flex flex-col ${staggerClass}`}
      style={{
        background: "oklch(0.13 0.006 264 / 0.7)",
        border: "1px solid oklch(0.28 0.04 264 / 0.4)",
        backdropFilter: "blur(12px)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          `${glowColor.replace(")", " / 0.4)")}`;
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          `0 0 24px ${glowColor.replace(")", " / 0.15)")}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "oklch(0.28 0.04 264 / 0.4)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-5xl mb-3 transition-all duration-300"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.12), oklch(0.7 0.18 300 / 0.12))",
          border: "1px solid oklch(0.65 0.12 264 / 0.2)",
        }}
      >
        {feat.emoji}
      </div>

      {/* Badge */}
      <span className="badge-status badge-accent self-start mb-3">
        {feat.badge}
      </span>

      <h3 className="font-display font-semibold text-base mb-2 text-foreground">
        {feat.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed flex-1">
        {feat.desc}
      </p>
      <span
        className="text-xs mt-4 font-medium"
        style={{ color: "oklch(0.68 0.14 264)" }}
        data-ocid={`feature-learn-more-${feat.title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        Learn More →
      </span>
    </motion.div>
  );
}
