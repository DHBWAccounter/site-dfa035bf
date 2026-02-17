"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1F1F1F] py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        {/* Back to Top */}
        <div className="flex justify-center mb-6">
          <button
            onClick={scrollToTop}
            className="text-white/60 hover:text-white text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            Back to Top
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex justify-center items-center gap-6 flex-wrap">
          <Link
            href="/privacy"
            className="text-white/60 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-white/60 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            Terms and Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}
