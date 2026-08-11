import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#0a0a0c] text-white px-4">
      <div className="max-w-md text-center space-y-4">
        <span className="sap-badge">404 Error</span>
        <h1 className="font-display text-7xl font-bold tracking-tight">Page Not Found</h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="sap-btn-lime inline-flex items-center gap-2 text-sm px-6 py-3 font-bold"
          >
            <span>Back to Home</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}