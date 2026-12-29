"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BetaApplicationModal } from "@/components/BetaApplicationModal";
import {
  CheckCircle2,
  Cpu,
  Lock,
  HardDrive,
  BookOpen,
  UserCheck,
  ShieldCheck,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function PlatformClient() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [betaOpen, setBetaOpen] = useState(false);

  const workflowSteps = [
    {
      id: "import",
      step: "01",
      name: "1. Import",
      tag: "Working",
      headline: "Split scenes and propose a story bible",
      description:
        "Threadspark splits your text into scenes and proposes characters, locations, carried items and events. In the sample manuscript, 36,420 words produced 8 character dossiers. During the design partner program I set up your first import with you.",
      exampleTitle: "Illustrative example (from the sample manuscript)",
      exampleBody:
        "Marcus Thorne, introduced in Chapter 1, carries Marcus's bronze seal (lost in Chapter 4).",
    },
    {
      id: "confirm",
      step: "02",
      name: "2. Confirm",
      tag: "Working",
      headline: "You approve, edit or reject every proposed item",
      description:
        "Language models can misread aliases or attribute dialogue to the wrong character. You approve, edit or reject every proposed entity and event. Nothing enters the confirmed record without you.",
      exampleTitle: "Propose-then-confirm review",
      exampleBody:
        "Proposed alias: \"The Blind Glassmith\" → Silas Ward. You confirm or reject the merge before any checks run against it.",
    },
    {
      id: "check",
      step: "03",
      name: "3. Check",
      tag: "Working",
      headline: "Fixed rules flag contradictions with passage links",
      description:
        "The checks look for four kinds of problem: injuries that heal without explanation, items that vanish or reappear, characters who know things they haven't learned yet, and timeline slips. Each flag links to the passages that conflict.",
      exampleTitle: "Flag-only output",
      exampleBody:
        "Threadspark flags conflicts and links to the passages involved. It does not rewrite your scenes or write prose for you.",
    },
    {
      id: "style",
      step: "04",
      name: "4. Style metrics",
      tag: "Working & In development",
      headline: "Basic writing style stats today; voice-drift flags planned",
      description:
        "The prototype measures vocabulary, sentence length and dialogue patterns. Voice-drift flags are planned for later in 2027 to highlight passages that differ from your usual style, trained only on your own work with your permission. Threadspark never writes or edits your prose.",
      exampleTitle: "Author ownership",
      exampleBody:
        "If a personal style model is ever built from your writing with your permission, it belongs to you.",
    },
  ];

  const styleMetrics = [
    {
      title: "Vocabulary",
      tag: "Working",
      description:
        "Profiles rare descriptors, setting terms, and recurring phrasing across your chapters to describe your lexical range.",
      example: "Tracks domain terms and repeated descriptive words across scenes.",
    },
    {
      title: "Sentence length",
      tag: "Working",
      description:
        "Measures variation in sentence length and pacing shifts between quiet exposition and dialogue exchanges.",
      example: "Compares short action beats against longer reflective passages.",
    },
    {
      title: "Dialogue patterns",
      tag: "Working",
      description:
        "Logs dialogue share per scene and recurring speech habits associated with each confirmed character.",
      example: "Notes differences in cadence between characters such as Marcus and Elena.",
    },
    {
      title: "Voice-drift flags",
      tag: "In development",
      description:
        "Voice-drift flags (planned, later in 2027): highlights passages that differ from your usual style. It never writes or edits your text.",
      example: "Not yet available in the working prototype.",
    },
  ];

  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />
      <BetaApplicationModal isOpen={betaOpen} onClose={() => setBetaOpen(false)} />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden border-b border-brand-border/40">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-violet/15 blur-[140px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-white mb-6 leading-[1.1]">
            How Threadspark works
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed mb-10">
            Language models read your manuscripts and propose a story bible. You confirm it. From then on, fixed rules check your chapters against the confirmed record. Because the checks are rules rather than model guesses, the same record always produces the same flags.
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

      {/* 4-STEP WALKTHROUGH */}
      <section className="py-20 border-b border-brand-border/40 relative bg-brand-dark/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-3">
              Four steps from manuscript to continuity flags
            </h2>
            <p className="text-slate-400 text-sm">
              Select a step below. Each stage carries a status tag: <span className="text-emerald-400 font-semibold font-mono">Working</span> or <span className="text-amber-300 font-semibold font-mono">In development</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Selector */}
            <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Workflow steps">
              {workflowSteps.map((layer, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    id={`step-tab-${layer.id}`}
                    aria-selected={isActive}
                    aria-controls={`step-panel-${layer.id}`}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                      isActive
                        ? "bg-brand-surface border-brand-violet text-white shadow-lg shadow-brand-violet/15"
                        : "bg-brand-dark/70 border-brand-border/70 text-slate-400 hover:text-white hover:bg-brand-surface/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-serif text-base font-medium">{layer.name}</span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0 ${
                          layer.tag === "Working"
                            ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold"
                            : "bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold"
                        }`}
                      >
                        {layer.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{layer.headline}</p>
                  </button>
                );
              })}
            </div>

            {/* Step Detail */}
            <div
              id={`step-panel-${workflowSteps[activeStep].id}`}
              role="tabpanel"
              aria-labelledby={`step-tab-${workflowSteps[activeStep].id}`}
              className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-brand-border/60 gap-4">
                <div>
                  <span className="text-xs font-mono text-brand-champagne uppercase">
                    Step {workflowSteps[activeStep].step}
                  </span>
                  <h3 className="font-serif text-2xl text-white font-medium mt-0.5">
                    {workflowSteps[activeStep].headline}
                  </h3>
                </div>
                <span
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-full border flex-shrink-0 ${
                    workflowSteps[activeStep].tag === "Working"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/10 border-amber-500/20 text-amber-300"
                  }`}
                >
                  {workflowSteps[activeStep].tag}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {workflowSteps[activeStep].description}
              </p>

              <div className="p-4 rounded-2xl bg-brand-void/90 border border-brand-border/80 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-brand-champagne">
                  {workflowSteps[activeStep].exampleTitle}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {workflowSteps[activeStep].exampleBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THE CHECKS LOOK FOR */}
      <section className="py-20 border-b border-brand-border/40 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                Working
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight">
                Continuity checks on confirmed records
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-light">
                Story bibles track injuries, items, ages, alliances, who knows what, and timeline events. The automated rules check four contradiction types, and each flag links to the conflicting passages (the published accuracy check covers one book; cross-book checking has not been benchmarked yet):
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Injuries that heal without explanation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Items that vanish or reappear</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Characters who know things they haven&apos;t learned yet</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Timeline slips</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4">
              <div className="text-xs font-mono text-slate-400 pb-2 border-b border-brand-border/60 flex items-center justify-between">
                <span>Illustrative, from the sample manuscript ({SITE_CONFIG.demoManuscript.title})</span>
                <span>{SITE_CONFIG.demoStats.words.toLocaleString()} words &bull; {SITE_CONFIG.demoStats.characters} dossiers</span>
              </div>

              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono uppercase text-red-400 font-semibold flex items-center gap-1.5 min-w-0">
                    <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Flag #1: Carried item contradiction</span>
                  </span>
                  <Link href="/studio?tab=continuity" className="text-[11px] font-mono text-emerald-400 hover:underline whitespace-nowrap shrink-0">
                    See in the demo &rarr;
                  </Link>
                </div>
                <div className="text-xs text-slate-300 space-y-1.5">
                  <div>
                    <strong className="text-slate-200">Chapter 4:</strong> &ldquo;Marcus watched in horror as Marcus&apos;s bronze seal fell into the churning sludge of the Quay dock, lost forever.&rdquo;
                  </div>
                  <div>
                    <strong className="text-slate-200">Chapter 7:</strong> &ldquo;Pressing the cold bronze relief of Marcus&apos;s bronze seal into the brass aperture, the pneumatic tumblers groaned open.&rdquo;
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-1.5">
                <div className="text-xs font-mono uppercase text-amber-400 font-semibold">
                  Flag #2: Injury timeline conflict
                </div>
                <p className="text-xs text-slate-300">
                  Elena fractures her right forearm in Chapter 4, then grips heavy blacksmith tongs with both hands 36 hours later in Chapter 6.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STYLE METRICS */}
      <section className="py-20 border-b border-brand-border/40 relative bg-brand-dark/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-3">
              Style metrics
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              The prototype measures vocabulary, sentence length and dialogue patterns. Voice-drift flags are planned for later in 2027 to highlight passages that differ from your usual style. Threadspark never writes or edits your prose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {styleMetrics.map((metric) => (
              <div
                key={metric.title}
                className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between pb-3 border-b border-brand-border/60">
                  <h3 className="font-serif text-lg font-medium text-white">{metric.title}</h3>
                  <span
                    className={`text-[10px] font-mono px-2.5 py-0.5 rounded ${
                      metric.tag === "Working"
                        ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                    }`}
                  >
                    {metric.tag}
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{metric.description}</p>
                <p className="text-xs text-slate-400 font-mono">{metric.example}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MY COMMITMENTS + TEST DETAILS */}
      <section className="py-20 border-b border-brand-border/40 relative">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-3">
                My commitments
              </h2>
              <p className="text-slate-400 text-sm">
                Four clear commitments covering training, ownership, isolation, and hosting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white">1. No shared model training</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your manuscripts are never used to train or improve any model that anyone else can use. Any future personal style model would be trained only on your own work with your permission.
                </p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <HardDrive className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white">2. You own and can export your work</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You own your story bible and can download it anytime via the export button in standard text-based formats such as Markdown and JSON (Scrivener export is in development), or ask for deletion at any time (deleted {SITE_CONFIG.deletionWindow}).
                </p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white">3. Separate per-partner processing</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Each design partner&apos;s work is kept in an encrypted, separate space and is never mixed between partners.
                </p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white">4. Encrypted local processing today</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You send manuscripts through a private, encrypted upload link (TLS 1.3) that I provide. Today everything runs on dedicated computers that I manage, in an encrypted, separate space for each partner, with encrypted backups on locally owned secure servers where I hold the encryption keys. The language models that propose your story bible run on these same computers. Your text is not sent to any third-party model provider or API. During 2027 I plan to move to a private hosted environment, again with a separate space for each partner.
                </p>
              </div>
            </div>
          </div>

          {/* TEST DETAILS */}
          <div className="p-8 rounded-3xl bg-brand-charcoal/70 border border-brand-border space-y-6">
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-brand-border gap-2">
              <span className="text-sm font-mono text-brand-champagne uppercase font-semibold flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Test details: Preliminary internal check
              </span>
              <span className="text-xs font-mono text-slate-400">
                Tested {SITE_CONFIG.benchmark.testDate} &bull; {SITE_CONFIG.benchmark.corpus}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-slate-300 leading-relaxed font-sans">
              <div className="space-y-3">
                <h3 className="font-serif text-base text-white font-medium">Method &amp; seeded errors</h3>
                <p>
                  To get a first read on accuracy, I inserted {SITE_CONFIG.benchmark.seededErrors} deliberate continuity errors into Arthur Conan Doyle&apos;s <em>{SITE_CONFIG.benchmark.corpus}</em> ({SITE_CONFIG.benchmark.words.toLocaleString()} words) across four categories:
                </p>
                <ul className="list-disc pl-4 space-y-1.5 font-mono text-[11px] text-slate-400">
                  <li><strong>Unhealed injuries (5 errors):</strong> Holmes sustains a sprained wrist in Ch 3, then picks a heavy lock with both hands in Ch 5 without mention of healing.</li>
                  <li><strong>Premature secret revelations (5 errors):</strong> Dr. Watson refers to the Agra treasure chest being empty before the chest is unlocked in Ch 11.</li>
                  <li><strong>Carried items (5 errors):</strong> A character&apos;s pocket lantern vanishes from inventory during a pursuit sequence.</li>
                  <li><strong>Timeline slips (5 errors):</strong> A steam launch voyage described as taking 4 hours occurs during a 45-minute window in the city clock log.</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-base text-white font-medium">Threadspark results &amp; caveats</h3>
                <p>
                  Tested {SITE_CONFIG.benchmark.testDate} on Arthur Conan Doyle&apos;s <em>{SITE_CONFIG.benchmark.corpus}</em> ({SITE_CONFIG.benchmark.words.toLocaleString()} words) with {SITE_CONFIG.benchmark.seededErrors} deliberate continuity errors (5 per category):
                </p>
                <div className="p-4 rounded-xl bg-brand-dark/90 border border-brand-border font-mono text-[11px] space-y-2">
                  <div className="flex justify-between text-white">
                    <span>Seeded continuity errors:</span>
                    <span>{SITE_CONFIG.benchmark.seededErrors} (5 per category)</span>
                  </div>
                  <div className="flex justify-between text-emerald-300">
                    <span>Seeded errors flagged by Threadspark:</span>
                    <span>{SITE_CONFIG.benchmarkComparison.threadsparkDetected} ({SITE_CONFIG.benchmarkComparison.threadsparkMissed})</span>
                  </div>
                  <div className="flex justify-between text-brand-champagne">
                    <span>False alarms in test run:</span>
                    <span>{SITE_CONFIG.benchmarkComparison.threadsparkFalseAlarms}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                  Caveats: this was one public-domain book with errors I wrote myself, so treat it as a first check rather than proof. Multi-book series checking has not been benchmarked yet, and if an extraction pass misses a fact, the continuity check can miss it too.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white font-normal mb-5">
            See it on the sample manuscript
          </h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            The demo is preloaded with the sample manuscript <em>{SITE_CONFIG.demoManuscript.title}</em> ({SITE_CONFIG.demoStats.words.toLocaleString()} words).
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
