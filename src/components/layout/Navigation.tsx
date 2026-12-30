"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand, nav } from "@/lib/data";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPopState = () => setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#3B78BF]/55 bg-[#070B19]/92 shadow-[0_1px_18px_rgba(86,216,255,0.16)] backdrop-blur-xl">
      <div className="mx-auto flex h-[60px] max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
        {/* Left Terminal Brand + Subtitle */}
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-sm font-bold tracking-[0.14em] text-[#FDE073] drop-shadow-[0_0_12px_rgba(253,224,115,0.38)] transition hover:text-[#FFF0A8] sm:text-[15px]"
          >
            <span className="text-[#FDE073]/90 transition-transform group-hover:translate-x-0.5">
              &gt;
            </span>
            <span className="pixel-title tracking-[0.08em]">{brand.id}</span>
          </Link>

          <span
            className="hidden h-4 w-px shrink-0 bg-[#647AA6]/40 lg:block"
            aria-hidden="true"
          />

          <span className="hidden truncate font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#8E9BB8] lg:inline">
            {brand.subtitle}
          </span>
        </div>

        {/* Right Primary Navigation */}
        <nav
          className="hidden shrink-0 items-center gap-1.5 md:flex lg:gap-2.5"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[6px] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.13em] transition-all lg:px-3.5 lg:text-xs ${
                  active
                    ? "border border-[#56D8FF]/85 bg-[#0C233F]/75 text-[#56D8FF] shadow-[0_0_14px_rgba(86,216,255,0.28),inset_0_0_10px_rgba(86,216,255,0.12)]"
                    : "border border-transparent text-[#CBD5EA] hover:border-[#56D8FF]/35 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#56D8FF]/35 bg-[#0D1630]/80 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition hover:border-cyan md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={15} /> : <Menu size={15} />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open ? (
        <nav
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#070B18]/96 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E9BB8]">
            {brand.subtitle}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md border px-3.5 py-2.5 font-mono text-xs tracking-[0.14em] ${
                    active
                      ? "border-[#56D8FF] bg-[#0C233F]/80 text-[#56D8FF]"
                      : "border-white/10 bg-white/5 text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
