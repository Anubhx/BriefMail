"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { DEMO_EMAILS } from "./demoData";

export function Step1Ingestion() {
  const [activeTab, setActiveTab] = useState<"briefmail" | "traditional">("briefmail");
  const [simulating, setSimulating] = useState(false);
  const [packets, setPackets] = useState(DEMO_EMAILS.slice(0, 4));

  const runSimulation = () => {
    setSimulating(true);
    setPackets([]);
    DEMO_EMAILS.forEach((email, idx) => {
      setTimeout(() => {
        setPackets((prev) => [...prev, email]);
        if (idx === DEMO_EMAILS.length - 1) {
          setSimulating(false);
        }
      }, (idx + 1) * 350);
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn font-ui">
      {/* Step Header */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--brand-subtle)] border border-[var(--brand-muted)] text-[11px] font-mono font-semibold text-[var(--brand)]">
          <Zap className="w-3 h-3" /> Step 1: Ingestion & Triage
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[var(--text)] tracking-tight">
          How BriefMail Solves the 4,000+ Unread Email Problem
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
          Traditional email apps drown high-priority recruiter offers, invoices, and OTPs in a sea of marketing newsletters. BriefMail uses a <strong>dual-tier architecture</strong> to classify emails in single-digit milliseconds.
        </p>
      </div>

      {/* Interactive Mode Toggle */}
      <div className="flex p-1 bg-[var(--surface-3)] rounded-xl border border-[var(--border)] max-w-md mx-auto sm:mx-0">
        <button
          onClick={() => setActiveTab("briefmail")}
          className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "briefmail"
              ? "bg-[var(--surface)] text-[var(--text)] shadow-xs"
              : "text-[var(--text-3)] hover:text-[var(--text)]"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--brand)]" />
          <span>BriefMail Dual-Tier Pipeline</span>
        </button>
        <button
          onClick={() => setActiveTab("traditional")}
          className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "traditional"
              ? "bg-[var(--surface)] text-[var(--text)] shadow-xs"
              : "text-[var(--text-3)] hover:text-[var(--text)]"
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          <span>Standard Raw Inbox</span>
        </button>
      </div>

      {/* Comparison Display */}
      {activeTab === "briefmail" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Pipeline Explanation */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 sm:p-5 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-3">
              <h3 className="text-xs font-mono text-[var(--text-3)] font-semibold">
                Dual-Tier Engine Architecture
              </h3>

              {/* Tier 1 */}
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--text)]">
                    Tier 1: Deterministic Regex Rules
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                    ~12ms latency
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-3)] leading-snug">
                  80% of routine traffic (OTP codes, bank alerts, calendar invites) is categorized instantly with zero LLM API cost.
                </p>
              </div>

              {/* Tier 2 */}
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--text)]">
                    Tier 2: Gemini 3.5 Flash Lite
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                    JSON extraction
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-3)] leading-snug">
                  Ambiguous conversational threads, job offer compensations, and interview schedules are parsed into structured JSON schemas.
                </p>
              </div>

              {/* Benchmark Stat */}
              <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs">
                <span className="text-[var(--text-3)]">Noise Reduction Rate</span>
                <span className="font-mono font-bold text-[var(--emerald)]">81.2% Filtered</span>
              </div>
            </div>

            {/* Trigger Simulation Button */}
            <button
              onClick={runSimulation}
              disabled={simulating}
              className="w-full py-2.5 px-4 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--brand)] text-xs font-semibold text-[var(--text)] shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[var(--brand)] ${simulating ? "animate-spin" : ""}`} />
              <span>{simulating ? "Classifying Live Stream..." : "Re-run Live Ingestion Simulation"}</span>
            </button>
          </div>

          {/* Right: Live Packet Classification Stream */}
          <div className="lg:col-span-7">
            <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs overflow-hidden">
              <div className="px-4 py-3 bg-[var(--surface-2)] border-b border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--emerald)] animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-[var(--text)]">
                    Real-time Classification Stream
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-3)]">
                  {packets.length} signals parsed
                </span>
              </div>

              <div className="divide-y divide-[var(--border)] p-2 space-y-1 min-h-[300px]">
                <AnimatePresence>
                  {packets.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-3 rounded-xl hover:bg-[var(--surface-2)] transition-colors flex items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] font-mono text-[11px] font-bold text-[var(--text-2)] flex items-center justify-center shrink-0 border border-[var(--border)]">
                          {item.avatar}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--text)] truncate">
                              {item.sender}
                            </span>
                            <span className="text-[11px] font-mono px-1.5 py-0.2 rounded bg-[var(--surface-3)] text-[var(--text-3)] border border-[var(--border)]">
                              {item.metadata?.latencyMs}ms
                            </span>
                          </div>
                          <p className="text-[11px] text-[var(--text-3)] truncate mt-0.5">
                            {item.subject}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
                        <span
                          className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                            item.category === "career"
                              ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                              : item.category === "finance"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : item.category === "meetings"
                              ? "bg-purple-50 text-purple-700 border-purple-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Traditional Raw Inbox Preview */
        <div className="p-6 rounded-lg bg-[var(--surface)] border border-amber-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--text)]">
                The Raw Gmail Dilemma: 4,821 Unread Emails
              </h3>
              <p className="text-xs text-[var(--text-3)]">
                Marketing blast campaigns, LinkedIn cold pitches, and SaaS receipts bury actual human opportunities.
              </p>
            </div>
          </div>

          <div className="space-y-2 p-3 bg-amber-50/50 rounded-xl border border-amber-100 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <span className="text-amber-600 font-bold">&times;</span>
              <span>Job offers from Northwind and Contoso get pushed down by marketing spam.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-600 font-bold">&times;</span>
              <span>Overdue cloud server bills go unnoticed until hosting services degrade.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-600 font-bold">&times;</span>
              <span>2FA OTP verification codes require opening Gmail, searching, and manual typing.</span>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("briefmail")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
          >
            <span>See how BriefMail automates this →</span>
          </button>
        </div>
      )}
    </div>
  );
}
