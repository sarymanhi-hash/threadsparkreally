"use client";

import { useState } from "react";
import {
  ShieldAlert,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Activity,
} from "lucide-react";
import { sound } from "@/lib/sound";
import { GLASS_MERIDIAN_DATA, ContinuityIssue } from "@/data/glassMeridian";

export function ContinuityView() {
  const [issues, setIssues] = useState<
    (ContinuityIssue & {
      status: "open" | "resolved" | "dismissed";
      reviewedNote?: string;
    })[]
  >(
    GLASS_MERIDIAN_DATA.continuityIssues.map((issue) => ({
      ...issue,
      status: "open",
    }))
  );

  const [selectedIssueId, setSelectedIssueId] = useState<string>(
    GLASS_MERIDIAN_DATA.continuityIssues[0].id
  );
  const [filterSeverity, setFilterSeverity] = useState<string>("all");
  const [isScanning, setIsScanning] = useState(false);

  const handleMarkReviewed = (issueId: string, note?: string) => {
    sound.success();
    setIssues((prev) =>
      prev.map((i) =>
        i.id === issueId
          ? {
              ...i,
              status: "resolved",
              reviewedNote:
                note || "Marked as reviewed for manual revision in your manuscript.",
            }
          : i
      )
    );
  };

  const handleDismiss = (issueId: string) => {
    sound.tick();
    setIssues((prev) =>
      prev.map((i) => (i.id === issueId ? { ...i, status: "dismissed" } : i))
    );
  };

  const handleResetIssues = () => {
    sound.tick();
    setIssues(
      GLASS_MERIDIAN_DATA.continuityIssues.map((issue) => ({
        ...issue,
        status: "open",
        reviewedNote: undefined,
      }))
    );
  };

  const runCheckScan = () => {
    sound.tick();
    setIsScanning(true);
    setTimeout(() => {
      sound.pulse();
      setIsScanning(false);
    }, 900);
  };

  const activeIssue = issues.find((i) => i.id === selectedIssueId) || issues[0];
  const openCount = issues.filter((i) => i.status === "open").length;
  const resolvedCount = issues.filter((i) => i.status === "resolved").length;

  const filteredIssues = issues.filter((issue) => {
    if (filterSeverity === "all") return true;
    return issue.severity.toLowerCase() === filterSeverity.toLowerCase();
  });

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Top Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Working &bull; Flag-Only Continuity Checks</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              Continuity Flags
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Threadspark checks your chapters against the story bible you confirmed and links each flag to the passages involved. It flags problems; it does not write your prose.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Flag Counts */}
            <div className="p-3.5 rounded-2xl bg-brand-dark/90 border border-brand-border/80 flex items-center gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[10px]">TOTAL FLAGS</span>
                <span className="text-brand-champagne font-serif text-2xl font-medium">
                  {issues.length}
                </span>
              </div>
              <div className="border-l border-brand-border pl-4">
                <span className="text-slate-400 block text-[10px]">OPEN</span>
                <span className="text-amber-400 font-serif text-xl font-medium">{openCount} Pending</span>
              </div>
              <div className="border-l border-brand-border pl-4">
                <span className="text-slate-400 block text-[10px]">REVIEWED</span>
                <span className="text-emerald-400 font-serif text-xl font-medium">{resolvedCount} Done</span>
              </div>
            </div>

            <button
              onClick={runCheckScan}
              disabled={isScanning}
              className="px-4 py-3 rounded-2xl bg-brand-surface hover:bg-white/10 border border-brand-border text-xs font-mono text-white transition-all flex items-center gap-2"
            >
              {isScanning ? (
                <>
                  <Activity className="w-3.5 h-3.5 animate-spin text-brand-champagne" />
                  <span>Checking 8 Chapters...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-brand-champagne" />
                  <span>Re-run Checks</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleResetIssues}
              aria-label="Reset flag states"
              title="Reset flag states"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-3 rounded-2xl bg-brand-dark hover:bg-brand-surface border border-brand-border text-slate-400 hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout: List & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Issue Cards Column */}
        <div className="lg:col-span-5 space-y-3">
          {/* Severity filter */}
          <div className="flex gap-1.5 p-1.5 rounded-2xl bg-brand-dark/90 border border-brand-border mb-2 text-xs font-mono">
            {[
              { id: "all", label: "All Flags" },
              { id: "critical", label: "Critical" },
              { id: "warning", label: "Warnings" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  sound.tick();
                  setFilterSeverity(f.id);
                }}
                className={`flex-1 py-1 rounded-xl text-center transition-colors ${
                  filterSeverity === f.id
                    ? "bg-brand-violet text-white font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredIssues.map((issue) => {
            const isSelected = issue.id === selectedIssueId;
            return (
              <div
                key={issue.id}
                onClick={() => {
                  sound.tick();
                  setSelectedIssueId(issue.id);
                }}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "bg-brand-surface border-brand-violet shadow-lg shadow-brand-violet/15"
                    : "bg-brand-charcoal/60 hover:bg-brand-charcoal border-brand-border/70 hover:border-brand-border"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                        issue.severity === "Critical"
                          ? "bg-red-950/60 text-red-300 border-red-500/40"
                          : issue.severity === "Warning"
                          ? "bg-amber-950/60 text-amber-300 border-amber-500/40"
                          : "bg-blue-950/60 text-blue-300 border-blue-500/40"
                      }`}
                    >
                      {issue.severity}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {issue.conflictingPassages.map((p) => `Ch ${p.chapter}`).join(" vs ")}
                    </span>
                  </div>

                  {issue.status === "resolved" && (
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Reviewed
                    </span>
                  )}
                  {issue.status === "dismissed" && (
                    <span className="text-[10px] font-mono text-slate-500">Dismissed</span>
                  )}
                </div>

                <h2 className={`font-serif text-base font-medium ${isSelected ? "text-brand-champagne" : "text-white"}`}>
                  {issue.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {issue.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Issue Deep Dive */}
        <div className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-brand-border/60">
            <div>
              <div className="text-xs font-mono uppercase text-slate-400 mb-1">
                Conflicting Passages (Illustrative)
              </div>
              <h2 className="font-serif text-2xl text-white font-medium">
                {activeIssue.title}
              </h2>
            </div>
            <span
              className={`text-xs font-mono px-3 py-1 rounded-full border ${
                activeIssue.severity === "Critical"
                  ? "bg-red-950/60 text-red-300 border-red-500/40"
                  : "bg-amber-950/60 text-amber-300 border-amber-500/40"
              }`}
            >
              {activeIssue.severity}
            </span>
          </div>

          {/* Conflicting Passages Comparison */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Linked Passages
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeIssue.conflictingPassages.map((cp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-brand-champagne font-semibold">
                      Chapter 0{cp.chapter}
                    </span>
                    <span className="text-slate-500">{cp.context}</span>
                  </div>
                  <p className="font-serif italic text-xs text-slate-200 leading-relaxed border-l-2 border-brand-violet pl-3">
                    {cp.passage}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/30 text-xs text-slate-300 leading-relaxed space-y-1">
              <strong className="text-red-300 block font-mono text-[11px] uppercase">
                Why This Flagged:
              </strong>
              {activeIssue.explanation}
            </div>
          </div>

          {/* Possible Resolutions (Illustrative, Flag-Only) */}
          <div className="pt-4 border-t border-brand-border/60 space-y-4">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-brand-champagne">
                Possible resolutions (illustrative)
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Threadspark flags contradictions for you to review and edit in your own manuscript; it does not write prose.
              </p>
            </div>

            {activeIssue.status === "resolved" ? (
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-300 font-mono">
                  <CheckCircle2 className="w-4 h-4" /> Marked as Reviewed
                </div>
                <p className="font-sans leading-relaxed">{activeIssue.reviewedNote}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {activeIssue.suggestedFixes.map((fix, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-brand-surface/70 border border-white/5 text-xs text-slate-200 leading-relaxed"
                  >
                    {fix}
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              {activeIssue.status === "open" && (
                <button
                  onClick={() => handleMarkReviewed(activeIssue.id)}
                  className="px-4 py-2 rounded-xl bg-brand-violet/20 hover:bg-brand-violet text-brand-lavender hover:text-white border border-brand-violet/30 text-xs font-mono transition-colors"
                >
                  Mark Reviewed
                </button>
              )}
              {activeIssue.status !== "dismissed" && (
                <button
                  onClick={() => handleDismiss(activeIssue.id)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-brand-border transition-colors"
                >
                  Dismiss Flag
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
