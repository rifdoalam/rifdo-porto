import ListCard from "../Elements/list-card";
import { experience } from "@/utils/data";
import RevealOnScroll from "@/components/Elements/reveal-on-scroll";

const Experience = () => {
  return (
      <RevealOnScroll>
        <section id="experience" className="container mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-border pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">Career path</span>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl">Experience<span className="text-orange-500">.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right">A steady path through software engineering, product development, and infrastructure.</p>
          </div>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="flex flex-col justify-between gap-8 lg:sticky lg:top-28 lg:self-start">
              <div>
                <p className="max-w-lg text-lg leading-8 text-muted-foreground">
                  I&apos;m <strong className="font-semibold text-foreground">Rifdo Shah Alam</strong>, a software engineer focused on building efficient applications and technology solutions—from system analysis through product delivery.
                </p>
              </div>
              <div className="grid max-w-sm grid-cols-2 gap-4 border-t border-border pt-5">
                <div><span className="block text-3xl font-semibold tracking-tight text-foreground">6</span><span className="mt-1 block text-xs uppercase tracking-wider text-muted-foreground">Experience entries</span></div>
                <div><span className="block text-3xl font-semibold tracking-tight text-foreground">2022<span className="text-orange-500">+</span></span><span className="mt-1 block text-xs uppercase tracking-wider text-muted-foreground">Years building</span></div>
              </div>
            </div>
            <div className="relative space-y-3 before:absolute before:bottom-7 before:left-[1.375rem] before:top-7 before:w-px before:bg-border">
              {experience.map((ex) => <ListCard data={ex} key={ex.id} />)}
            </div>
          </div>
        </section>
      </RevealOnScroll>
  );
};
export default Experience;
