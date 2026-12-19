"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/lib/utilities";
import type { NavItem } from "@/content/navigation";

interface HeaderProps {
  primary: NavItem[];
  more: NavItem[];
  cta: NavItem;
  name: string;
  email: string;
  linkedin: string;
  location: string;
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ primary, more, cta, name, email, linkedin, location }: HeaderProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMoreOpen(false);
    setMenuOpen(false);
  }

  // More menu: close on outside click and Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        moreRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: scroll lock, Escape, focus trap.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFirst = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    }, 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a, button"));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusFirst);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  // Pages that open on a dark cover keep an opaque bar so links stay legible.
  const darkCover = /^\/work\/[^/]+/.test(pathname);
  const solid = scrolled || menuOpen || darkCover;

  const moreActive = more.some((m) => isActive(pathname, m.href));
  const allMobile = [...primary, ...more];

  return (
    <header
      data-site-header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        // backdrop-filter would trap the fixed mobile menu, so it is off while the menu is open.
        menuOpen
          ? "bg-paper shadow-[0_1px_0_rgba(14,26,43,0.08)]"
          : solid
            ? "bg-paper/90 shadow-[0_1px_0_rgba(14,26,43,0.08)] backdrop-blur-md"
            : "bg-transparent",
      )}
    >
      <div className="container-editorial nav-in flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3 text-ink" aria-label={`${name}, home`}>
          <Monogram animate className="size-10 transition-colors group-hover:text-navy" title={`${name} monogram`} />
          <span className="hidden font-serif text-lg tracking-wide sm:inline xl:hidden 2xl:inline">{name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {primary.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "link-underline relative py-1 text-[0.8125rem] font-medium tracking-wide transition-colors",
                  active ? "text-navy" : "text-graphite hover:text-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="more-menu"
              onClick={() => setMoreOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1 py-1 text-[0.8125rem] font-medium tracking-wide transition-colors",
                moreActive || moreOpen ? "text-navy" : "text-graphite hover:text-navy",
              )}
            >
              More
              <ChevronDown className={cn("size-3.5 transition-transform duration-300", moreOpen && "rotate-180")} aria-hidden />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  id="more-menu"
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full right-0 mt-4 w-72 border border-line bg-paper p-2 shadow-[0_20px_40px_-24px_rgba(14,26,43,0.35)]"
                >
                  <ul>
                    {more.map((item) => {
                      const active = isActive(pathname, item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "group block px-4 py-3 transition-colors hover:bg-mist",
                              active && "bg-mist",
                            )}
                          >
                            <span className={cn("block font-serif text-xl", active ? "text-navy" : "text-ink")}>{item.label}</span>
                            {item.description && <span className="mt-0.5 block text-xs text-muted">{item.description}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={cta.href}
            aria-current={isActive(pathname, cta.href) ? "page" : undefined}
            className="hidden min-h-11 items-center border border-navy bg-navy px-5 text-[0.75rem] font-semibold tracking-[0.12em] text-paper uppercase transition-colors hover:bg-ink sm:inline-flex"
          >
            {cta.label}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="relative flex size-11 items-center justify-center lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden className={cn("absolute h-px w-6 bg-graphite transition-transform duration-500 ease-editorial", menuOpen ? "rotate-45" : "-translate-y-[4px]")} />
            <span aria-hidden className={cn("absolute h-px w-6 bg-graphite transition-transform duration-500 ease-editorial", menuOpen ? "-rotate-45" : "translate-y-[4px]")} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-x-0 top-[var(--header-h)] bottom-0 overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <div className="container-editorial flex min-h-full flex-col justify-between py-8">
              <nav aria-label="Mobile">
                <ul>
                  {allMobile.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduce ? 0 : 0.12 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="border-b border-brass/15"
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="flex items-baseline justify-between py-3.5"
                        >
                          <span className={cn("font-serif text-[clamp(1.9rem,8vw,2.75rem)] leading-none", active ? "text-brass italic" : "text-paper")}>
                            {item.label}
                          </span>
                          <span className="font-serif text-sm text-brass/70 italic">{String(i + 1).padStart(2, "0")}</span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-10 space-y-5">
                <Link
                  href={cta.href}
                  className="flex min-h-12 items-center justify-center bg-paper px-6 text-[0.8125rem] font-semibold tracking-[0.12em] text-ink uppercase"
                >
                  {cta.label} →
                </Link>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-brass">
                  <a href={`mailto:${email}`} className="link-underline">{email}</a>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">LinkedIn</a>
                  <span className="text-paper/70">{location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
