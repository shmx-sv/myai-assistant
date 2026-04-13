type Section = { id: string; label: string };

interface FooterProps {
  sections: Section[];
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Footer({ sections }: FooterProps) {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer
      className="bg-card border-t border-border/40 py-16"
      data-ocid="footer"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-sm">
                <span className="text-white font-bold text-sm font-display">
                  M
                </span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-foreground">
                MyAI
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Personal Decision Intelligence. Your AI companion that learns,
              adapts, and helps you live better — every single day.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-4">
              Navigate
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      data-ocid={`footer-link-${s.id}`}
                      onClick={() => scrollTo(s.id)}
                      className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Values */}
          <div>
            <h4 className="font-display font-semibold text-sm text-foreground mb-4">
              Values
            </h4>
            <ul className="space-y-2">
              {[
                "Privacy First",
                "User Controlled",
                "Ethical AI",
                "Transparent Design",
              ].map((v) => (
                <li key={v} className="text-sm text-muted-foreground">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-smooth"
              data-ocid="footer-caffeine-link"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-muted-foreground">
              MyAI is continuously learning
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
