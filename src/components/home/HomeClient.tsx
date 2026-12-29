"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BetaApplicationModal } from "@/components/BetaApplicationModal";
import { SITE_CONFIG } from "@/lib/site";
import {
  Sparkles,
  ArrowRight,
  Activity,
  UserCheck,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export function HomeClient() {
  const [betaModalOpen, setBetaModalOpen] = useState(false);

  const [heroSimActive, setHeroSimActive] = useState<"epistemic" | "continuity" | "style">("epistemic");
  const [heroOutput, setHeroOutput] = useState<{
    title: string;
    text: string;
    metricLabel: string;
    metricVal: string;
    badgeText: string;
    badgeStatus: "working" | "in-development";
  }>({
    title: "Who knows what: Secret revealed early (Chapter 6)",
    text: "Flagged passage: In Chapter 6, paragraph 18, Elena confronts Marcus about Archon Malakar's private execution decree. However, the confirmed record shows this decree is not signed until Chapter 7, and Elena does not learn of it until Chapter 8.",
    metricLabel: "Check",
    metricVal: "Ch 6 vs Ch 7–8",
    badgeText: "Working",
    badgeStatus: "working",
  });

  const handleHeroPreset = (type: "epistemic" | "continuity" | "style") => {
    setHeroSimActive(type);
    if (type === "epistemic") {
      setHeroOutput({
        title: "Who knows what: Secret revealed early (Chapter 6)",
        text: "Flagged passage: In Chapter 6, paragraph 18, Elena confronts Marcus about Archon Malakar's private execution decree. However, the confirmed record shows this decree is not signed until Chapter 7, and Elena does not learn of it until Chapter 8.",
        metricLabel: "Check",
        metricVal: "Ch 6 vs Ch 7–8",
        badgeText: "Working",
        badgeStatus: "working",
      });
    } else if (type === "continuity") {
      setHeroOutput({
        title: "Physical State & Carried Items: Contradiction Flagged",
        text: "Flagged passages: In Chapter 4, line 82, Marcus drops his bronze seal into the bay sludge at Iron Quay. In Chapter 7, line 14, he unlocks the Solarium portal with it. Also, Elena fractures her right forearm in Chapter 4, then swings heavy iron tongs in Chapter 6.",
        metricLabel: "Check",
        metricVal: "2 Flags (Ch 4 vs Ch 6 & 7)",
        badgeText: "Working",
        badgeStatus: "working",
      });
    } else {
      setHeroOutput({
        title: "Writing style stats & planned voice-drift flags",
        text: "Basic writing style stats (vocabulary, sentence length, and dialogue patterns) work in the prototype today. Voice-drift flags are planned for later in 2027 to highlight passages that differ from your usual style. Threadspark never writes or edits your text.",
        metricLabel: "Status",
        metricVal: "Stats Working • Later in 2027",
        badgeText: "In development",
        badgeStatus: "in-development",
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />
      <BetaApplicationModal isOpen={betaModalOpen} onClose={() => setBetaModalOpen(false)} />

      {/* HERO + DEMO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] md:w-[1000px] h-[500px] bg-brand-violet/15 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white max-w-4xl mx-auto leading-[1.08] mb-6">
            A story bible that builds itself and catches continuity errors.
          </h1>

          <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed mb-6">
            Threadspark reads your manuscripts and proposes the characters, items, injuries and secrets it finds. Once you confirm them, it flags places where later chapters contradict earlier ones, and links each flag to the passages involved. It is built for authors of long series. It does not write your prose.
          </p>

          <p className="text-sm font-mono text-slate-300 max-w-2xl mx-auto mb-10">
            Status: working prototype. {SITE_CONFIG.designPartnerCohort.importedCount} of {SITE_CONFIG.designPartnerCohort.totalSpots} design partners have imported a manuscript as of {SITE_CONFIG.designPartnerCohort.statusAsOf}. The published accuracy test covers one public-domain novel.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-16">
            <Link
              href="/studio"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-violet to-purple-600 hover:from-purple-500 hover:to-brand-violet text-white font-medium text-sm transition-all duration-300 shadow-xl shadow-brand-violet/25 hover:shadow-brand-violet/40 hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
            >
              <Sparkles className="w-4 h-4 text-brand-champagne" />
              <span>Try the demo</span>
            </Link>

            <button
              onClick={() => setBetaModalOpen(true)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full glass-panel hover:bg-white/10 text-slate-200 hover:text-white font-medium text-sm transition-all duration-300 border border-white/10 hover:border-white/25 flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-brand-champagne" />
              <span>Join the design partner program</span>
            </button>
          </div>

          {/* DEMO PREVIEW */}
          <div className="text-left mb-3 text-xs font-mono text-slate-400 text-center">
            Illustrative output on a sample manuscript
          </div>
          <div className="relative mx-auto max-w-5xl rounded-3xl glass-panel p-2 md:p-3 border border-white/10 shadow-2xl shadow-black/90">
            <div className="rounded-2xl overflow-hidden bg-brand-dark/95 border border-brand-border/70">
              <div className="flex items-center justify-between px-5 py-3.5 bg-brand-charcoal/90 border-b border-brand-border/60 text-xs text-slate-400">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                  <span className="font-mono ml-2 text-slate-400 hidden sm:inline">
                    {SITE_CONFIG.demoManuscript.title} ({SITE_CONFIG.demoManuscript.wordCount} words)
                  </span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">
                  Sample manuscript
                </span>
              </div>

              {/* Three Tabs */}
              <div className="px-5 py-3 bg-brand-void/60 border-b border-brand-border/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample manuscript continuity checks">
                  <button
                    type="button"
                    role="tab"
                    id="hero-tab-epistemic"
                    aria-selected={heroSimActive === "epistemic"}
                    aria-controls="hero-demo-tabpanel"
                    onClick={() => handleHeroPreset("epistemic")}
                    className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] transition-all ${
                      heroSimActive === "epistemic"
                        ? "bg-brand-violet text-white shadow-sm font-semibold"
                        : "bg-brand-surface/60 text-slate-400 hover:text-white border border-white/5"
                    }`}
                  >
                    1. Who knows what
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="hero-tab-continuity"
                    aria-selected={heroSimActive === "continuity"}
                    aria-controls="hero-demo-tabpanel"
                    onClick={() => handleHeroPreset("continuity")}
                    className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] transition-all ${
                      heroSimActive === "continuity"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm font-semibold"
                        : "bg-brand-surface/60 text-slate-400 hover:text-white border border-white/5"
                    }`}
                  >
                    2. Physical State &amp; Carried Items
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="hero-tab-style"
                    aria-selected={heroSimActive === "style"}
                    aria-controls="hero-demo-tabpanel"
                    onClick={() => handleHeroPreset("style")}
                    className={`min-h-[44px] sm:min-h-0 px-3 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] transition-all ${
                      heroSimActive === "style"
                        ? "bg-brand-champagne/20 text-brand-champagne border border-brand-champagne/40 shadow-sm font-semibold"
                        : "bg-brand-surface/60 text-slate-400 hover:text-white border border-white/5"
                    }`}
                  >
                    3. Writing style stats
                  </button>
                </div>
              </div>

              {/* Output Area */}
              <div
                id="hero-demo-tabpanel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${heroSimActive}`}
                className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 text-left items-stretch"
              >
                <div className="md:col-span-8 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-brand-border/50 gap-2">
                    <span className="text-xs font-mono text-brand-champagne font-semibold flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-brand-violet" />
                      {heroOutput.title}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded flex-shrink-0 ${
                        heroOutput.badgeStatus === "working"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {heroOutput.badgeText}
                    </span>
                  </div>

                  <div className="min-h-[100px] p-4 rounded-xl bg-brand-charcoal/80 border border-brand-border/80 flex items-center">
                    <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                      {heroOutput.text}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4 p-5 rounded-xl bg-brand-surface/70 border border-brand-border flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                      {heroOutput.metricLabel}
                    </div>
                    <div className="text-sm text-brand-champagne font-mono font-semibold">
                      {heroOutput.metricVal}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      Sample manuscript: <em>{SITE_CONFIG.demoManuscript.title}</em> ({SITE_CONFIG.demoStats.chapters} chapters, {SITE_CONFIG.demoStats.characters} dossiers).
                    </p>
                  </div>

                  <div className="pt-3 border-t border-brand-border/60">
                    <Link
                      href="/studio"
                      className="w-full py-2.5 px-4 rounded-lg bg-brand-violet/20 hover:bg-brand-violet text-brand-lavender hover:text-white border border-brand-violet/40 text-xs font-medium transition-all flex items-center justify-between"
                    >
                      <span>Try the demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="py-20 border-t border-brand-border/40 bg-brand-dark/40">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-5">
            The problem
          </h2>
          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
            By Book 4 of a long series you need to remember who knew what, whose arm was broken, and where the sword ended up. Notes in Scrivener or Notion take work to maintain. Pasting a manuscript into a chatbot is slow, starts over each time, can miss errors or invent them, and leaves no record you can check. Threadspark keeps a structured record that you have approved, and checks your text against it.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 border-t border-brand-border/40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight">
              How it works
            </h2>
            <Link href="/platform" className="text-xs font-mono text-brand-champagne hover:underline">
              Read full details on How it works &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-brand-surface/70 border border-brand-border space-y-2">
              <div className="text-xs font-mono text-brand-champagne">1. Import</div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Your manuscripts go in. During the design partner program I set up your first import with you.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-surface/70 border border-brand-border space-y-2">
              <div className="text-xs font-mono text-brand-champagne">2. Confirm</div>
              <p className="text-sm text-slate-300 leading-relaxed">
                A language model proposes characters, events and secrets. You accept, correct or reject each one.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-surface/70 border border-brand-border space-y-2">
              <div className="text-xs font-mono text-brand-champagne">3. Check</div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Fixed rules compare your chapters against the confirmed record, so the same record always produces the same flags. Each flag links to the exact passages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WORKS TODAY, AND WHAT'S NEXT */}
      <section className="py-20 border-t border-brand-border/40 bg-brand-dark/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-10">
            What works today, and what&apos;s next
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-brand-surface/70 border border-emerald-500/30 space-y-4">
              <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                Working
              </span>
              <h3 className="font-serif text-xl text-white font-medium">
                Working in the prototype
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <span>Story-bible tracking for injuries, items, ages, alliances, and who knows what</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <span>Rule checks for unexplained healing, vanished items, premature secrets, and timeline slips</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <span>Propose-then-confirm review and links to conflicting passages</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  <span>Basic writing style stats and export button for text-based formats (Markdown, JSON)</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-brand-surface/70 border border-amber-500/30 space-y-4">
              <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold">
                In development
              </span>
              <h3 className="font-serif text-xl text-white font-medium">
                Planned for later in 2027
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 mt-2 flex-shrink-0" />
                  <span>Branching drafts, so you can try &ldquo;what if Silas dies in Chapter 9?&rdquo; without touching your canon</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 mt-2 flex-shrink-0" />
                  <span>Scrivener export</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 mt-2 flex-shrink-0" />
                  <span>Voice-drift flags (planned, later in 2027): highlights passages that differ from your usual style; never writes or edits your text</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW I TESTED IT */}
      <section className="py-20 border-t border-brand-border/40">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-5">
            How I tested it
          </h2>
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              To get a first read on accuracy, I inserted {SITE_CONFIG.benchmark.seededErrors} deliberate continuity errors across four categories into Arthur Conan Doyle&apos;s <em>{SITE_CONFIG.benchmark.bookTitle}</em> ({SITE_CONFIG.benchmark.wordCount} words) and ran Threadspark&apos;s extraction and continuity checks (tested {SITE_CONFIG.benchmark.testDate}). Threadspark flagged {SITE_CONFIG.benchmarkComparison.threadsparkDetected} seeded errors ({SITE_CONFIG.benchmarkComparison.threadsparkMissed} missed), with {SITE_CONFIG.benchmarkComparison.threadsparkFalseAlarms}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-mono">
              <div className="p-3 rounded-xl bg-brand-charcoal/80 border border-brand-border">
                <div className="text-xl text-white font-semibold">{SITE_CONFIG.benchmark.seededErrors}</div>
                <div className="text-[11px] text-slate-400">Seeded continuity errors</div>
              </div>
              <div className="p-3 rounded-xl bg-brand-charcoal/80 border border-emerald-500/30">
                <div className="text-xl text-emerald-300 font-semibold">{SITE_CONFIG.benchmarkComparison.threadsparkDetected}</div>
                <div className="text-[11px] text-slate-400">Flagged ({SITE_CONFIG.benchmarkComparison.threadsparkMissed})</div>
              </div>
              <div className="p-3 rounded-xl bg-brand-charcoal/80 border border-brand-border">
                <div className="text-xl text-brand-champagne font-semibold">{SITE_CONFIG.benchmarkComparison.threadsparkFalseAlarms}</div>
                <div className="text-[11px] text-slate-400">False alarm in test run</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              Caveats: tested on a single public-domain book with errors I wrote myself. Cross-book series checking has not been benchmarked yet, and extraction misses can still hide an inconsistency.
            </p>
            <div className="pt-1">
              <Link href="/platform" className="text-xs font-mono text-brand-champagne hover:underline">
                See full method and error categories on How it works &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN PARTNER PROGRAM */}
      <section className="py-24 border-t border-brand-border/40 bg-brand-dark/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-panel p-8 md:p-10 rounded-3xl border border-brand-violet/50 shadow-2xl space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight">
              Design partner program
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              I&apos;m working with a small group of series authors who run their real manuscripts through Threadspark for free. I&apos;ll set up your first import myself, and I&apos;ll check in with you weekly so I can tune the checks to your world and reduce false alarms. {SITE_CONFIG.designPartnerCohort.spotsTaken} authors have joined so far, out of {SITE_CONFIG.designPartnerCohort.totalSpots}. After the program I plan to charge a monthly subscription, with a free trial on one book, and I&apos;ll announce prices at least 30 days before the program ends.
            </p>

            <div className="p-4 rounded-xl bg-brand-charcoal/80 border border-brand-border text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <span>
                You keep ownership of your work. It is never used to train or improve any model that anyone else can use, manuscripts are not currently sent to any third-party model or service, you can export your story bible via the export button as JSON or Markdown or ask for deletion at any time (deleted {SITE_CONFIG.deletionWindow}), and you send manuscripts through a private, encrypted upload link (TLS 1.3) that I provide. Files run on dedicated computers that I manage with encrypted backups on locally owned secure servers, and I hold the encryption keys—moving to a private hosted environment during 2027.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setBetaModalOpen(true)}
                className="px-8 py-3.5 rounded-full bg-brand-violet hover:bg-purple-600 text-white font-semibold text-xs font-mono transition-all shadow-xl shadow-brand-violet/30"
              >
                Apply
              </button>
              <span className="text-xs font-mono text-slate-400">
                Questions?{" "}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">
                  {SITE_CONFIG.contactEmail}
                </a>
              </span>
            </div>
          </div>

          {/* Short founder block */}
          <div className="mt-8 p-6 rounded-2xl bg-brand-charcoal/60 border border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-brand-champagne">
                Built by {SITE_CONFIG.founder.name}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Threadspark is an independent, self-funded software business founded in July 2025 and run by {SITE_CONFIG.founder.name}, a sole proprietor in Sacramento, California.
              </p>
            </div>
            <Link
              href="/about"
              className="text-xs font-mono text-brand-champagne hover:underline flex-shrink-0"
            >
              About Threadspark &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
