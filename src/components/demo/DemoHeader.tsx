"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowLeft,
  RotateCcw,
  UserCheck,
  Mail,
  ExternalLink,
  X,
  FileText,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { CANDIDATE_PROFILE, TOUR_STEPS } from "./demoData";

interface DemoHeaderProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  onResetTour: () => void;
}

export function DemoHeader({
  currentStep,
  onSelectStep,
  onResetTour,
}: DemoHeaderProps) {
  const [showProfileModal, setShowProfileModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Left: Brand & Back to Main */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="group flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-3)] hover:text-[var(--text)] transition-colors"
              title="Return to Main Landing Page"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--brand)] transition-colors shadow-xs">
                <ArrowLeft className="w-3.5 h-3.5 text-[var(--text-2)] group-hover:text-[var(--brand)] transition-colors" />
              </div>
              <span className="hidden md:inline">Back to Site</span>
            </Link>

            <div className="h-4 w-[1px] bg-[var(--border)] hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--brand)] animate-pulse" />
              <span className="font-serif font-bold text-sm sm:text-base text-[var(--text)] tracking-tight">
                BriefMail
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--brand)]/10 text-[var(--brand)] border border-[var(--brand)]/20">
                <Sparkles className="w-2.5 h-2.5" />
                Recruiter Showcase
              </span>
            </div>
          </div>

          {/* Center: Desktop Step Pills */}
          <div className="hidden lg:flex items-center gap-1 bg-[var(--surface)] p-1 rounded-full border border-[var(--border)] shadow-xs">
            {TOUR_STEPS.map((step) => {
              const isActive = currentStep === step.id;
              const isPast = currentStep > step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => onSelectStep(step.id)}
                  className={`relative px-3 py-1 text-xs font-medium rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "text-[var(--text)] bg-[var(--surface-3)] font-semibold shadow-xs"
                      : isPast
                      ? "text-[var(--text-2)] hover:text-[var(--text)]"
                      : "text-[var(--text-3)] hover:text-[var(--text-2)]"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full text-[11px] font-mono flex items-center justify-center ${
                      isActive
                        ? "bg-[var(--brand)] text-white"
                        : isPast
                        ? "bg-[var(--emerald)] text-white"
                        : "bg-[var(--surface-2)] text-[var(--text-3)]"
                    }`}
                  >
                    {isPast ? "✓" : step.id}
                  </span>
                  <span>{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onResetTour}
              className="p-2 text-xs font-medium text-[var(--text-3)] hover:text-[var(--text)] rounded-lg hover:bg-[var(--surface)] transition-colors"
              title="Restart Tour from Step 1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowProfileModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--border)] text-xs font-medium text-[var(--text)] shadow-xs hover:border-[var(--brand)] transition-all cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-[var(--brand)]" />
              <span className="hidden sm:inline">Candidate</span> Dossier
            </button>
          </div>
        </div>
      </header>

      {/* Candidate Dossier Modal */}
      <AnimatePresence>
        {showProfileModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfileModal(false)}
              className="fixed inset-0 bg-black/40"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative w-full max-w-lg bg-[var(--surface)] rounded-lg border border-[var(--border)] shadow-2xl p-6 overflow-hidden z-10 font-ui"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowProfileModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--brand)] text-white font-serif font-bold text-xl flex items-center justify-center shadow-md">
                  A
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text)] leading-tight">
                    {CANDIDATE_PROFILE.name}
                  </h3>
                  <p className="text-xs font-medium text-[var(--brand)]">
                    {CANDIDATE_PROFILE.role}
                  </p>
                  <p className="text-xs text-[var(--text-3)] mt-0.5">
                    {CANDIDATE_PROFILE.location}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[var(--text-2)] leading-relaxed mb-4 p-3 bg-[var(--surface-2)] rounded-xl border border-[var(--border)]">
                {CANDIDATE_PROFILE.summary}
              </p>

              {/* Skills Tags */}
              <div className="mb-5">
                <div className="text-[11px] font-mono text-[var(--text-3)] mb-2">
                  Key Technical Competencies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CANDIDATE_PROFILE.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[var(--surface-3)] text-[var(--text-2)] border border-[var(--border)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
                <a
                  href={CANDIDATE_PROFILE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-3)] text-xs font-medium text-[var(--text)] border border-[var(--border)] transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub Repo
                </a>
                <a
                  href={`mailto:${CANDIDATE_PROFILE.email}?subject=Regarding%20BriefMail%20-%20Interview%20Opportunity`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-xs font-medium text-white shadow-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Contact Anubhav
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
