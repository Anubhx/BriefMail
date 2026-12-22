"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DemoHeader } from "./DemoHeader";
import { DemoBottomBar } from "./DemoBottomBar";
import { Step1Ingestion } from "./Step1Ingestion";
import { Step2Surfaces } from "./Step2Surfaces";
import { Step3AIBriefing } from "./Step3AIBriefing";
import { Step4SandboxInbox } from "./Step4SandboxInbox";
import { Step5Engineering } from "./Step5Engineering";
import { TOUR_STEPS } from "./demoData";

export function RecruiterTour() {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const handleNext = () => {
    setCurrentStep((prev) => (prev < TOUR_STEPS.length ? prev + 1 : 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    setCurrentStep((prev) => (prev > 1 ? prev - 1 : 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectStep = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetTour = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStep]);

  return (
    <div className="min-h-[100dvh] bg-[var(--canvas)] text-[var(--text)] flex flex-col selection:bg-[var(--brand)] selection:text-white">
      {/* Top Header */}
      <DemoHeader
        currentStep={currentStep}
        onSelectStep={handleSelectStep}
        onResetTour={handleResetTour}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 pb-28 md:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
          >
            {currentStep === 1 && <Step1Ingestion />}
            {currentStep === 2 && <Step2Surfaces />}
            {currentStep === 3 && <Step3AIBriefing />}
            {currentStep === 4 && <Step4SandboxInbox />}
            {currentStep === 5 && <Step5Engineering />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile-First Sticky Bottom Control Bar */}
      <DemoBottomBar
        currentStep={currentStep}
        onSelectStep={handleSelectStep}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
