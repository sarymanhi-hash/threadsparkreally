"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-brand-border/40 bg-brand-void py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-8">
        {/* Top Row: Brand + Identical Nav Links (SW-01) */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-brand-border/40">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-violet to-purple-900/60 p-[1px] shadow-md shadow-brand-violet/20">
              <div className="w-full h-full bg-brand-void rounded-[7px] flex items-center justify-center">
                <span className="font-serif text-base font-bold text-brand-champagne">T</span>
              </div>
            </div>
            <span className="font-serif text-xl tracking-widest uppercase text-slate-100 font-medium">Threadspark</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-slate-300">
            <Link href="/" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              Home
            </Link>
            <Link href="/platform" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              How it works
            </Link>
            <Link href="/use-cases" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              Who it&rsquo;s for
            </Link>
            <Link href="/about" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              About
            </Link>
            <Link href="/studio" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              Demo
            </Link>
          </nav>
        </div>

        {/* Bottom Row: SW-02 Single-line Identity + LinkedIn + Privacy + Terms */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <p className="font-sans text-sm text-slate-300">
            Threadspark is an independent, self-funded software business founded in July 2025 and run by Dominique Laws, a sole proprietor in Sacramento, California.
          </p>

          <div className="flex items-center gap-3 sm:gap-4 whitespace-nowrap flex-shrink-0">
            {SITE_CONFIG.founder.linkedIn && (
              <>
                <a
                  href={SITE_CONFIG.founder.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center text-brand-lavender hover:underline"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <Link href="/privacy" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              Privacy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/terms" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-brand-champagne transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
