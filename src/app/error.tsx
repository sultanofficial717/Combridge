"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#0a0a0c] text-white px-4">
      <div className="max-w-md text-center space-y-4">
        <span className="sap-badge">System Error</span>
        <h1 className="font-display text-4xl font-bold tracking-tight">This page didn't load.</h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Try refreshing the page, or navigate back to the home page.
        </p>
        <div className="pt-4 flex justify-center gap-3">
          <button
            onClick={reset}
            className="sap-btn-lime text-xs px-6 py-3 font-bold"
          >
            Try Again
          </button>
          <Link href="/" className="sap-btn-dark text-xs px-6 py-3 font-semibold">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}