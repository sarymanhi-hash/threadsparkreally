"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BetaApplicationModal } from "@/components/BetaApplicationModal";
import {
  BookOpen,
  Feather,
  CheckCircle2,
  UserCheck,
  AlertTriangle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function UseCasesClient() {
  const [selectedCase, setSelectedCase] = useState<"series-authors" | "serial-novelists">("series-authors");
  const [betaOpen, setBetaOpen] = useState(false);

  const audiences = [
    {
      id: "series-authors" as const,
      icon: BookOpen,
      title: "Indie and self-published series authors",
      description:
        "The longer the series, the more there is to remember. Threadspark reads your earlier books and keeps a record you've confirmed of who knows what, who was hurt, and where things are.",
      details: [
        { text: "Track injuries, carried items, ages, and alliances over story time", status: "Working" },
        { text: "Track who knows what across books", status: "Working" },
        { text: "Propose-then-confirm review with links to conflicting passages", status: "Working" },
        { text: "Branching drafts and Scrivener export", status: "In development" },
        { text: "Voice-drift flags (planned, later in 2027)", status: "In development" },
      ],
      exampleLabel: "Example (illustrative)",
      exampleText:
        "In Book 1, Mara secretly poisons the regent. In Book 3, an allied commander mentions the poison before Mara has confessed. Threadspark flags it, because the commander was never in the room.",
    },
    {
      id: "serial-novelists" as const,
      icon: Feather,
      title: "Serial and web novelists",
      description:
        "If you publish chapters weekly, there is little room to fix a contradiction after readers have seen it. Threadspark checks new drafts against the story bible you have confirmed before you post.",
      details: [
        { text: "Check new chapters against your confirmed characters, items, injuries, and timeline", status: "Working" },
        { text: "Jump directly to the earlier passage that conflicts with a draft scene", status: "Working" },
        { text: "Export your story bible via the export button in Markdown or JSON", status: "Working" },
        { text: "Branching drafts to test alternate plot turns without touching canon", status: "In development" },
      ],
      exampleLabel: "Example (illustrative, from the sample manuscript)",
      exampleText:
        "In Chapter 4, Marcus's bronze seal falls into the Quay dock. In Chapter 7, a draft scene has him press that seal into a door lock. Threadspark flags the contradiction and links both passages.",
    },
  ];

  const currentAudience = audiences.find((a) => a.id === selectedCase) || audiences[0];
  const CurrentIcon = currentAudience.icon;

  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />
      <BetaApplicationModal isOpen={betaOpen} onClose={() => setBetaOpen(false)} />

      {/* Hero Section */}
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden border-b border-brand-border/40">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-violet/15 blur-[140px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white mb-6 leading-[1.1]">
            Who Threadspark is for
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Threadspark is built for authors managing long stories across multiple books or serialized chapters, who want a confirmed record they can check against as they write.
          </p>

          {/* Two Audience Tabs */}
          <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Target author audiences">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              const isSelected = selectedCase === audience.id;
              return (
                <button
                  key={audience.id}
                  type="button"
                  role="tab"
                  id={`audience-tab-${audience.id}`}
                  aria-selected={isSelected}
                  aria-controls={`audience-panel-${audience.id}`}
                  onClick={() => setSelectedCase(audience.id)}
                  className={`min-h-[44px] sm:min-h-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono transition-all duration-200 ${
                    isSelected
                      ? "bg-brand-violet text-white shadow-lg shadow-brand-violet/25 font-semibold border border-brand-violet"
                      : "glass-pill text-slate-300 hover:text-white border border-brand-border"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{audience.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Audience + Illustrative Example */}
      <section className="py-20 border-b border-brand-border/40 relative">
        <div
          id={`audience-panel-${currentAudience.id}`}
          role="tabpanel"
          aria-labelledby={`audience-tab-${currentAudience.id}`}
          className="max-w-6xl mx-auto px-6 space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Audience Details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/20 border border-brand-violet/40 text-brand-lavender text-xs font-mono">
                <CurrentIcon className="w-3.5 h-3.5" />
                <span>Primary audience</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
                {currentAudience.title}
              </h2>

              <p className="text-slate-300 text-base leading-relaxed font-light">
                {currentAudience.description}
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                {currentAudience.details.map((item) => (
                  <li key={item.text} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-brand-dark/70 border border-brand-border/70">
                    <span className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item.text}</span>
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded flex-shrink-0 ${
                        item.status === "Working"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                      }`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Example (illustrative) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-brand-border/60">
                  <span className="text-xs font-mono uppercase tracking-wider text-brand-champagne flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {currentAudience.exampleLabel}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                  {currentAudience.exampleText}
                </p>

                <div className="pt-3 border-t border-brand-border/60 text-xs text-slate-400">
                  Threadspark flags the contradiction and links to the passages involved. It does not write or rewrite your prose.
                </div>
              </div>

              {/* Later line */}
              <div className="p-5 rounded-2xl bg-brand-charcoal/70 border border-brand-border text-sm text-slate-300 leading-relaxed">
                <em className="text-brand-champagne not-italic font-medium">Later:</em> narrative game teams, TTRPG game masters and worldbuilders have similar problems. I&apos;m starting with authors.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white font-normal mb-5">
            Try it on the sample manuscript
          </h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            The demo is preloaded with <em>{SITE_CONFIG.demoManuscript.title}</em> ({SITE_CONFIG.demoStats.words.toLocaleString()} words), or you can apply for the {SITE_CONFIG.designPartnerCohort.totalSpots}-author design partner program.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
      </section>

      <Footer />
    </div>
  );
}
