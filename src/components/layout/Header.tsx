import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { HiOutlineBars3, HiOutlineXMark, HiOutlinePhone } from "react-icons/hi2";
import { NAV } from "@/constants/site";
import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-white border-b border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label={COMPANY.name}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-sm shadow-[var(--shadow-elegant)] transition-transform group-hover:scale-105">
            S
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold text-neutral-900">Samrik Solutions</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">BPO Solutions</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors rounded-md",
                  active ? "text-primary" : "text-ink-muted hover:text-ink",
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute left-3.5 right-3.5 -bottom-px h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={COMPANY.phoneHref}
            className="hidden xl:flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-primary transition-colors"
          >
            <HiOutlinePhone className="h-4 w-4" />
            {COMPANY.phone}
          </a>
          <Link
            to="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-[var(--primary-hover)] hover:shadow-[var(--shadow-elegant)]"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-surface"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiOutlineXMark className="h-6 w-6" /> : <HiOutlineBars3 className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "px-3 py-2.5 rounded-md text-sm font-medium",
                  pathname === item.to ? "bg-accent text-primary" : "text-ink-muted hover:bg-surface",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
