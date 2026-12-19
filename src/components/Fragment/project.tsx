"use client";
import { useState } from "react";
import Card from "../Elements/card";
import ShinyButton from "../magicui/shiny-button";
import { projects } from "@/utils/data";
import RevealOnScroll from "@/components/Elements/reveal-on-scroll";
const Projects = () => {
  const [paginate, setPaginate] = useState(8);
  return (
      <RevealOnScroll>
        <section id="projects" className="container mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-border pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">Selected work</span>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl">Projects<span className="text-orange-500">.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right">A selection of products and platforms I&apos;ve helped bring to life.</p>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project, index) => {
              if (index <= paginate - 1) {
                return <Card data={project} index={index} key={project.id} />;
              }
              return null; // Return null for items that don't match the condition
            })}
          </div>
          <div className="mt-12 flex justify-center">
            {paginate >= projects.length && <ShinyButton className="inline-flex items-center gap-2" onClick={() => { setPaginate(8); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }} text="Show Less" icon="" />}
            {paginate < projects.length && <ShinyButton className="inline-flex items-center gap-2" onClick={() => setPaginate(paginate + 4)} text="Show More" icon="" />}
          </div>
        </section>
      </RevealOnScroll>
  );
};
export default Projects;
