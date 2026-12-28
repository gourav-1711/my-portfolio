import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function SiteNotFound() {
  return (
    <section className="flex min-h-[75vh] items-center border-b border-white/10 pt-28 md:pt-36">
      <div className="site-container py-16">
        <p className="site-label text-[#b88a3e]">Error 404</p>
        <h1 className="site-display mt-6 text-[clamp(4rem,14vw,11rem)]">
          Page not
          <br />
          <span className="site-serif text-[#b88a3e]">found.</span>
        </h1>
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#a7a296]">
          The page you are looking for does not exist or has moved. Let&apos;s
          get you back to the work.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#ece9e2] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d0d0c] transition-all hover:bg-[#b88a3e] hover:text-[#0d0d0c]"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back home
          </Link>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f3f0e8] transition-all hover:border-[#ece9e2] hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
          >
            View work
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
