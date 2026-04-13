import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";
import { createActor } from "../../backend";

// Types matching the backend interface (populated after pnpm bindgen)
type SubmitResult = { ok: string } | { err: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type BackendActor = {
  submitEmail: (email: string) => Promise<SubmitResult>;
} & any;

interface WaitlistFormProps {
  defaultEmail?: string;
}

export default function WaitlistForm({ defaultEmail = "" }: WaitlistFormProps) {
  const { actor } = useActor<BackendActor>(createActor);
  const [email, setEmail] = useState(defaultEmail);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setServerError("");

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!actor) {
      setServerError("Connection not ready. Please try again.");
      return;
    }

    setLoading(true);
    try {
      const result: SubmitResult = await actor.submitEmail(email);
      if ("ok" in result) {
        setSuccess(true);
      } else {
        setServerError(result.err);
      }
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium"
        style={{
          background: "oklch(0.35 0.1 142 / 0.2)",
          border: "1px solid oklch(0.55 0.15 142 / 0.4)",
          color: "oklch(0.75 0.18 142)",
        }}
        data-ocid="waitlist-success"
      >
        <span>✓</span>
        <span>You're on the list! We'll be in touch soon.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3"
      data-ocid="waitlist-form"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          disabled={loading}
          className="input-glow flex-1 px-4 py-3 rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:outline-none disabled:opacity-60"
          data-ocid="waitlist-email-input"
        />
        <button
          type="submit"
          disabled={loading}
          className="btn-primary relative flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
          data-ocid="waitlist-submit-btn"
        >
          {loading ? (
            <>
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="32"
                  strokeDashoffset="8"
                  opacity="0.4"
                />
                <path
                  d="M12 2a10 10 0 0 1 10 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span>Joining...</span>
            </>
          ) : (
            "Join Waitlist"
          )}
        </button>
      </div>

      {error && (
        <p
          className="text-xs px-1"
          style={{ color: "oklch(0.65 0.19 22)" }}
          data-ocid="waitlist-validation-error"
        >
          {error}
        </p>
      )}
      {serverError && (
        <p
          className="text-xs px-1"
          style={{ color: "oklch(0.65 0.19 22)" }}
          data-ocid="waitlist-server-error"
        >
          {serverError}
        </p>
      )}
    </form>
  );
}
