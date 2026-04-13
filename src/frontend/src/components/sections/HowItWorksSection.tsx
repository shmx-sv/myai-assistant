import { motion } from "motion/react";

const steps = [
  {
    number: "1",
    title: "Tell MyAI about you",
    desc: "Answer a few friendly onboarding questions about your lifestyle, interests, habits, and color preferences. It takes 2 minutes and shapes every recommendation forever.",
  },
  {
    number: "2",
    title: "MyAI learns your patterns",
    desc: "With your permission, it observes usage patterns, activity signals, and behavioral data to build a uniquely personal model — privately and securely on your device.",
  },
  {
    number: "3",
    title: "Decisions made just for you",
    desc: "Get hyper-personalized suggestions for every daily decision — delivered in friendly, conversational language that feels like advice from a trusted best friend.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-28 relative overflow-hidden bg-background"
      data-ocid="section-how-it-works"
    >
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.65 0.12 264 / 0.2), transparent)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.04)" }}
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
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
            How MyAI gets{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.72 0.20 300))",
              }}
            >
              smarter every day
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto leading-relaxed">
            A continuous feedback loop that learns, adapts, and improves —
            entirely shaped around who you are.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              data-ocid={`step-${step.number}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              className="flex gap-6 mb-0 group"
            >
              {/* Left: number badge + connector */}
              <div className="flex flex-col items-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-lg flex-shrink-0 transition-all duration-300 group-hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.12 264 / 0.15), oklch(0.7 0.18 300 / 0.15))",
                    border: "1px solid oklch(0.65 0.12 264 / 0.35)",
                    color: "oklch(0.78 0.14 264)",
                    boxShadow: "0 0 12px oklch(0.65 0.12 264 / 0.12)",
                  }}
                >
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="w-px flex-1 mt-3 mb-0"
                    style={{
                      minHeight: "56px",
                      background:
                        "linear-gradient(to bottom, oklch(0.65 0.12 264 / 0.4), transparent)",
                    }}
                  >
                    {/* Animated dots */}
                    <div className="flex flex-col items-center gap-1.5 mt-2">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="w-1 h-1 rounded-full"
                          style={{
                            background: "oklch(0.65 0.12 264 / 0.4)",
                            animation: `pulse ${1.2 + dot * 0.3}s ease-in-out infinite ${dot * 0.2}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right: content */}
              <div
                className={`pb-12 min-w-0 ${i === steps.length - 1 ? "pb-0" : ""}`}
              >
                <div
                  className="rounded-2xl p-6 transition-all duration-300 group-hover:-translate-y-0.5"
                  style={{
                    background: "oklch(0.13 0.006 264 / 0.5)",
                    border: "1px solid oklch(0.28 0.04 264 / 0.35)",
                    backdropFilter: "blur(12px)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(0.65 0.12 264 / 0.35)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 0 20px oklch(0.65 0.12 264 / 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(0.28 0.04 264 / 0.35)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "none";
                  }}
                >
                  <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
