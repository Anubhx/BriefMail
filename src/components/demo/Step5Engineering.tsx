"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Zap,
  Mail,
  FileText,
  ExternalLink,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { CANDIDATE_PROFILE } from "./demoData";

export function Step5Engineering() {
  return (
    <div className="space-y-6 animate-fadeIn font-ui">
      {/* Step Header */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-mono font-semibold text-purple-700">
          <Code2 className="w-3 h-3" /> Step 5: Engineering Architecture & Dossier
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[var(--text)] tracking-tight">
          Production Architecture & Why Hire Anubhav
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
          BriefMail is built with enterprise engineering discipline: strict TypeScript types, sub-50ms optimistic mutations, secure Supabase Row-Level Security, and 60fps micro-interactions.
        </p>
      </div>

      {/* Tech Stack Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {/* Next.js 15 & React 19 */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <Zap className="w-4 h-4 text-[var(--brand)]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">Next.js 15 & React 19</h4>
              <p className="text-[11px] text-[var(--text-3)]">App Router & Server Actions</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Streaming Server Components with isolated client leaves for zero unnecessary hydration or bundle bloat.
          </p>
        </div>

        {/* Dual AI/Regex Pipeline */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <Cpu className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">Gemini 3.5 Flash Lite</h4>
              <p className="text-[11px] text-[var(--text-3)]">Structured JSON Schemas</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Deterministic regex catches 80% of routine patterns; LLM extractions strictly validated via Zod schemas.
          </p>
        </div>

        {/* Supabase & RLS */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <Database className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">Supabase PostgreSQL</h4>
              <p className="text-[11px] text-[var(--text-3)]">Row-Level Security (RLS)</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Strict user isolation enforced at the PostgreSQL layer. Gmail OAuth tokens are encrypted.
          </p>
        </div>

        {/* Motion & Interaction */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <Layers className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">GSAP & Framer Motion</h4>
              <p className="text-[11px] text-[var(--text-3)]">60fps Spring Physics</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Fluid scroll-linked choreography, Lenis smooth scrolling, and accessible reduced-motion support.
          </p>
        </div>

        {/* n8n Webhook Architecture */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">n8n Background Sync</h4>
              <p className="text-[11px] text-[var(--text-3)]">Asynchronous Webhooks</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Worker queue architecture decoupled from HTTP request timeouts with automatic token refresh.
          </p>
        </div>

        {/* Mobile First Polish */}
        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--surface-3)] flex items-center justify-center text-[var(--text)] border border-[var(--border)]">
              <Lock className="w-4 h-4 text-rose-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[var(--text)]">Mobile-First Rigor</h4>
              <p className="text-[11px] text-[var(--text-3)]">Responsive Design Floor</p>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)] leading-relaxed">
            Tested on 375px+ mobile viewports with ≥44px touch targets, zero layout shift, and 100% Core Web Vitals.
          </p>
        </div>
      </div>

      {/* Recruiter Hiring Dossier Banner */}
      <div className="p-6 sm:p-7 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[var(--brand)] text-white font-serif font-bold text-2xl flex items-center justify-center shadow-md shrink-0">
              A
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--text)]">
                {CANDIDATE_PROFILE.name} &bull;{" "}
                <span className="text-xs font-mono font-normal text-[var(--brand)]">
                  Available for Full-Time Opportunities
                </span>
              </h3>
              <p className="text-xs text-[var(--text-3)] mt-0.5">
                {CANDIDATE_PROFILE.role} &bull; {CANDIDATE_PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium border border-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ready to Interview
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed p-4 bg-[var(--surface)] rounded-xl border border-[var(--border)]">
          &ldquo;I specialize in engineering high-performance web applications that bridge AI capability with elite, intuitive frontend interactions. Whether you need an engineer to lead frontend architecture or build production LLM workflows, I would love to connect.&rdquo;
        </p>

        {/* Action Buttons for Recruiter */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <a
            href={CANDIDATE_PROFILE.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-3)] text-xs font-semibold text-[var(--text)] border border-[var(--border)] shadow-xs transition-all cursor-pointer"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub Repository</span>
            <ExternalLink className="w-3 h-3 text-[var(--text-3)]" />
          </a>

          <a
            href={`mailto:${CANDIDATE_PROFILE.email}?subject=Interview%20Invitation%20-%20BriefMail%20Portfolio`}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-xs font-semibold text-white shadow-sm transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Schedule Interview</span>
          </a>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-3)] text-xs font-semibold text-[var(--text-2)] border border-[var(--border)] shadow-xs transition-all cursor-pointer"
          >
            <span>Explore Full Landing Page</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
