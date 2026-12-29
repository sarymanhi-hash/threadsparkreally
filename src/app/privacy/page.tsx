import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Threadspark handles your manuscripts: local encrypted processing today, no third-party model sharing, export anytime, and deletion within 48 hours.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy policy | Threadspark",
    description:
      "How Threadspark handles your manuscripts: local encrypted processing today, no third-party model sharing, export anytime, and deletion within 48 hours.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="max-w-4xl mx-auto px-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-border mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-brand-lavender">
              Privacy Policy &amp; Data Commitments
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white mb-6 leading-tight">
            Privacy Policy
          </h1>

          <div className="text-xs font-mono text-slate-400 mb-8 pb-4 border-b border-brand-border flex flex-wrap items-center justify-between gap-2">
            <span>Effective Date: August 12, 2026 &bull; Last Updated: December 14, 2026</span>
            <span>Operator: {SITE_CONFIG.founder.name}, Sole Proprietor ({SITE_CONFIG.location})</span>
          </div>

          <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed mb-12">
            For fiction authors, an unpublished manuscript is irreplaceable creative work. Here is my privacy policy and data governance commitment.
          </p>

          <div className="space-y-12 text-sm text-slate-300 leading-relaxed font-light">
            {/* 1. Who is responsible */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">1. Operator and Contact</h2>
              <p>
                I&apos;m {SITE_CONFIG.founder.name}, a sole proprietor based in {SITE_CONFIG.location}, and I operate Threadspark. For privacy questions, or to request access, correction, export or deletion of your data, email{" "}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>

            {/* 2. Where your files are kept */}
            <section className="p-8 rounded-3xl bg-brand-charcoal/70 border border-brand-violet/40 space-y-4">
              <h2 className="font-serif text-2xl text-white font-medium">
                2. Where your files are kept
              </h2>
              <p className="text-slate-200 leading-relaxed">
                During the design partner program, you send manuscripts through a private, encrypted upload link (TLS 1.3) that I provide. Your files are kept on dedicated computers that I manage, in an encrypted, separate space for each partner, with encrypted backups stored on locally owned secure servers. Files are encrypted in transit (TLS 1.3) and on disk, I hold the encryption keys, and partner spaces are never mixed. The language models that propose your story bible run on these same computers. Your text is not sent to any third-party model provider or API. During 2027 I plan to move to a private hosted environment, again with a separate space for each partner. I will tell partners before this happens and update this policy first.
              </p>
            </section>

            {/* 3. Who can see your files */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">3. Who can see your files</h2>
              <p>
                During the program I set up each partner&apos;s first import myself, so I can see your manuscript files. I do not share them with anyone.
              </p>
            </section>

            {/* 4. What I Collect and Logs */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-white font-medium">4. Information Collected and Logs</h2>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-brand-dark/80 border border-brand-border">
                  <strong className="text-white font-mono block mb-1">A. Partner Information</strong>
                  <span>Your name, email address, series genre, volume count, and current continuity workflow submitted through the design partner application form. Used solely to manage program communications and onboarding.</span>
                </div>
                <div className="p-4 rounded-xl bg-brand-dark/80 border border-brand-border">
                  <strong className="text-white font-mono block mb-1">B. Manuscript &amp; Lore Files</strong>
                  <span>Manuscript files and notes submitted for continuity processing. Used strictly to extract character dossiers, story-state timelines, and continuity flags.</span>
                </div>
                <div className="p-4 rounded-xl bg-brand-dark/80 border border-brand-border">
                  <strong className="text-white font-mono block mb-1">C. Logs</strong>
                  <span>I log only technical counts, such as words processed and run time. Manuscript text is never included in logs.</span>
                </div>
              </div>
            </section>

            {/* 5. Training */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">5. Training</h2>
              <p>
                I do not use your manuscripts to train or improve any model that anyone else can use. If I ever offer a personal style model, it would be trained only on your own work, only with your permission, and it would belong to you.
              </p>
            </section>

            {/* 6. Cookies & Local Storage */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">6. Cookies and Local Storage</h2>
              <p>
                <strong className="text-white">I do not use advertising, marketing, or tracking cookies.</strong> I do not load third-party ad networks, tracking pixels, or cross-site profiling scripts.
              </p>
              <p>
                Browser storage (such as <code className="text-brand-lavender text-xs">localStorage</code>) is used strictly for essential client-side state, such as remembering your active tab or preferences in the interactive demo. This state remains on your device and is not transmitted to advertising networks.
              </p>
            </section>

            {/* 7. Data Retention, Export, and Deletion */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">7. How Long I Keep Data, Export, and Deletion</h2>
              <p>
                <strong className="text-white">Retention Period:</strong> Your manuscripts and extracted story bibles are retained only for the active duration of the design partner program to check continuity across drafts, or until you request deletion.
              </p>
              <p>
                <strong className="text-white">Export and deletion:</strong> You can export your story bible and graph at any time as JSON or Markdown. To delete your data, email me at <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">{SITE_CONFIG.contactEmail}</a> with the subject &ldquo;Data Deletion Request&rdquo;. I delete your manuscripts, story bible, embeddings, logs, and any backups within 48 hours.
              </p>
            </section>

            {/* 8. Your rights */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">8. Your rights</h2>
              <p>
                Wherever you live, you can ask me to export, correct, or delete your data by emailing me at <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">{SITE_CONFIG.contactEmail}</a>.
              </p>
            </section>

            {/* Contact */}
            <section className="p-6 rounded-2xl bg-brand-charcoal/70 border border-brand-border space-y-2">
              <h2 className="font-serif text-xl text-white font-medium">9. Contact</h2>
              <div className="font-mono text-xs text-slate-300 space-y-1">
                <div>Sole Proprietor: {SITE_CONFIG.founder.name}</div>
                <div>Contact: <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">{SITE_CONFIG.contactEmail}</a></div>
                <div>Location: {SITE_CONFIG.location}</div>
              </div>
            </section>
          </div>

          <div className="pt-12 border-t border-brand-border/60 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/terms" className="text-xs font-mono text-brand-champagne hover:underline">
              &rarr; Review Terms of Service
            </Link>
            <Link href="/" className="text-xs font-mono text-slate-400 hover:text-white transition-colors">
              &larr; Return to Homepage
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
