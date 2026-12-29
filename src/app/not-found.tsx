import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookOpen, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested Threadspark page could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-void text-slate-100 flex flex-col selection:bg-brand-violet/30 selection:text-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 pt-32 pb-24">
        <div className="max-w-lg w-full text-center space-y-6 glass-panel p-8 sm:p-10 rounded-3xl border border-white/10">
          <div className="text-xs font-mono uppercase tracking-widest text-brand-champagne">
            404 &bull; Page not found
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-white">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            The link may be out of date or mistyped. You can return to the Threadspark home page or inspect the sample demo.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-violet hover:bg-purple-600 text-white text-xs font-mono font-medium transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return home</span>
            </Link>
            <Link
              href="/studio"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full glass-panel hover:bg-white/10 text-slate-200 hover:text-white text-xs font-mono font-medium border border-white/10 transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-champagne" />
              <span>Demo</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
