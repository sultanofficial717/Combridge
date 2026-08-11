"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 inline-flex items-center gap-2 text-xs font-mono text-slate-400">
      <Link href="/" className="flex items-center gap-1 hover:text-[#b7ff33] transition-colors">
        <Home className="w-3.5 h-3.5 text-[#b7ff33]" />
        <span>Home</span>
      </Link>
      {items.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-2">
          <ChevronRight className="w-3 h-3 text-slate-600" />
          {item.href ? (
            <Link href={item.href} className="hover:text-[#b7ff33] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#b7ff33] font-semibold">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
