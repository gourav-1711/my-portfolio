"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

interface Quote {
  lines: React.ReactNode;
  author: string;
}

const QUOTES: Quote[] = [
  {
    lines: (
      <>
        Great software is built{" "}
        <br className="hidden sm:block" /> when a{" "}
        <span className="site-serif text-[#c9a15a]">developer learns</span>{" "}
        <br className="hidden sm:block" /> to{" "}
        <span className="site-serif mr-1.5">think clearly</span> before{" "}
        <br className="hidden sm:block" />{" "}
        <strong className="font-black">typing anything.</strong>
      </>
    ),
    author: "Kent Beck",
  },
  {
    lines: (
      <>
        A true engineer writes{" "}
        <br className="hidden sm:block" />{" "}
        <strong className="font-black">simple solutions</strong>{" "}
        <br className="hidden sm:block" /> to{" "}
        <span className="site-serif mr-1.5">problems that once</span> seemed{" "}
        <br className="hidden sm:block" />{" "}
        <span className="site-serif text-[#c9a15a]">impossible.</span>
      </>
    ),
    author: "Martin Fowler",
  },
  {
    lines: (
      <>
        The best code feels like{" "}
        <br className="hidden sm:block" />{" "}
        <strong className="font-black">a quiet conversation</strong>{" "}
        <br className="hidden sm:block" /> where{" "}
        <span className="site-serif mr-1.5">every line</span> knows{" "}
        <br className="hidden sm:block" /> its{" "}
        <span className="site-serif text-[#c9a15a]">purpose.</span>
      </>
    ),
    author: "Robert C. Martin",
  },
  {
    lines: (
      <>
        Good engineers reduce{" "}
        <br className="hidden sm:block" />{" "}
        <strong className="font-black">complex ideas</strong>{" "}
        <br className="hidden sm:block" /> into{" "}
        <span className="site-serif mr-1.5">systems</span> that work{" "}
        <br className="hidden sm:block" /> with{" "}
        <span className="site-serif text-[#c9a15a]">elegance.</span>
      </>
    ),
    author: "Linus Torvalds",
  },
  {
    lines: (
      <>
        Engineering is art that{" "}
        <br className="hidden sm:block" />{" "}
        <strong className="font-black">solves real problems</strong>{" "}
        <br className="hidden sm:block" /> with{" "}
        <span className="site-serif">logic shaped</span>{" "}
        <br className="hidden sm:block" /> into{" "}
        <span className="site-serif text-[#c9a15a]">structure.</span>
      </>
    ),
    author: "Bjarne Stroustrup",
  },
];

/**
 * Editorial quote block with a "Next quote" action, adapted from the QuoteBox
 * in the awwwards reference. Starts on the first quote so SSR stays stable.
 */
export function QuoteSection() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  const showNext = () => {
    let next = index;
    while (next === index) {
      next = Math.floor(Math.random() * QUOTES.length);
    }
    setIndex(next);
  };

  return (
    <section id="quote" className="scroll-mt-24 border-b border-white/10">
      <div className="site-container flex min-h-[62vh] flex-col items-center justify-center py-20 text-center md:py-28">
        <p className="site-label text-[#a7a296]/70">A thought on craft</p>

        <div className="mt-8 flex min-h-[clamp(12rem,24vw,21rem)] w-full max-w-5xl items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: reduce ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[clamp(1.55rem,3.9vw,3.8rem)] font-light leading-[1.16] tracking-[-0.02em] text-[#f3f0e8]"
            >
              <span aria-hidden="true" className="text-[#c9a15a]">
                &ldquo;{" "}
              </span>
              {QUOTES[index].lines}
              <span aria-hidden="true" className="text-[#c9a15a]">
                {" "}
                &rdquo;
              </span>
              <footer className="site-label mt-8 text-[#a7a296]">
                — {QUOTES[index].author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={showNext}
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#f3f0e8] transition-all duration-300 hover:gap-5 hover:border-transparent hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
        >
          Next quote
          <ArrowDownRight className="size-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
        </button>
      </div>
    </section>
  );
}
