import { useWaitlist } from "@/App";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Features", id: "features" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Privacy", id: "privacy" },
  { label: "Vision", id: "vision" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useWaitlist();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <header
      data-ocid="nav-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/80 backdrop-blur-md border-b border-border/40 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2.5 group cursor-pointer"
          data-ocid="nav-logo"
          aria-label="Go to top"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-sm group-hover:glow-md transition-smooth">
            <span className="text-white font-bold text-sm font-display">M</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-smooth">
            MyAI
          </span>
        </button>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav-link-${link.id}`}
              onClick={() => scrollTo(link.id)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA — opens waitlist modal */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            data-ocid="nav-cta-try"
            onClick={openModal}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth glow-sm hover:glow-md"
          >
            Try MyAI
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          data-ocid="nav-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card/95 backdrop-blur-md border-b border-border/40 px-6 py-4 space-y-1"
          data-ocid="nav-mobile-menu"
        >
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={`nav-mobile-link-${link.id}`}
              onClick={() => {
                scrollTo(link.id);
                setMobileOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-border/30">
            <button
              type="button"
              data-ocid="nav-mobile-cta"
              onClick={() => {
                openModal();
                setMobileOpen(false);
              }}
              className="w-full px-4 py-3 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth glow-sm"
            >
              Try MyAI
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
