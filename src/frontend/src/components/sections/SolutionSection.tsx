import ChatDemo from "@/components/ui/ChatDemo";
import { motion } from "motion/react";

const pillars = [
  {
    emoji: "🎯",
    title: "Deeply Personal",
    desc: "Learns your unique preferences, lifestyle, and habits to give guidance that actually fits your life — not a generic template.",
  },
  {
    emoji: "🧬",
    title: "Learns From You",
    desc: "Every interaction trains your personal model. The more you use MyAI, the sharper and more intuitive it becomes over time.",
  },
  {
    emoji: "🔒",
    title: "Privacy First",
    desc: "All data is yours, always. No private messages, no sensitive access. You choose what to share and can revoke it instantly.",
  },
];

export default function SolutionSection() {
  return (
    <section
      id="solution"
      className="py-28 relative overflow-hidden bg-background"
      data-ocid="section-solution"
    >
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.05)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: "oklch(0.7 0.18 300 / 0.04)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section label */}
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
            The Solution
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 leading-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.75 0.14 264), oklch(0.72 0.20 300))",
              }}
            >
              MyAI changes everything.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto mt-4 leading-relaxed">
            Not another chatbot. A personal intelligence that builds a private
            model of who you are and gives guidance like your most trusted
            friend.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              data-ocid={`solution-pillar-${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "oklch(0.13 0.006 264 / 0.6)",
                border: "1px solid oklch(0.65 0.12 264 / 0.15)",
                backdropFilter: "blur(12px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.65 0.12 264 / 0.4)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 20px oklch(0.65 0.12 264 / 0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.65 0.12 264 / 0.15)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.15), oklch(0.7 0.18 300 / 0.15))",
                  border: "1px solid oklch(0.65 0.12 264 / 0.25)",
                }}
              >
                {pillar.emoji}
              </div>
              <h3 className="font-display font-semibold text-base mb-2 text-foreground">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Chat Demo */}
        <motion.div
          className="max-w-lg mx-auto"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <div className="text-center mb-6">
            <h3
              className="font-display text-xl font-semibold bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.72 0.18 264), oklch(0.70 0.20 300))",
              }}
            >
              See MyAI in Action
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Click a suggestion below to chat with MyAI
            </p>
          </div>
          <ChatDemo />
        </motion.div>
      </div>
    </section>
  );
}
