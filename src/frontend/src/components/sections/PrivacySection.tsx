import { motion } from "motion/react";

const trustPillars = [
  {
    emoji: "🚫",
    title: "Zero Private Access",
    desc: "MyAI never touches private messages, calls, emails, or financial accounts. Those areas are always off-limits — permanently.",
    accent: "oklch(0.72 0.18 142)",
  },
  {
    emoji: "🎛️",
    title: "You Control Everything",
    desc: "Choose exactly what MyAI can see. Turn any permission on or off instantly. Your profile, your rules — updated in real time.",
    accent: "oklch(0.72 0.18 142)",
  },
  {
    emoji: "🌿",
    title: "Transparent & Ethical AI",
    desc: "Every data point we use is shown to you. Export, delete, or restrict any part of your profile at any time. Honest by design.",
    accent: "oklch(0.72 0.18 142)",
  },
];

export default function PrivacySection() {
  return (
    <section
      id="privacy"
      className="py-28 relative overflow-hidden"
      data-ocid="section-privacy"
      style={{ background: "oklch(0.10 0.008 264)" }}
    >
      {/* Background effects */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.18 142 / 0.3), transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl"
          style={{ background: "oklch(0.72 0.18 142 / 0.04)" }}
        />
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.04)" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Center shield + headline */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Big shield icon */}
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-8"
              style={{
                background: "oklch(0.72 0.18 142 / 0.1)",
                border: "1px solid oklch(0.72 0.18 142 / 0.3)",
                boxShadow: "0 0 32px oklch(0.72 0.18 142 / 0.2)",
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-10 h-10"
                strokeWidth={1.5}
                stroke="currentColor"
                aria-label="Privacy shield"
                role="img"
                style={{ color: "oklch(0.72 0.18 142)" }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
            </motion.div>

            <span
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border"
              style={{
                color: "oklch(0.75 0.18 142)",
                borderColor: "oklch(0.72 0.18 142 / 0.25)",
                background: "oklch(0.72 0.18 142 / 0.08)",
              }}
            >
              Privacy First
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
              Your data.{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.65 0.12 264))",
                }}
              >
                Your rules.
              </span>{" "}
              Always.
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
              Privacy isn't a feature we added. It's the foundation MyAI is
              built on. You're always in control — no exceptions.
            </p>
          </motion.div>

          {/* Trust pillars */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {trustPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                data-ocid={`privacy-pillar-${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "oklch(0.13 0.008 142 / 0.5)",
                  border: "1px solid oklch(0.72 0.18 142 / 0.2)",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "oklch(0.72 0.18 142 / 0.45)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 0 20px oklch(0.72 0.18 142 / 0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "oklch(0.72 0.18 142 / 0.2)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                  style={{
                    background: "oklch(0.72 0.18 142 / 0.1)",
                    border: "1px solid oklch(0.72 0.18 142 / 0.25)",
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

          {/* Trust statement banner */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl p-8 text-center"
            style={{
              background: "oklch(0.13 0.008 142 / 0.4)",
              border: "1px solid oklch(0.72 0.18 142 / 0.25)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 0 24px oklch(0.72 0.18 142 / 0.08)",
            }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              <span className="text-foreground font-semibold">
                Transparent by design.
              </span>{" "}
              Every data point we use is shown to you. You can export, delete,
              or restrict any part of your profile at any time. We believe
              ethical AI starts with an honest relationship with users.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
