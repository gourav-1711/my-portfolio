"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/site/marquee";
import { SITE, SITE_NAV } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site site-dark relative overflow-hidden">
      <div className="site-container pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="border-b border-white/10 pb-16 md:pb-24">
          <p className="site-label text-[#c9a15a]">Have a project in mind?</p>
          <div className="mt-7 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="site-display max-w-4xl text-[clamp(2.8rem,8vw,7rem)] text-[#f3f0e8]">
              Let&apos;s build
              <br />
              something <span className="site-serif text-[#c9a15a]">great.</span>
            </h2>
            <Link
              href="/contact"
              className="group flex size-24 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#f3f0e8] transition-all duration-500 hover:border-[#c9a15a] hover:bg-[#c9a15a] hover:text-[#0b0b0a] md:size-32"
              aria-label="Start a project"
            >
              <ArrowUpRight className="size-8 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:size-10" />
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="site-label text-[#f3f0e8]/45">Email</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-block text-lg text-[#f3f0e8] transition-colors hover:text-[#c9a15a]"
            >
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="site-label text-[#f3f0e8]/45">Location</p>
            <p className="mt-3 text-lg text-[#f3f0e8]">{SITE.location}</p>
          </div>
          <div>
            <p className="site-label text-[#f3f0e8]/45">Navigate</p>
            <div className="mt-3 flex flex-col gap-2">
              {SITE_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-[#f3f0e8]/80 transition-colors hover:text-[#c9a15a]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="site-label text-[#f3f0e8]/45">Social</p>
            <div className="mt-3 flex flex-col gap-2">
              {[
                ["GitHub", "https://github.com/gourav-1711"],
                [
                  "LinkedIn",
                  "https://www.linkedin.com/in/gaurav-dadhich-92a571353/",
                ],
                ["Instagram", "https://www.instagram.com/gaurav.dadhich"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-fit items-center gap-1.5 text-sm text-[#f3f0e8]/80 transition-colors hover:text-[#c9a15a]"
                >
                  {label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Marquee
        items={[
          "Available for freelance work",
          "Full-Stack Development",
          "Mobile Apps",
          "Let's talk",
        ]}
        variant="ink"
        reverse
        className="border-white/10"
      />

      <div className="site-container flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="site-label text-[#f3f0e8]/45">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="site-label group flex w-fit items-center gap-2 text-[#f3f0e8]/65 transition-colors hover:text-[#f3f0e8]"
        >
          Back to top
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
