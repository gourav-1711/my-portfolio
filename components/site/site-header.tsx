"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE, SITE_NAV } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-[#0b0b0a]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="site-container flex h-20 items-center justify-between md:h-24">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#ece9e2] text-sm font-bold text-[#0d0d0c] transition-colors duration-300 group-hover:bg-[#b88a3e] group-hover:text-[#0d0d0c]">
              G
            </span>
            <span className="font-display text-base font-bold uppercase leading-none tracking-tight text-[#f3f0e8] md:text-lg">
              Gaurav
              <span className="hidden sm:inline"> Dadhich</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {SITE_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "site-label relative py-1 text-[#f3f0e8]/60 transition-colors hover:text-[#f3f0e8]",
                  isActive(item.href) && "text-[#f3f0e8]",
                )}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute -bottom-0.5 left-0 h-px w-full bg-[#b88a3e]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-[#ece9e2] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0d0d0c] transition-colors hover:bg-[#b88a3e] hover:text-[#0d0d0c] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex size-10 items-center justify-center rounded-full border border-white/15 text-[#f3f0e8] transition-colors hover:bg-[#ece9e2] hover:text-[#0d0d0c] lg:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="site-dark fixed inset-0 z-[80] flex min-h-screen flex-col overflow-y-auto bg-[#0b0b0a] text-[#f3f0e8]"
          >
            <div className="site-container flex h-20 items-center justify-between md:h-24">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#ece9e2] text-sm font-bold text-[#0d0d0c]">
                  G
                </span>
                <span className="font-display text-base font-bold uppercase tracking-tight md:text-lg">
                  Gaurav Dadhich
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav className="site-container flex flex-1 flex-col justify-center py-10">
              {SITE_NAV.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/10"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="site-label text-[#c9a15a]">
                        0{index + 1}
                      </span>
                      <span className="site-display text-5xl transition-colors group-hover:text-[#c9a15a] sm:text-6xl">
                        {item.name}
                      </span>
                    </span>
                    <ArrowUpRight className="size-6 opacity-50 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="site-container flex flex-col gap-4 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${SITE.email}`}
                className="text-sm text-[#a7a296] transition-colors hover:text-[#f3f0e8]"
              >
                {SITE.email}
              </a>
              <div className="flex gap-5">
                <a
                  href="https://github.com/gourav-1711"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-label text-[#f3f0e8]/70 hover:text-[#f3f0e8]"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/gaurav-dadhich-92a571353/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-label text-[#f3f0e8]/70 hover:text-[#f3f0e8]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/gaurav.dadhich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-label text-[#f3f0e8]/70 hover:text-[#f3f0e8]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
