"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Zap,
  TrendingUp,
} from "lucide-react";
import { SIMULATED_BRIEF } from "./demoData";

export function Step3AIBriefing() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(true); // default visible, can re-run

  const handleRunBrief = () => {
    setIsGenerating(true);
    setHasGenerated(false);
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn font-ui">
      {/* Step Header */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-semibold text-emerald-700">
          <Sparkles className="w-3 h-3" /> Step 3: Executive Daily Brief
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[var(--text)] tracking-tight">
          One-Click AI Synthesis: The 60-Second Morning TL;DR
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
          BriefMail does not just sort emails into folders. It reads, extracts deadlines, action owners, and monetary values, generating an executive summary every morning.
        </p>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[var(--brand-subtle)] text-[var(--brand)] flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[var(--text)]">
              Daily Digest Generator (Gemini 3.5 Flash Lite)
            </h3>
            <p className="text-[11px] text-[var(--text-3)]">
              Structured JSON synthesis &bull; Zero hallucinations
            </p>
          </div>
        </div>

        <button
          onClick={handleRunBrief}
          disabled={isGenerating}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Synthesizing 48 Inbound Signals...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Re-run Simulated Briefing</span>
            </>
          )}
        </button>
      </div>

      {/* Loading state during simulation */}
      {isGenerating && (
        <div className="p-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-center space-y-3 animate-pulse">
          <div className="w-10 h-10 rounded-full bg-[var(--brand-subtle)] text-[var(--brand)] mx-auto flex items-center justify-center">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <h4 className="text-sm font-bold text-[var(--text)]">
            Scanning 48 Unread Messages...
          </h4>
          <p className="text-xs text-[var(--text-3)] max-w-sm mx-auto">
            Extracting job offer deadlines, calendar conflict resolution, and impending invoices.
          </p>
        </div>
      )}

      {/* Generated Executive Brief Card */}
      {hasGenerated && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs overflow-hidden"
        >
          {/* Top Banner with Stats */}
          <div className="p-5 sm:p-6 bg-[var(--surface-2)] border-b border-[var(--border)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-[var(--text-3)] font-bold">
                  Executive Briefing &bull; {SIMULATED_BRIEF.date}
                </span>
                <h3 className="text-lg font-bold text-[var(--text)] mt-0.5">
                  Inbox Triage Completed
                </h3>
              </div>

              {/* Time Saved Pill */}
              <div className="flex items-center gap-2 bg-[var(--surface)] px-3.5 py-2 rounded-xl border border-[var(--border)] shadow-xs">
                <Clock className="w-4 h-4 text-[var(--emerald)]" />
                <div className="text-right">
                  <span className="text-[11px] text-[var(--text-3)] block font-medium">Time Saved Today</span>
                  <span className="text-sm font-bold font-mono text-[var(--emerald)]">
                    ~{SIMULATED_BRIEF.estimatedMinutesSaved} mins
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[var(--border)]">
              <div>
                <span className="text-[11px] text-[var(--text-3)] block">Inbound Scanned</span>
                <span className="text-sm sm:text-base font-bold font-mono text-[var(--text)]">
                  {SIMULATED_BRIEF.emailsScanned}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[var(--text-3)] block">Noise Filtered</span>
                <span className="text-sm sm:text-base font-bold font-mono text-emerald-700">
                  {SIMULATED_BRIEF.noiseFiltered} (81%)
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[var(--text-3)] block">Critical Actions</span>
                <span className="text-sm sm:text-base font-bold font-mono text-[var(--brand)]">
                  {SIMULATED_BRIEF.urgentActions.length} Pending
                </span>
              </div>
            </div>
          </div>

          {/* Action Items Checklist */}
          <div className="p-5 sm:p-6 space-y-4">
            <h4 className="text-xs font-mono text-[var(--text-3)] font-semibold flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-[var(--brand)]" />
              Urgent Items Requiring Attention
            </h4>

            <div className="space-y-2.5">
              {SIMULATED_BRIEF.urgentActions.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[var(--surface-3)] font-mono text-[11px] font-bold text-[var(--text-2)] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[var(--text)]">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[var(--text-3)] flex items-center gap-2 mt-0.5">
                        <span>Deadline: <strong className="text-[var(--text-2)]">{item.deadline}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${item.badgeClass}`}>
                      {item.category}
                    </span>
                    <button className="px-2.5 py-1 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-3)] border border-[var(--border)] text-[11px] font-medium text-[var(--text)] transition-colors shadow-xs">
                      Resolve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
