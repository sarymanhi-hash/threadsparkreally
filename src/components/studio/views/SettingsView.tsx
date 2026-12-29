"use client";

import { useState } from "react";
import {
  Settings,
  ShieldCheck,
  Database,
  Lock,
  Download,
  Trash2,
  Cpu,
  CheckCircle2,
  HardDrive,
  RefreshCw,
} from "lucide-react";
import { GLASS_MERIDIAN_DATA } from "@/data/glassMeridian";

export function SettingsView() {
  const [localVaultActive, setLocalVaultActive] = useState(true);
  const [zeroTrainingPledge, setZeroTrainingPledge] = useState(true);
  const [autoRescan, setAutoRescan] = useState(true);
  const [exportedFormat, setExportedFormat] = useState<"json" | "md" | null>(null);

  const handleExportData = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(GLASS_MERIDIAN_DATA, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "the_glass_meridian_threadspark_lore.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setExportedFormat("json");
    setTimeout(() => setExportedFormat(null), 3000);
  };

  const handleExportMarkdown = () => {
    const mdLines = [
      `# ${GLASS_MERIDIAN_DATA.meta.title} — Story Bible`,
      ``,
      `- **Author:** ${GLASS_MERIDIAN_DATA.meta.author}`,
      `- **Genre:** ${GLASS_MERIDIAN_DATA.meta.genre}`,
      `- **Word Count:** ${GLASS_MERIDIAN_DATA.meta.wordCount.toLocaleString()} words (${GLASS_MERIDIAN_DATA.meta.chapterCount} chapters)`,
      ``,
      `## Synopsis`,
      GLASS_MERIDIAN_DATA.overview.synopsis,
      ``,
      `## Characters (${GLASS_MERIDIAN_DATA.characters.length})`,
      ...GLASS_MERIDIAN_DATA.characters.flatMap((c) => [
        `### ${c.name} (${c.faction})`,
        `**Role:** ${c.role}`,
        ``,
        c.description,
        ``,
      ]),
      `## Continuity Flags (${GLASS_MERIDIAN_DATA.continuityIssues.length})`,
      ...GLASS_MERIDIAN_DATA.continuityIssues.flatMap((issue) => [
        `### [${issue.severity}] ${issue.title}`,
        issue.description,
        ``,
      ]),
    ].join("\n");

    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(mdLines);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "the_glass_meridian_story_bible.md");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setExportedFormat("md");
    setTimeout(() => setExportedFormat(null), 3000);
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Top Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/20 border border-brand-violet/40 text-brand-lavender text-xs font-mono">
              <Settings className="w-3.5 h-3.5" />
              <span>Project Configuration &amp; Privacy</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              Project Vault Preferences
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Manage your local encrypted storage, privacy preferences, and JSON/Markdown story bible export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={handleExportData}
              className="min-h-[44px] sm:min-h-0 px-5 py-2.5 rounded-full bg-brand-violet hover:bg-purple-600 text-white text-xs font-mono font-medium transition-all shadow-lg shadow-brand-violet/25 flex items-center gap-2 whitespace-nowrap"
            >
              {exportedFormat === "json" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
              <span>{exportedFormat === "json" ? "Exported (.json)" : "Export JSON (.json)"}</span>
            </button>
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="min-h-[44px] sm:min-h-0 px-5 py-2.5 rounded-full bg-brand-surface hover:bg-white/10 text-slate-200 hover:text-white border border-brand-border text-xs font-mono font-medium transition-all flex items-center gap-2 whitespace-nowrap"
            >
              {exportedFormat === "md" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4 text-brand-champagne" />}
              <span>{exportedFormat === "md" ? "Exported (.md)" : "Export Markdown (.md)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Privacy & Ownership */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 pb-4 border-b border-brand-border">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="font-serif text-xl text-white font-medium">
              Data Ownership &amp; Privacy
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border flex items-center justify-between">
              <div className="space-y-1 pr-4">
                <div className="text-sm font-medium text-white">Local Encrypted Storage</div>
                <div className="text-xs text-slate-400">
                  Files and story bible records stay in an encrypted, separate space on local computers.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={localVaultActive}
                aria-label="Local Encrypted Storage"
                onClick={() => setLocalVaultActive(!localVaultActive)}
                className="min-h-[44px] min-w-[48px] inline-flex items-center justify-center flex-shrink-0"
              >
                <span
                  className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center ${
                    localVaultActive ? "bg-emerald-500" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      localVaultActive ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-brand-dark/90 border border-brand-border flex items-center justify-between">
              <div className="space-y-1 pr-4">
                <div className="text-sm font-medium text-white">No Third-Party Training</div>
                <div className="text-xs text-slate-400">
                  Manuscripts are never fed back into public foundation models.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={zeroTrainingPledge}
                aria-label="No Third-Party Training"
                onClick={() => setZeroTrainingPledge(!zeroTrainingPledge)}
                className="min-h-[44px] min-w-[48px] inline-flex items-center justify-center flex-shrink-0"
              >
                <span
                  className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center ${
                    zeroTrainingPledge ? "bg-brand-violet" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      zeroTrainingPledge ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Sample Manuscript Summary */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 pb-4 border-b border-brand-border">
            <HardDrive className="w-5 h-5 text-brand-champagne" />
            <h2 className="font-serif text-xl text-white font-medium">
              Sample Manuscript Summary
            </h2>
          </div>

          <div className="space-y-3 font-mono text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-brand-dark/80 border border-brand-border flex justify-between">
              <span>Sample Word Count:</span>
              <span className="text-brand-champagne">36,420 words</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-dark/80 border border-brand-border flex justify-between">
              <span>Chapters Loaded:</span>
              <span className="text-white">8 Chapters</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-dark/80 border border-brand-border flex justify-between">
              <span>Character Dossiers:</span>
              <span className="text-white">8 Profiles</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-dark/80 border border-brand-border flex justify-between">
              <span>Timeline Events:</span>
              <span className="text-emerald-400">24 Events</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

