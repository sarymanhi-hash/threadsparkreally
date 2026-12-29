import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Scale } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "Plain-language terms for the Threadspark design partner program: you keep full ownership of your work, with deletion within 48 hours of request.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of service | Threadspark",
    description:
      "Plain-language terms for the Threadspark design partner program: author ownership, prototype disclaimers, and 48-hour deletion.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-border mb-6">
            <Scale className="w-3.5 h-3.5 text-brand-champagne" />
            <span className="text-xs font-mono uppercase tracking-widest text-brand-lavender">
              Legal &bull; Terms of Service
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white mb-6 leading-tight">
            Terms of Service
          </h1>

          <div className="text-xs font-mono text-slate-400 mb-8 pb-4 border-b border-brand-border flex flex-wrap items-center justify-between gap-2">
            <span>Effective Date: August 12, 2026 &bull; Last Updated: November 26, 2026</span>
            <span>Operator: {SITE_CONFIG.founder.name}, Sole Proprietor ({SITE_CONFIG.location})</span>
          </div>

          <div className="space-y-10 text-slate-300 text-sm leading-relaxed font-light">
            {/* 1. Overview */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">1. Overview and Program Scope</h2>
              <p>
                These Terms govern your access to and use of Threadspark, which I, {SITE_CONFIG.founder.name}, a sole proprietor based in {SITE_CONFIG.location}, operate (&ldquo;I,&rdquo; &ldquo;me,&rdquo; or &ldquo;Threadspark&rdquo;). Threadspark is currently an early prototype and active design partner program built for series authors and serial novelists.
              </p>
              <p>
                By applying for or participating in the design partner program, using the demo, or submitting manuscript materials, you agree to these Terms.
              </p>
            </section>

            {/* 2. Eligibility */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">2. Eligibility and Age Requirements</h2>
              <p>
                You must be at least 18 years of age (or the age of legal majority in your jurisdiction) to apply for the design partner program or use Threadspark. By accessing the service, you confirm that you meet this requirement and have the legal capacity to enter into these Terms.
              </p>
            </section>

            {/* 3. Ownership */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">3. Ownership</h2>
              <p>
                <strong className="text-white">You retain 100% ownership of your manuscripts, characters, worldbuilding lore, and all creative works.</strong> I claim no copyright or ownership in them. You give me a limited, non-exclusive, revocable permission to store, copy and process your materials only to provide Threadspark to you. It ends when your data is deleted. I will keep your unpublished work confidential and will not share it without your permission, except where the law requires it. I do not use your manuscripts to train or improve any model that anyone else can use. If I build a personal style model from your writing, it belongs to you.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-400 font-mono text-xs">
                <li>Manuscripts are not currently sent to any third-party model or service.</li>
                <li>Your manuscripts are processed solely to generate your private story bible, character dossiers, and continuity flags.</li>
              </ul>
            </section>

            {/* 4. Acceptable Use */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">4. Acceptable Use Policy</h2>
              <p>
                You agree to use Threadspark in compliance with applicable laws. Specifically, you agree that you will not:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-400 text-xs">
                <li>Upload manuscripts or materials that you do not own or hold the necessary intellectual property rights to process.</li>
                <li>Upload unlawful, harassing, defamatory, or malicious content.</li>
                <li>Attempt to probe, reverse engineer, decompile, or bypass the service or its isolation boundaries.</li>
                <li>Interfere with or disrupt the integrity, performance, or security of the service or other partners&apos; isolated environments.</li>
              </ul>
            </section>

            {/* 5. Design Partner Program & Pricing Notice */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">5. Design partner program and pricing</h2>
              <p>
                The design partner program is free for up to 30 authors. I plan to introduce a monthly subscription with a free trial for one book, and I will announce prices at least 30 days before the program ends. You can leave at any time, and your data is deleted within 48 hours of your request.
              </p>
            </section>

            {/* 6. Prototype Nature & Disclaimers */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">6. Prototype Nature &amp; Disclaimers</h2>
              <p>
                Threadspark is currently an early software prototype and may change. The service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express or implied.
              </p>
              <p>
                Threadspark does not guarantee that the software will detect every narrative discrepancy or that every flag represents a real error. Authors remain solely responsible for reviewing, editing, and publishing their literary works.
              </p>
            </section>

            {/* 7. Limitation of Liability */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">7. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, in no event shall Threadspark or its founder be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, creative data, or manuscripts resulting from your access to, use of, or inability to use the service.
              </p>
            </section>

            {/* 8. Changes to Terms */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">8. Changes to these Terms</h2>
              <p>
                I may revise these Terms as Threadspark evolves. If I make material changes, I will provide at least 30 days&apos; advance notice by updating the effective date on this page and notifying active design partners via email. Your continued use of Threadspark after the effective date constitutes acceptance of the updated Terms.
              </p>
            </section>

            {/* 9. Termination */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">9. Termination</h2>
              <p>
                You may terminate these Terms and your participation in the design partner program at any time by requesting deletion of your data. I reserve the right to suspend or terminate your access to the prototype at my discretion if you materially violate these Terms, providing written notice where practical.
              </p>
            </section>

            {/* 10. Governing Law */}
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-white font-medium">10. Governing Law</h2>
              <p>
                These Terms are governed by the laws of the State of California, and any dispute will be heard in the state or federal courts located in Sacramento County, California.
              </p>
            </section>

            {/* 11. Contact */}
            <section className="p-6 rounded-2xl bg-brand-charcoal/70 border border-brand-border space-y-2">
              <h2 className="font-serif text-xl text-white font-medium">11. Contact</h2>
              <div className="font-mono text-xs text-slate-300 space-y-1">
                <div>Sole Proprietor: {SITE_CONFIG.founder.name}</div>
                <div>Contact: <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-brand-champagne underline">{SITE_CONFIG.contactEmail}</a></div>
                <div>Location: {SITE_CONFIG.location}</div>
              </div>
            </section>
          </div>

          <div className="pt-12 border-t border-brand-border/60 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/privacy" className="text-xs font-mono text-brand-champagne hover:underline">
              &rarr; Review Privacy Policy &amp; Data Commitments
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
