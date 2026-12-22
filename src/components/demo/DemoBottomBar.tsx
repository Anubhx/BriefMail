"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  CheckCircle2,
  X,
  Sparkles,
} from "lucide-react";
import { TOUR_STEPS } from "./demoData";

interface DemoBottomBarProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function DemoBottomBar({
  currentStep,
  onSelectStep,
  onPrev,
  onNext,
}: DemoBottomBarProps) {
  const [showDrawer, setShowDrawer] = useState(false);
  const activeStepMeta = TOUR_STEPS.find((s) => s.id === currentStep) || TOUR_STEPS[0];
  const isFirst = currentStep === 1;
  const isLast = currentStep === TOUR_STEPS.length;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--canvas)] border-t border-[var(--border)] py-3 px-4 shadow-lg safe-bottom">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Previous Button */}
          <button
            onClick={onPrev}
            disabled={isFirst}
            className="flex items-center gap-1 min-h-[44px] sm:min-h-[46px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--border)] text-xs sm:text-sm font-medium text-[var(--text)] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs active:scale-[0.98] cursor-pointer"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-4 h-4 text-[var(--text-2)]" />
            <span className="hidden xs:inline">Prev</span>
          </button>

          {/* Step Pill & Step Switcher Button */}
          <button
            onClick={() => setShowDrawer(true)}
            className="flex-1 max-w-sm flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[46px] px-3 py-2 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-3)] border border-[var(--border)] text-center transition-all cursor-pointer shadow-xs active:scale-[0.99]"
            title="Open step index"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[var(--brand)] text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0">
                {currentStep}
              </span>
              <div className="text-left overflow-hidden">
                <div className="text-xs font-semibold text-[var(--text)] truncate leading-tight">
                  {activeStepMeta.title}
                </div>
                <div className="text-[11px] text-[var(--text-3)] font-mono leading-tight">
                  Step {currentStep} of {TOUR_STEPS.length} &bull; Tap to change
                </div>
              </div>
            </div>
            <Menu className="w-3.5 h-3.5 text-[var(--text-3)] shrink-0 ml-1" />
          </button>

          {/* Next / Finish Button */}
          <button
            onClick={onNext}
            className="flex items-center gap-1 min-h-[44px] sm:min-h-[46px] px-4 sm:px-5 py-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-xs sm:text-sm font-semibold text-white transition-all shadow-sm active:scale-[0.98] cursor-pointer"
            aria-label={isLast ? "Restart tour" : "Next step"}
          >
            <span>{isLast ? "Restart Tour" : "Next"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Step Switcher Drawer */}
      <AnimatePresence>
        {showDrawer && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDrawer(false)}
              className="fixed inset-0 bg-black/40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="relative w-full max-w-md bg-[var(--surface)] rounded-t-lg sm:rounded-lg border border-[var(--border)] shadow-2xl p-5 z-10 font-ui"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-sm font-bold text-[var(--text)]">
                    Recruiter Tour Roadmap
                  </h3>
                  <p className="text-[11px] text-[var(--text-3)]">
                    Jump directly to any product capability
                  </p>
                </div>
                <button
                  onClick={() => setShowDrawer(false)}
                  className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {TOUR_STEPS.map((step) => {
                  const isActive = currentStep === step.id;
                  const isPast = currentStep > step.id;

                  return (
                    <button
                      key={step.id}
                      onClick={() => {
                        onSelectStep(step.id);
                        setShowDrawer(false);
                      }}
                      className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        isActive
                          ? "bg-[var(--surface-2)] border-[var(--brand)] shadow-xs"
                          : "bg-[var(--surface)] hover:bg-[var(--surface-2)] border-[var(--border)]"
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                          isActive
                            ? "bg-[var(--brand)] text-white font-bold"
                            : isPast
                            ? "bg-[var(--emerald)] text-white"
                            : "bg-[var(--surface-3)] text-[var(--text-3)]"
                        }`}
                      >
                        {isPast ? "✓" : step.id}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-[var(--text)]">
                            {step.title}
                          </span>
                          {isActive && (
                            <span className="text-[11px] font-mono text-[var(--brand)] font-semibold">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[var(--text-3)] line-clamp-1 mt-0.5">
                          {step.tagline}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
