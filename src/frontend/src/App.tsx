import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import FeaturesSection from "@/components/sections/FeaturesSection";
import FreeformDemoSection from "@/components/sections/FreeformDemoSection";
import HeroSection from "@/components/sections/HeroSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import OnboardingSection from "@/components/sections/OnboardingSection";
import PrivacySection from "@/components/sections/PrivacySection";
import ProblemSection from "@/components/sections/ProblemSection";
import SolutionSection from "@/components/sections/SolutionSection";
import VisionSection from "@/components/sections/VisionSection";
import WaitlistModal from "@/components/ui/WaitlistModal";
import { useWaitlistModal } from "@/hooks/useWaitlistModal";
import { createContext, useContext, useEffect } from "react";

// ─── Waitlist context ─────────────────────────────────────────────────────────

interface WaitlistContextType {
  openModal: () => void;
}

export const WaitlistContext = createContext<WaitlistContextType>({
  openModal: () => {},
});

export function useWaitlist() {
  return useContext(WaitlistContext);
}

// ─── Sections list ────────────────────────────────────────────────────────────

const sections = [
  { id: "hero", label: "Hero" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How It Works" },
  { id: "ask-myai", label: "Ask MyAI" },
  { id: "onboarding", label: "Discover Profile" },
  { id: "privacy", label: "Privacy" },
  { id: "vision", label: "Vision" },
];

export default function App() {
  const { isOpen, openModal, closeModal } = useWaitlistModal();

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <WaitlistContext.Provider value={{ openModal }}>
      <div className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <FeaturesSection />
          <HowItWorksSection />
          <FreeformDemoSection />
          <OnboardingSection />
          <PrivacySection />
          <VisionSection />
        </main>
        <Footer sections={sections} />
        <WaitlistModal isOpen={isOpen} onClose={closeModal} />
      </div>
    </WaitlistContext.Provider>
  );
}
