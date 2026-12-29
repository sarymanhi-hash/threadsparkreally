"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  FileSearch,
  Sliders,
  GitGraph,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import { StudioTab } from "./StudioSidebar";
import { sound } from "@/lib/sound";

interface PresenterTourBarProps {
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function PresenterTourBar({
  activeTab,
  onSelectTab,
  isOpen,
  onClose,
}: PresenterTourBarProps) {
  const [isMuted, setIsMuted] = useState(false);

  const tourSteps: {
    tab: StudioTab;
    stepNumber: number;
    title: string;
    icon: any;
    summary: string;
    keyTakeaway: string;
  }[] = [
    {
      tab: "document-intelligence",
      stepNumber: 1,
      title: "Manuscript Ingestion",
      icon: FileSearch,
      summary:
        "Threadspark runs 8 structured extraction passes—isolating dialogue from narration, profiling character speech rhythms, and serializing a 24-event chronology.",
      keyTakeaway: "Structured parsing extracts story state, not just plain text tokens.",
    },
    {
      tab: "style-intelligence",
      stepNumber: 2,
      title: "Style Metrics",
      icon: Sliders,
      summary:
        "Explore vocabulary breakdown, sentence rhythm, and dialogue ratios across chapters. Basic style metrics work in the prototype today; per-author voice-drift flags are planned for later in 2027.",
      keyTakeaway: "Measures vocabulary, sentence length, and dialogue patterns.",
    },
    {
      tab: "knowledge-graph",
      stepNumber: 3,
      title: "Spatial Knowledge Graph",
      icon: GitGraph,
      summary:
        "Select any node—such as Marcus or Elena—to illuminate its direct connections across characters, locations, carried items, and events. Graph state is stored locally and persists across drafts.",
      keyTakeaway: "Relational graph topology tracks entities and connections across drafts.",
    },
    {
      tab: "continuity",
      stepNumber: 4,
      title: "Continuity Flags",
      icon: ShieldCheck,
      summary:
        "Review flagged contradictions such as Marcus's bronze seal between Chapters 4 and 7. Each flag links directly to the conflicting passages and leaves all prose editing to you.",
      keyTakeaway: "Flag-only continuity checks with passage links; never writes your prose.",
    },
  ];

  if (!isOpen) return null;

  const currentStepIdx = tourSteps.findIndex((s) => s.tab === activeTab);
  const safeStepIdx = currentStepIdx !== -1 ? currentStepIdx : 0;
  const currentStep = tourSteps[safeStepIdx];

  const handleNext = () => {
    sound.tick();
    const nextIdx = (safeStepIdx + 1) % tourSteps.length;
    onSelectTab(tourSteps[nextIdx].tab);
  };

  const handlePrev = () => {
    sound.tick();
    const prevIdx = (safeStepIdx - 1 + tourSteps.length) % tourSteps.length;
    onSelectTab(tourSteps[prevIdx].tab);
  };

  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    sound.setMuted(nextState);
    if (!nextState) sound.tick();
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-4xl bg-brand-charcoal/95 border border-brand-violet/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/80 p-4 transition-all animate-in slide-in-from-bottom-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Step indicator */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-violet text-white flex items-center justify-center font-mono font-bold text-xs shadow-md shadow-brand-violet/30">
            {currentStep.stepNumber}/4
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-brand-champagne">
                Product Feature Tour
              </span>
            </div>
            <div className="font-serif text-base font-medium text-white flex items-center gap-2">
              <currentStep.icon className="w-4 h-4 text-brand-lavender" />
              <span>{currentStep.title}</span>
            </div>
          </div>
        </div>

        {/* Center: Step jumping buttons */}
        <div className="hidden md:flex items-center gap-1">
          {tourSteps.map((step, idx) => {
            const isActive = step.tab === activeTab;
            return (
              <button
                key={step.tab}
                onClick={() => {
                  sound.tick();
                  onSelectTab(step.tab);
                }}
                className={`w-7 h-7 rounded-lg text-[11px] font-mono font-semibold transition-all ${
                  isActive
                    ? "bg-brand-violet text-white shadow-md shadow-brand-violet/30 scale-105"
                    : "bg-brand-dark/70 text-slate-400 hover:text-white hover:bg-brand-surface border border-white/5"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute UI Audio" : "Mute UI Audio"}
            title={isMuted ? "Unmute UI Audio" : "Mute UI Audio"}
            className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous tour step"
            className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
            title="Previous Tour Step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[44px] sm:min-h-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-violet hover:bg-purple-600 text-white text-xs font-mono font-semibold transition-all shadow-md shadow-brand-violet/25 whitespace-nowrap"
          >
            <span>Next Step</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Product Tour"
            className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors ml-1"
            title="Close Product Tour"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tour Explanation Box */}
      <div className="mt-3 pt-3 border-t border-brand-border/60 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
        <div className="md:col-span-8 p-3 rounded-xl bg-brand-dark/90 border border-brand-border/80 text-slate-300 font-sans leading-relaxed">
          <strong className="text-brand-champagne font-mono block text-[11px] mb-1">
            What This View Shows:
          </strong>
          {currentStep.summary}
        </div>
        <div className="md:col-span-4 p-3 rounded-xl bg-brand-violet/10 border border-brand-violet/30 text-brand-lavender font-mono text-[11px] flex flex-col justify-between">
          <strong className="text-white block">Key Author Benefit:</strong>
          <span className="mt-1">{currentStep.keyTakeaway}</span>
        </div>
      </div>
    </div>
  );
}

