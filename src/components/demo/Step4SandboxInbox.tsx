"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Inbox,
  Search,
  Star,
  Archive,
  CheckCircle,
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Tag,
  Briefcase,
  CreditCard,
  Calendar,
  Shield,
  X,
  ArrowRight,
} from "lucide-react";
import { DEMO_EMAILS, DemoEmail } from "./demoData";

export function Step4SandboxInbox() {
  const [emails, setEmails] = useState<DemoEmail[]>(DEMO_EMAILS);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeEmail, setActiveEmail] = useState<DemoEmail | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const handleToggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails((prev) =>
      prev.map((em) =>
        em.id === id ? { ...em, isStarred: !em.isStarred } : em
      )
    );
    showToast("Email star status updated");
  };

  const handleArchive = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEmails((prev) => prev.filter((em) => em.id !== id));
    if (activeEmail?.id === id) {
      setActiveEmail(null);
    }
    showToast("Email archived to history");
  };

  const handleToggleRead = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEmails((prev) =>
      prev.map((em) =>
        em.id === id ? { ...em, isRead: !em.isRead } : em
      )
    );
    showToast("Read status toggled");
  };

  const handleReset = () => {
    setEmails(DEMO_EMAILS);
    setActiveEmail(null);
    setSelectedCategory("all");
    setSearchQuery("");
    showToast("Sandbox data reset to default");
  };

  const filteredEmails = emails.filter((email) => {
    const matchesCategory =
      selectedCategory === "all" || email.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.snippet.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-5 animate-fadeIn font-ui">
      {/* Step Header */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-mono font-semibold text-blue-700">
          <Inbox className="w-3 h-3" /> Step 4: Interactive Sandbox
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[var(--text)] tracking-tight">
          Test-Drive the Live Product (Zero Friction, No Sign-in)
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
          Tap an email to inspect its AI-extracted metadata, filter by business surface, or archive messages with instantaneous optimistic feedback.
        </p>
      </div>

      {/* Full Live Workspace Direct Launch Banner */}
      <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--brand)] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[var(--text)]">
              Want the full multi-page dashboard experience?
            </h4>
            <p className="text-[11px] text-[var(--text-3)]">
              Explore Career Kanban, Finance SIPs, Calendar, and Settings as Demo User
            </p>
          </div>
        </div>

        <Link
          href="/api/demo/enter?redirect=/inbox"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white text-xs font-semibold shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <span>Launch Full Dashboard (Demo User)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Mini-Inbox Container */}
      <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs overflow-hidden">
        {/* Search & Filter Top Bar */}
        <div className="p-3 sm:p-4 bg-[var(--surface-2)] border-b border-[var(--border)] space-y-3">
          {/* Search Input & Reset Button */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-3)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dummy emails, senders, tags..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:outline-none focus:border-[var(--brand)] transition-colors text-[var(--text)]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-3)] hover:text-[var(--text)]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={handleReset}
              className="px-3 py-2 text-xs font-medium text-[var(--text-3)] hover:text-[var(--text)] bg-[var(--surface)] hover:bg-[var(--surface-3)] rounded-xl border border-[var(--border)] flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer shadow-xs"
              title="Reset Sandbox Data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {[
              { id: "all", label: "All Items", count: emails.length },
              {
                id: "career",
                label: "Career",
                count: emails.filter((e) => e.category === "career").length,
              },
              {
                id: "finance",
                label: "Finance",
                count: emails.filter((e) => e.category === "finance").length,
              },
              {
                id: "meetings",
                label: "Meetings",
                count: emails.filter((e) => e.category === "meetings").length,
              },
              {
                id: "system",
                label: "System",
                count: emails.filter((e) => e.category === "system").length,
              },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-[var(--brand)] text-white shadow-xs"
                    : "bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] border border-[var(--border)]"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-mono px-1 rounded ${
                    selectedCategory === cat.id
                      ? "bg-white/20 text-white"
                      : "bg-[var(--surface-3)] text-[var(--text-3)]"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Email List Items */}
        <div className="divide-y divide-[var(--border)] min-h-[320px]">
          {filteredEmails.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <Inbox className="w-8 h-8 text-[var(--text-3)] mx-auto" />
              <div className="text-xs font-bold text-[var(--text)]">
                No matching emails in sandbox
              </div>
              <p className="text-[11px] text-[var(--text-3)]">
                Try clearing your search query or reset the sandbox data.
              </p>
              <button
                onClick={handleReset}
                className="mt-2 text-xs font-semibold text-[var(--brand)] hover:underline"
              >
                Restore all dummy emails →
              </button>
            </div>
          ) : (
            filteredEmails.map((email) => {
              const isSelected = activeEmail?.id === email.id;

              return (
                <div
                  key={email.id}
                  onClick={() => setActiveEmail(email)}
                  className={`p-3.5 sm:p-4 hover:bg-[var(--surface-2)] transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    !email.isRead ? "bg-[var(--surface-2)]/40 font-medium" : ""
                  } ${isSelected ? "bg-[var(--surface-3)]/70" : ""}`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      onClick={(e) => handleToggleStar(email.id, e)}
                      className="p-1 -ml-1 text-[var(--text-3)] hover:text-amber-500 transition-colors mt-0.5"
                      aria-label="Star email"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          email.isStarred
                            ? "fill-amber-400 text-amber-500"
                            : "text-[var(--text-3)]"
                        }`}
                      />
                    </button>

                    <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] font-mono text-[11px] font-bold text-[var(--text-2)] flex items-center justify-center shrink-0 border border-[var(--border)] mt-0.5">
                      {email.avatar}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[var(--text)] truncate">
                          {email.sender}
                        </span>
                        {email.isUrgent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand)] shrink-0" />
                        )}
                        <span className="text-[11px] font-mono text-[var(--text-3)]">
                          {email.timestamp}
                        </span>
                      </div>

                      <div className="text-xs text-[var(--text)] font-medium truncate mt-0.5">
                        {email.subject}
                      </div>

                      <p className="text-[11px] text-[var(--text-3)] line-clamp-1 mt-0.5">
                        {email.snippet}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <span
                      className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                        email.category === "career"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : email.category === "finance"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : email.category === "meetings"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      {email.category}
                    </span>

                    <button
                      onClick={(e) => handleArchive(email.id, e)}
                      className="hidden sm:inline-flex p-1.5 text-[var(--text-3)] hover:text-[var(--text)] rounded-md hover:bg-[var(--surface-3)]"
                      title="Archive"
                    >
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Email Detail Inspector Drawer / Modal */}
      <AnimatePresence>
        {activeEmail && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveEmail(null)}
              className="fixed inset-0 bg-black/40"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="relative w-full max-w-xl bg-[var(--surface)] rounded-t-lg sm:rounded-lg border border-[var(--border)] shadow-2xl p-5 sm:p-6 z-10 font-ui max-h-[85vh] overflow-y-auto"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                      activeEmail.category === "career"
                        ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                        : activeEmail.category === "finance"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : activeEmail.category === "meetings"
                        ? "bg-purple-50 text-purple-700 border-purple-200"
                        : "bg-amber-50 text-amber-700 border-amber-200"
                    }`}
                  >
                    {activeEmail.category}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-3)]">
                    Latency: {activeEmail.metadata?.latencyMs}ms
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleArchive(activeEmail.id)}
                    className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]"
                    title="Archive"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveEmail(null)}
                    className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Email Content Details */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-[var(--text)] leading-snug">
                  {activeEmail.subject}
                </h3>

                <div className="flex items-center gap-2.5 text-xs text-[var(--text-2)]">
                  <div className="w-7 h-7 rounded-lg bg-[var(--surface-3)] font-mono text-xs font-bold text-[var(--text-2)] flex items-center justify-center shrink-0 border border-[var(--border)]">
                    {activeEmail.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[var(--text)]">
                      {activeEmail.sender} &bull;{" "}
                      <span className="font-mono text-[11px] font-normal text-[var(--text-3)]">
                        {activeEmail.senderEmail}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--text-3)]">
                      Received {activeEmail.timestamp}
                    </div>
                  </div>
                </div>

                {/* AI Extracted Metadata Highlight */}
                <div className="p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[var(--brand)]">
                    <Sparkles className="w-3 h-3" />
                    Structured Extraction Summary
                  </div>

                  <p className="text-[var(--text-2)] leading-relaxed">
                    {activeEmail.snippet}
                  </p>

                  {activeEmail.metadata?.salary && (
                    <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                      <span className="text-[var(--text-3)]">Detected Compensation:</span>
                      <strong className="font-mono text-emerald-700">
                        {activeEmail.metadata.salary}
                      </strong>
                    </div>
                  )}

                  {activeEmail.metadata?.meetingTime && (
                    <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                      <span className="text-[var(--text-3)]">Interview Schedule:</span>
                      <strong className="text-purple-700">
                        {activeEmail.metadata.meetingTime}
                      </strong>
                    </div>
                  )}

                  {activeEmail.metadata?.otpCode && (
                    <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                      <span className="text-[var(--text-3)]">Extracted 2FA Code:</span>
                      <strong className="font-mono text-base text-amber-700">
                        {activeEmail.metadata.otpCode}
                      </strong>
                    </div>
                  )}
                </div>

                {/* Action Trigger in Drawer */}
                <div className="pt-3 flex items-center gap-2">
                  <button
                    onClick={() => {
                      handleArchive(activeEmail.id);
                      showToast("Action confirmed & email resolved");
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    {activeEmail.actionRequired || "Acknowledge & Archive"}
                  </button>
                  <button
                    onClick={() => handleToggleRead(activeEmail.id)}
                    className="py-2.5 px-4 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-3)] text-[var(--text)] border border-[var(--border)] text-xs font-medium transition-colors cursor-pointer"
                  >
                    Mark {activeEmail.isRead ? "Unread" : "Read"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Transient Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[var(--text)] text-white text-xs font-medium shadow-xl flex items-center gap-2"
          >
            <CheckCircle className="w-3.5 h-3.5 text-[var(--emerald)]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
