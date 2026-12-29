"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BetaApplicationModal } from "@/components/BetaApplicationModal";
import {
  BookOpen,
  UserCheck,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function AboutClient() {
  const [betaOpen, setBetaOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />
      <BetaApplicationModal isOpen={betaOpen} onClose={() => setBetaOpen(false)} />

      {/* Hero Header + Paired Company Facts */}
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden border-b border-brand-border/40">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-violet/15 blur-[140px] pointer-events-none rounded-full" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white mb-6 leading-[1.1]">
              Why I&apos;m building Threadspark
            </h1>

            <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed mb-6">
              Long series need a reliable memory. I&apos;m Dominique Laws, a software engineer in Sacramento, California and a lifelong reader of long fantasy and science fiction series. After 5 years working in software engineering, I kept running into the same gap while following multi-book fantasy and sci-fi series: once a story passes a couple hundred thousand words, keeping track of who knows what and what changed becomes a second job. Existing AI tools either forget earlier chapters or try to write over the author&apos;s voice. I started Threadspark to solve the memory and continuity problem cleanly, without touching the prose.
            </p>

            <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed mb-10">
              Most AI writing tools aim at producing text. For someone writing an eight-book series, the harder problem is memory: by Book 4 you need to know who knows what, who was injured, and where each object ended up. Threadspark builds that record from your manuscripts, asks you to confirm it, and checks new chapters against it. It does not write your prose.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-violet hover:bg-purple-600 text-white text-xs font-mono font-medium transition-all shadow-xl shadow-brand-violet/25"
              >
                <BookOpen className="w-4 h-4 text-brand-champagne" />
                <span>Try the demo</span>
              </Link>

              <button
                onClick={() => setBetaOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-panel hover:bg-white/10 text-slate-200 hover:text-white text-xs font-mono font-medium transition-all border border-white/10"
              >
                <UserCheck className="w-4 h-4 text-brand-champagne" />
                <span>Join the design partner program</span>
              </button>
            </div>
          </div>

          {/* Company Facts Sidebar Card */}
          <aside className="lg:col-span-5 lg:pt-2">
            <div className="p-6 sm:p-7 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                Company facts
              </h2>
              <ul className="space-y-3 text-xs font-mono text-slate-300">
                <li className="border-b border-white/5 pb-2.5">
                  Founded {SITE_CONFIG.foundedDate}, {SITE_CONFIG.location}
                </li>
                <li className="border-b border-white/5 pb-2.5">
                  Sole proprietor: {SITE_CONFIG.founder.name}
                </li>
                <li className="border-b border-white/5 pb-2.5 leading-relaxed">
                  Independent, self-funded software business (no outside investors or accelerators)
                </li>
                <li className="flex flex-wrap items-center gap-2 pt-1">
                  <span>Contact:</span>
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">
                    {SITE_CONFIG.contactEmail}
                  </a>
                  {SITE_CONFIG.founder.linkedIn && (
                    <>
                      <span>&middot;</span>
                      <a
                        href={SITE_CONFIG.founder.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-lavender underline inline-flex items-center gap-1"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </>
                  )}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* WHAT WORKS TODAY, AND WHAT'S PLANNED */}
      <section id="status" className="py-20 border-b border-brand-border/40 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal">
            What works today, and what&apos;s planned
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-4xl">
            <p>
              <strong className="text-white font-medium">Working prototype (2026):</strong>{" "}
              importing manuscripts (with my help on your first import), proposing a story bible for you to confirm, tracking story state (injuries, items, ages, alliances) and who knows what, flagging contradictions with links to the passages, basic style metrics, and an export button for standard text-based formats such as Markdown and JSON.
            </p>
            <p>
              <strong className="text-white font-medium">In development:</strong>{" "}
              branching drafts, Scrivener export, and voice-drift flags (highlights passages that differ from your usual style; never writes or edits your text), planned for later in 2027.
            </p>
            <p>
              <strong className="text-white font-medium">Infrastructure:</strong>{" "}
              during the design partner program you send manuscripts through a private, encrypted upload link (TLS 1.3) that I provide. Your files are kept on dedicated computers that I manage, in an encrypted, separate space for each partner, with encrypted backups on locally owned secure servers where I hold the encryption keys. Manuscripts are not currently sent to any third-party model or service. During 2027 I plan to move to a private hosted environment, again with a separate space for each partner.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-brand-charcoal/80 border border-brand-border text-sm text-slate-300 max-w-4xl">
            <strong className="text-white font-medium">Pricing:</strong>{" "}
            The design partner program is free for up to {SITE_CONFIG.designPartnerCohort.totalSpots} authors. Afterward, I plan to introduce a monthly subscription with a free trial for one book, and I will announce prices at least 30 days before the program ends.
          </div>
        </div>
      </section>

      {/* WHAT TO KNOW BEFORE YOU TRY IT + HOW I WORK */}
      <section className="py-20 bg-brand-dark/20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 sm:p-7 rounded-2xl glass-panel border border-white/10 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <span>What to know before you try it</span>
            </h2>
            <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <li>&bull; Extraction can be wrong, which is why you confirm every item.</li>
              <li>&bull; Threadspark won&apos;t catch every inconsistency, and not every flag is a real error. You decide.</li>
              <li>&bull; It is an early prototype and may change.</li>
            </ul>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl glass-panel border border-emerald-500/20 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>How I work</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your work stays yours and is never used to train models that anyone else can use; you approve what goes into the record; and I say plainly what is built and what isn&apos;t.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
