"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight, Sparkles } from "lucide-react";
import { DockDemo } from "@/components/Elements/dock";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative isolate flex min-h-[100dvh] w-full items-center overflow-hidden bg-background px-6 py-24 sm:px-10 lg:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-orange-400/10 blur-[110px] dark:bg-orange-500/10" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-10">
          <motion.div {...reveal(0)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-emerald-500" /></span>
            Software Engineer <span className="text-border">/</span> Indonesia
          </motion.div>
          <motion.h1 {...reveal(0.1)} className="max-w-4xl text-6xl font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-7xl md:text-8xl">
            I build things for <span className="text-orange-500">the web.</span>
          </motion.h1>
          <motion.p {...reveal(0.2)} className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            I&apos;m Rifdo Shah Alam, a software engineer turning complex ideas into clear, useful digital products.
          </motion.p>
          <motion.div {...reveal(0.3)} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
              Explore my work <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href="mailto:rifdoalam@gmail.com" className="rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted">Get in touch</a>
          </motion.div>
          <motion.div {...reveal(0.4)} className="mt-10"><DockDemo /></motion.div>
        </div>

        <motion.div {...reveal(0.25)} className="relative mx-auto w-full max-w-[28rem]">
          <div className="absolute -inset-5 rotate-3 rounded-[2.5rem] border border-orange-500/20" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#171717] p-7 text-white shadow-2xl shadow-orange-950/15 sm:p-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(249,115,22,0.36),transparent_32%),linear-gradient(145deg,transparent_35%,rgba(249,115,22,0.14))]" />
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:40px_40px]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.22em] text-white/60"><span>Selected focus</span><Sparkles className="size-4 text-orange-300" /></div>
              <div>
                <span className="mb-3 block text-sm text-orange-300">01 — Build with purpose</span>
                <p className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Thoughtful<br />by design.</p>
                <div className="mt-7 h-px w-full bg-white/20" />
                <div className="mt-4 flex justify-between text-xs text-white/55"><span>Analysis · Engineering · Delivery</span><span>2026</span></div>
              </div>
            </div>
          </div>
          <a href="#experience" className="absolute -bottom-7 -left-5 flex size-16 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-105" aria-label="Scroll to experience"><ArrowDown className="size-6" /></a>
          <span className="absolute -right-3 top-10 -rotate-90 text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
