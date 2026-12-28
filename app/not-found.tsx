import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="site flex min-h-screen items-center justify-center bg-[#0b0b0a] px-6 text-[#f3f0e8]">
      <div className="max-w-2xl">
        <p className="site-label text-[#b88a3e]">Error 404</p>
        <h1 className="site-display mt-6 text-[clamp(3.5rem,12vw,9rem)]">
          Page not <span className="site-serif text-[#b88a3e]">found.</span>
        </h1>
        <p className="mt-6 text-lg text-[#5f5a50]">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ece9e2] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d0d0c] transition-colors hover:bg-[#b88a3e] hover:text-[#0d0d0c]"
        >
          <ArrowLeft className="size-3.5" />
          Back home
        </Link>
      </div>
    </div>
  );
}
