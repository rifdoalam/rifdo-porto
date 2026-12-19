import Hero from "@/components/Fragment/hero";
import Experience from "@/components/Fragment/experience";
import Skills from "@/components/Fragment/skills";
import Projects from "@/components/Fragment/project";
import RevealOnScroll from "@/components/Elements/reveal-on-scroll";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <RevealOnScroll>
        <section id="contact" className="relative overflow-hidden bg-foreground text-background">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 size-[30rem] rounded-full bg-orange-500/20 blur-[100px]" />
          <div className="container relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-400">Have a project in mind?</span>
            <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">Let&apos;s build<br />something useful<span className="text-orange-400">.</span></h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-background/65">I&apos;m open to thoughtful collaborations and interesting engineering challenges.</p>
              </div>
              <a href="mailto:rifdoalam@gmail.com" className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-orange-500 px-6 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-1">
                Start a conversation <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <footer className="mt-20 flex flex-col justify-between gap-5 border-t border-background/15 pt-6 text-xs text-background/55 sm:flex-row sm:items-center">
              <span>© {new Date().getFullYear()} Rifdo Shah Alam</span>
              <div className="flex items-center gap-5">
                <a href="https://github.com/rifdoalam" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-background"><Github className="size-4" /></a>
                <a href="https://www.linkedin.com/in/rifdo-shah-alam-7777871b6/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-background"><Linkedin className="size-4" /></a>
                <a href="mailto:rifdoalam@gmail.com" className="transition-colors hover:text-background">Email</a>
              </div>
            </footer>
          </div>
        </section>
      </RevealOnScroll>
    </>
  );
}
