import { motion } from "motion/react";

const problems = [
  {
    iconPath:
      "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z",
    iconLabel: "Warning triangle",
    title: "Decision Paralysis",
    body: "Every day brings hundreds of micro-decisions. Without intelligent guidance, even simple choices become exhausting mental battles that drain your energy.",
  },
  {
    iconPath:
      "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15",
    iconLabel: "Expand arrows",
    title: "Generic Advice Everywhere",
    body: "The internet drowns you in one-size-fits-all content. Millions of articles, none of which know your budget, your taste, or your actual lifestyle.",
  },
  {
    iconPath:
      "M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z",
    iconLabel: "Sad face",
    title: "No One Understands Your Life",
    body: "Friends give biased opinions. Algorithms chase engagement. Neither knows your unique values, constraints, or goals well enough to truly guide you.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-28 relative overflow-hidden"
      data-ocid="section-problem"
      style={{ background: "oklch(0.10 0.008 264)" }}
    >
      {/* Dark atmospheric gradient */}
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
          className="absolute -top-40 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.12 264 / 0.06)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "oklch(0.55 0.18 300 / 0.05)" }}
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
            The Problem
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
            Drowning in{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
              }}
            >
              Too Many Choices
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            We live in an era of overwhelming options with zero personalization.
            Every day, you face hundreds of decisions with no intelligent
            guidance tailored to you.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {problems.map((item, i) => (
            <motion.div
              key={item.title}
              data-ocid={`problem-card-${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="group relative rounded-2xl p-7 cursor-default transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "oklch(0.13 0.006 264 / 0.8)",
                border: "1px solid oklch(0.28 0.04 264 / 0.5)",
                backdropFilter: "blur(12px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.65 0.18 22 / 0.4)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 24px oklch(0.65 0.18 22 / 0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.28 0.04 264 / 0.5)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                style={{
                  background: "oklch(0.65 0.18 22 / 0.1)",
                  border: "1px solid oklch(0.65 0.18 22 / 0.25)",
                  color: "oklch(0.78 0.14 22)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  aria-label={item.iconLabel}
                  role="img"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={item.iconPath}
                  />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-lg mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
