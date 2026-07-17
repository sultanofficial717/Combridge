"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Something broke</p>
        <h1 className="mt-4 font-display text-4xl">This page didn't load.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Try refreshing, or head back home.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={reset}
            className="rounded-full bg-ember px-5 py-2.5 text-sm text-primary-foreground"
          >
            Try again
          </button>
          <Link href="/" className="rounded-full border border-border px-5 py-2.5 text-sm">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}