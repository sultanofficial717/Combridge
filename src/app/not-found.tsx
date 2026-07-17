import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-display text-7xl">Not found.</h1>
        <p className="mt-4 text-muted-foreground">
          The page you're looking for has drifted off the map.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-ember px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          Back home →
        </Link>
      </div>
    </div>
  );
}