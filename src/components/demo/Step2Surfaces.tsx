"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  CreditCard,
  Calendar,
  Shield,
  Copy,
  Check,
  ExternalLink,
  DollarSign,
  Clock,
  Video,
  Trophy,
  ArrowRight,
} from "lucide-react";

export function Step2Surfaces() {
  const [activeSurface, setActiveSurface] = useState<"career" | "finance" | "meetings" | "system">("career");
  const [copiedOtp, setCopiedOtp] = useState(false);

  const handleCopyOtp = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn font-ui">
      {/* Step Header */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-mono font-semibold text-indigo-700">
          <Briefcase className="w-3 h-3" /> Step 2: Four Specialized Surfaces
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[var(--text)] tracking-tight">
          Not Just Another Inbox: Workflows That Understand Context
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
          Instead of dumping all items in one generic list, BriefMail routes incoming intelligence to dedicated surfaces tailored to the specific business action required.
        </p>
      </div>

      {/* Surface Selector Tabs (Mobile Scrollable) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setActiveSurface("career")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 border transition-all cursor-pointer ${
            activeSurface === "career"
              ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
              : "bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] border-[var(--border)]"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Career Pipeline</span>
          <span className="text-[11px] font-mono px-1.5 py-0.2 rounded bg-white/20">Offer Ready</span>
        </button>

        <button
          onClick={() => setActiveSurface("finance")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 border transition-all cursor-pointer ${
            activeSurface === "finance"
              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
              : "bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] border-[var(--border)]"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Finance & Expenses</span>
        </button>

        <button
          onClick={() => setActiveSurface("meetings")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 border transition-all cursor-pointer ${
            activeSurface === "meetings"
              ? "bg-purple-600 text-white border-purple-600 shadow-sm"
              : "bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] border-[var(--border)]"
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Calendar & Agenda</span>
        </button>

        <button
          onClick={() => setActiveSurface("system")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shrink-0 border transition-all cursor-pointer ${
            activeSurface === "system"
              ? "bg-amber-600 text-white border-amber-600 shadow-sm"
              : "bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] border-[var(--border)]"
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>1-Click OTP & Alerts</span>
        </button>
      </div>

      {/* Surface Interactive Card Display */}
      <AnimatePresence mode="wait">
        {activeSurface === "career" && (
          <motion.div
            key="career"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-lg bg-[var(--surface)] border border-indigo-100 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <span className="text-[11px] font-mono text-indigo-600 font-bold">
                  Recruiter & Opportunity Tracker
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  Active Applications & Offer Management
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-3)]">
                Auto-extracted from recruiter email threads
              </span>
            </div>

            {/* Kanban-style Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Card 1: Offered */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                      ST
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[var(--text)]">Northwind</h4>
                      <p className="text-[11px] text-[var(--text-3)]">Staff Frontend Engineer</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <Trophy className="w-3 h-3 text-emerald-600" />
                    Offered
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-100/50 border border-emerald-200 text-xs">
                  <span className="font-mono font-bold text-emerald-900">₹52,00,000 / yr</span>
                  <span className="text-[11px] text-emerald-700 ml-1.5">+ Tier 1 Equity Grant</span>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 text-[var(--text-3)]">
                  <span>Offer Letter attached in email</span>
                  <span className="font-medium text-emerald-700">Expires in 5 days</span>
                </div>
              </div>

              {/* Card 2: Interviewing */}
              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-black text-white text-xs font-bold flex items-center justify-center">
                      VC
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[var(--text)]">Acme</h4>
                      <p className="text-[11px] text-[var(--text-3)]">Next.js Infrastructure Architect</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                    Interviewing
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-xs text-[var(--text-2)] flex items-center justify-between">
                  <span>Technical Round 3</span>
                  <span className="font-mono text-purple-700 font-semibold">Tomorrow, 3:00 PM</span>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 text-[var(--text-3)]">
                  <span>Interviewer: Elena Rao</span>
                  <span className="text-indigo-600 font-medium">Calendar Synced</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSurface === "finance" && (
          <motion.div
            key="finance"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-lg bg-[var(--surface)] border border-emerald-100 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <span className="text-[11px] font-mono text-emerald-600 font-bold">
                  Automated Expense Ledger
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  Bank Transactions, Invoices & Subscriptions
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-3)]">
                Parsed from bank alerts and SaaS invoices
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <span className="text-[11px] text-[var(--text-3)] block font-medium">Monthly Debits</span>
                <span className="text-base font-bold font-mono text-[var(--text)] mt-1 block">₹28,400</span>
                <span className="text-[11px] text-emerald-600">8 transactions</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <span className="text-[11px] text-[var(--text-3)] block font-medium">Active Subscriptions</span>
                <span className="text-base font-bold font-mono text-[var(--text)] mt-1 block">5 Services</span>
                <span className="text-[11px] text-amber-600">AWS, Cloudflare, etc.</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <span className="text-[11px] text-[var(--text-3)] block font-medium">Next Invoice Due</span>
                <span className="text-base font-bold font-mono text-[var(--brand)] mt-1 block">$148.20</span>
                <span className="text-[11px] text-[var(--text-3)]">AWS (Mar 18)</span>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <span className="text-[11px] text-[var(--text-3)] block font-medium">Active Monthly SIPs</span>
                <span className="text-base font-bold font-mono text-indigo-600 mt-1 block">₹15,000/mo</span>
                <span className="text-[11px] text-emerald-600">All credited</span>
              </div>
            </div>
          </motion.div>
        )}

        {activeSurface === "meetings" && (
          <motion.div
            key="meetings"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-lg bg-[var(--surface)] border border-purple-100 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <span className="text-[11px] font-mono text-purple-600 font-bold">
                  Meeting Intelligence
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  Instant Video Links & Agenda Extraction
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-3)]">
                Zero calendar tab switching needed
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[11px] font-mono font-bold">
                    Tomorrow, 3:00 PM IST
                  </span>
                  <span className="text-xs font-semibold text-[var(--text)]">
                    BriefMail Architecture Review
                  </span>
                </div>
                <p className="text-xs text-[var(--text-3)]">
                  With Elena Rao (Acme) &bull; Topics: Server actions, latency optimizations, edge execution
                </p>
              </div>

              <a
                href="https://meet.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Join Google Meet</span>
              </a>
            </div>
          </motion.div>
        )}

        {activeSurface === "system" && (
          <motion.div
            key="system"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-5 rounded-lg bg-[var(--surface)] border border-amber-100 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <span className="text-[11px] font-mono text-amber-600 font-bold">
                  System Alerts & OTP Vault
                </span>
                <h3 className="text-base font-bold text-[var(--text)]">
                  1-Click Verification Code Extraction
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-3)]">
                Never dig through email bodies for 6-digit codes
              </span>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900">
                    GitHub Two-Factor Authentication
                  </span>
                  <span className="text-[11px] font-mono text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                    Expires in 8 min
                  </span>
                </div>
                <p className="text-xs text-amber-800">
                  Code received 2 minutes ago for web sign-in session.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xl font-mono font-bold px-3 py-1.5 bg-white rounded-lg border border-amber-300 text-amber-900 shadow-xs">
                  849201
                </span>
                <button
                  onClick={() => handleCopyOtp("849201")}
                  className="px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  {copiedOtp ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy OTP</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
