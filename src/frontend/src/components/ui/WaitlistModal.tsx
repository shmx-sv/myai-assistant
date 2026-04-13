import { useEffect, useRef } from "react";
import WaitlistForm from "./WaitlistForm";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "oklch(0 0 0 / 0.6)",
        backdropFilter: "blur(4px)",
        animation: "fade-in 0.2s ease-out forwards",
      }}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target === overlayRef.current) onClose();
      }}
      data-ocid="waitlist-modal-overlay"
    >
      <div
        className="relative w-full max-w-md rounded-2xl p-8"
        style={{
          background: "oklch(0.13 0.008 264)",
          border: "1px solid oklch(0.65 0.12 264 / 0.2)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 48px oklch(0.65 0.12 264 / 0.2)",
          animation:
            "modal-scale-in 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        }}
        data-ocid="waitlist-modal-card"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-smooth"
          style={{ background: "oklch(0.22 0 0 / 0.5)" }}
          data-ocid="waitlist-modal-close"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <title>Close</title>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Decorative glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 rounded-full blur-sm"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.65 0.12 264), oklch(0.7 0.18 300))",
          }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="mb-6">
          <h2
            className="font-display text-2xl font-bold mb-2 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, oklch(0.75 0.14 264), oklch(0.72 0.20 300))",
            }}
          >
            Join the Waitlist
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Be the first to experience AI that truly knows you.
          </p>
        </div>

        <WaitlistForm />

        <p className="text-xs text-muted-foreground mt-4 text-center">
          No spam. Unsubscribe anytime. Your privacy is our priority.
        </p>
      </div>

      <style>{`
        @keyframes modal-scale-in {
          from { opacity: 0; transform: scale(0.95) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
