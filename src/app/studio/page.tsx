"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { StudioSidebar, StudioTab } from "@/components/studio/StudioSidebar";
import { StudioHeader } from "@/components/studio/StudioHeader";
import { PresenterTourBar } from "@/components/studio/PresenterTourBar";
import { CommandPalette } from "@/components/CommandPalette";
import { BetaApplicationModal } from "@/components/BetaApplicationModal";
import { Sparkles, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

// Views
import { OverviewView } from "@/components/studio/views/OverviewView";
import { DocumentIntelligenceView } from "@/components/studio/views/DocumentIntelligenceView";
import { StyleIntelligenceView } from "@/components/studio/views/StyleIntelligenceView";
import { CharacterIntelligenceView } from "@/components/studio/views/CharacterIntelligenceView";
import { KnowledgeGraphView } from "@/components/studio/views/KnowledgeGraphView";
import { ContinuityView } from "@/components/studio/views/ContinuityView";
import { SettingsView } from "@/components/studio/views/SettingsView";

function StudioContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<StudioTab>("overview");
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isPresenterTourOpen, setIsPresenterTourOpen] = useState(false);
  const [betaOpen, setBetaOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Sync tab with URL query parameter if provided
  useEffect(() => {
    const tabParam = searchParams.get("tab") as StudioTab;
    if (tabParam && [
      "overview",
      "document-intelligence",
      "style-intelligence",
      "characters",
      "knowledge-graph",
      "continuity",
      "settings",
    ].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleResetDemo = () => {
    setActiveTab("overview");
    setResetKey((prev) => prev + 1);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewView key={`ov-${resetKey}`} onNavigateTab={setActiveTab} />;
      case "document-intelligence":
        return <DocumentIntelligenceView key={`doc-${resetKey}`} />;
      case "style-intelligence":
        return <StyleIntelligenceView key={`sty-${resetKey}`} />;
      case "characters":
        return <CharacterIntelligenceView key={`char-${resetKey}`} />;
      case "knowledge-graph":
        return <KnowledgeGraphView key={`kg-${resetKey}`} />;
      case "continuity":
        return <ContinuityView key={`cnt-${resetKey}`} />;
      case "settings":
        return <SettingsView key={`set-${resetKey}`} />;
      default:
        return <OverviewView onNavigateTab={setActiveTab} />;
    }
  };

  return (
    <div
      className={`min-h-screen bg-brand-void text-slate-100 flex overflow-hidden ${
        isPresentationMode ? "presentation-mode" : ""
      }`}
    >
      <CommandPalette />

      {/* 1. Left Navigation Sidebar */}
      <StudioSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isPresentationMode={isPresentationMode}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Main Central Application Shell */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Interactive Sample Manuscript Notice Banner */}
        <div className="bg-gradient-to-r from-brand-violet/20 via-brand-surface to-brand-charcoal px-4 py-2.5 border-b border-brand-violet/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono select-none flex-shrink-0 z-30">
          <div className="flex items-start sm:items-center gap-2 text-slate-300 min-w-0 flex-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0 mt-1.5 sm:mt-0" />
            <div className="min-w-0 whitespace-normal break-words leading-snug">
              <span className="text-white font-medium">Preview using a sample story written for this demo:</span>{" "}
              <span className="text-slate-300 hidden md:inline">
                <em>{SITE_CONFIG.demoManuscript.title}</em> ({SITE_CONFIG.demoManuscript.wordCount} words &bull; {SITE_CONFIG.demoManuscript.chapters} chapters &bull; {SITE_CONFIG.demoManuscript.characters} character dossiers).
              </span>
            </div>
          </div>
          <button
            onClick={() => setBetaOpen(true)}
            className="sm:ml-3 min-h-[44px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 rounded-full bg-brand-violet hover:bg-purple-600 text-white text-[11px] font-medium transition-all inline-flex items-center justify-center gap-1.5 flex-shrink-0 whitespace-nowrap shadow-sm self-start sm:self-center"
          >
            <UserCheck className="w-3 h-3 text-brand-champagne" />
            <span>Join the design partner program</span>
          </button>
        </div>

        {/* Top Header */}
        <StudioHeader
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          isPresentationMode={isPresentationMode}
          onTogglePresentationMode={() => setIsPresentationMode(!isPresentationMode)}
          onResetDemo={handleResetDemo}
          onStartPresenterTour={() => {
            setActiveTab("document-intelligence");
            setIsPresenterTourOpen(true);
          }}
          isMobileSidebarOpen={isMobileSidebarOpen}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        {/* Center Workspace View Scroll Area */}
        <main className="flex-1 overflow-y-auto bg-brand-void/90 relative pb-20">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-brand-violet/5 blur-[120px] pointer-events-none rounded-full" />
          {renderActiveView()}
        </main>
      </div>

      {/* Guided Feature Tour Overlay Dock */}
      <PresenterTourBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={isPresenterTourOpen}
        onClose={() => setIsPresenterTourOpen(false)}
      />

      <BetaApplicationModal isOpen={betaOpen} onClose={() => setBetaOpen(false)} />
    </div>
  );
}

export default function StudioPage() {
  return (
    <>
      {/* Search Crawler and Non-JavaScript Accessible Summary */}
      <noscript>
        <div className="p-8 max-w-4xl mx-auto bg-slate-900 text-slate-100 font-sans space-y-6">
          <h1 className="text-3xl font-serif">Threadspark &mdash; Interactive Demo</h1>
          <p className="text-base text-slate-300">
            Threadspark reads your manuscripts, proposes a story bible you confirm, and flags continuity contradictions with links to the passages involved. The demo is preloaded with the sample manuscript of <em>The Glass Meridian</em> (36,420 words, 8 chapters).
          </p>
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-purple-300">What the demo shows:</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-300">
              <li><strong>Manuscript Ingestion:</strong> Splitting chapters into scenes and proposing characters, items, and events.</li>
              <li><strong>Basic Style Metrics:</strong> Vocabulary, sentence length, and dialogue pattern metrics.</li>
              <li><strong>Character Dossiers &amp; Secrets:</strong> 8 character profiles tracking who knows what, alliances, and carried items.</li>
              <li><strong>Story Relationship Graph:</strong> Connections across characters, locations, carried items, and events.</li>
              <li><strong>Continuity Checks:</strong> Flags for physical contradictions (lost seal reappearance, ignored forearm fracture) with links to conflicting passages.</li>
            </ul>
          </div>
          <p className="text-sm text-slate-400">
            To apply for the {SITE_CONFIG.designPartnerCohort.totalSpots}-author design partner program, use the Join the design partner program button on the site. Questions? Contact {SITE_CONFIG.contactEmail}.
          </p>
        </div>
      </noscript>

      <Suspense
        fallback={
          <div className="min-h-screen bg-brand-void text-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-brand-violet/20 border border-brand-violet/40 text-brand-champagne flex items-center justify-center animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-2xl text-white font-medium">Threadspark Demo</h1>
            <p className="text-sm text-slate-400 max-w-md">
              Loading the interactive demo preloaded with <em>The Glass Meridian</em> (36,420 words, 8 chapters)...
            </p>
            <div className="text-xs font-mono text-brand-lavender/60">Loading sample story-state data...</div>
          </div>
        }
      >
        <StudioContent />
      </Suspense>
    </>
  );
}
