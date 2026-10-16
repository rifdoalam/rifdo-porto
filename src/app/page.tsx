import { ArrowDown } from "lucide-react";
import { DockDemo } from "@/components/Elements/dock";
import Experience from "@/components/Fragment/experience";
import Projects from "@/components/Fragment/project";
import RetroGrid from "@/components/magicui/retro-grid";
import TextRevealByWord from "@/components/magicui/text-reveal";
import RevealOnScroll from "@/components/Elements/reveal-on-scroll";
export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
        <span className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Software Engineer</span>
        <h1 className="pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-5xl font-bold leading-none tracking-tighter text-transparent sm:text-6xl md:text-7xl">
          Rifdo Shah Alam
        </h1>
        <p className="z-10 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I build efficient applications and technology solutions, from system analysis to product development.
        </p>
        <DockDemo />
        <RetroGrid />
        <div className="absolute bottom-5 z-10 flex flex-col items-center gap-2 text-sm font-medium text-muted-foreground">
          <span>Scroll down</span>
          <ArrowDown className="size-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
        </div>
      </section>
      <Experience />
      <Projects />
      <RevealOnScroll>
        <div className="z-10 flex min-h-[16rem] items-center justify-center rounded-lg bg-background">
          <TextRevealByWord text="Let's collaborate and innovate together to create extraordinary works." />
        </div>
      </RevealOnScroll>
      <footer className="w-screen container mx-auto">
        <hr />
        <p className="text-center my-3">&copy;Rifdo portofolios - 2024</p>
      </footer>
    </>
  );
}
