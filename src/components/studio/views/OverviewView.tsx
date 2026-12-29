"use client";

import {
  Activity,
  BookOpen,
  Users,
  MapPin,
  Clock,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { GLASS_MERIDIAN_DATA } from "@/data/glassMeridian";
import { StudioTab } from "../StudioSidebar";

interface OverviewViewProps {
  onNavigateTab: (tab: StudioTab) => void;
}

export function OverviewView({ onNavigateTab }: OverviewViewProps) {
  const meta = GLASS_MERIDIAN_DATA.meta;
  const overview = GLASS_MERIDIAN_DATA.overview;

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Top Banner Card */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[450px] h-[300px] bg-brand-violet/10 blur-[90px] pointer-events-none rounded-full" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-brand-violet/20 border border-brand-violet/40 text-brand-lavender whitespace-nowrap">
                Sample Manuscript
              </span>
              <span className="text-xs font-mono text-slate-400">
                {meta.genre}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              {meta.title}
            </h1>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              {overview.synopsis}
            </p>
          </div>

          <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 p-4 rounded-2xl bg-brand-dark/90 border border-brand-border/80 flex-shrink-0">
            <div className="text-left lg:text-right">
              <div className="text-[10px] font-mono uppercase text-slate-400">Continuity Checks</div>
              <div className="font-serif text-2xl font-semibold text-brand-champagne">
                {GLASS_MERIDIAN_DATA.continuityIssues.length} Flags
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("continuity")}
              className="min-h-[44px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-mono flex items-center gap-1.5 transition-colors whitespace-nowrap flex-shrink-0"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Inspect Flags</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Statistics Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-1">
          <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-brand-violet" />
            <span>WORD COUNT</span>
          </div>
          <div className="font-serif text-2xl text-white font-medium">
            {meta.wordCount.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">8 Chapters</div>
        </div>

        <div className="p-4 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-1">
          <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-brand-lavender" />
            <span>CHARACTERS</span>
          </div>
          <div className="font-serif text-2xl text-white font-medium">
            {GLASS_MERIDIAN_DATA.characters.length}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">Confirmed Dossiers</div>
        </div>

        <div className="p-4 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-1">
          <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>LOCATIONS</span>
          </div>
          <div className="font-serif text-2xl text-white font-medium">
            {GLASS_MERIDIAN_DATA.locations.length}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">Tracked Places</div>
        </div>

        <div className="p-4 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-1">
          <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>TIMELINE</span>
          </div>
          <div className="font-serif text-2xl text-white font-medium">
            {GLASS_MERIDIAN_DATA.storyEvents.length}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">Story Events</div>
        </div>

        <div className="p-4 rounded-2xl bg-brand-charcoal/80 border border-brand-border space-y-1">
          <div className="text-slate-400 text-xs font-mono flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-brand-champagne" />
            <span>AVG SENTENCE</span>
          </div>
          <div className="font-serif text-2xl text-white font-medium">
            {GLASS_MERIDIAN_DATA.styleAnalysis.averageSentenceLength}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">Words / Sentence</div>
        </div>
      </div>

      {/* Middle Section: Confirmed Story Bible & Flagged Contradictions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-brand-border">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h2 className="font-serif text-lg text-white font-medium">
                Confirmed Story Bible
              </h2>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">Working</span>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => onNavigateTab("characters")}
              className="w-full text-left p-4 rounded-xl bg-brand-dark/80 hover:bg-brand-dark border border-brand-border space-y-1 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white font-serif text-sm">
                  {GLASS_MERIDIAN_DATA.characters.length} Character Dossiers
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tracks roles, factions, relationships, and chapter appearances across all 8 chapters.
              </p>
            </button>

            <button
              onClick={() => onNavigateTab("knowledge-graph")}
              className="w-full text-left p-4 rounded-xl bg-brand-dark/80 hover:bg-brand-dark border border-brand-border space-y-1 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white font-serif text-sm">
                  Story Relationship Map
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Browse connections between characters, locations, carried items, and timeline events.
              </p>
            </button>

            <button
              onClick={() => onNavigateTab("style-intelligence")}
              className="w-full text-left p-4 rounded-xl bg-brand-dark/80 hover:bg-brand-dark border border-brand-border space-y-1 transition-colors"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white font-serif text-sm">
                  Basic Writing Style Stats
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Measures average sentence length ({GLASS_MERIDIAN_DATA.styleAnalysis.averageSentenceLength} words) and dialogue ratio ({GLASS_MERIDIAN_DATA.styleAnalysis.dialogueToNarrationRatio}% dialogue).
              </p>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-300" />
              <h2 className="font-serif text-lg text-white font-medium">
                Flagged Contradictions
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {GLASS_MERIDIAN_DATA.continuityIssues.length} Flags
            </span>
          </div>

          <div className="space-y-3">
            {GLASS_MERIDIAN_DATA.continuityIssues.map((issue) => (
              <button
                key={issue.id}
                onClick={() => onNavigateTab("continuity")}
                className="w-full text-left p-3.5 rounded-xl bg-brand-dark/80 hover:bg-brand-surface border border-brand-border cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-champagne">{issue.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2">
                  {issue.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

