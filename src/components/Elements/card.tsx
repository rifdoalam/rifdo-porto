"use client";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Github, Globe2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
interface ListCardProps {
  data: {
    name: string;
    description: string;
    technologies: string[];
    url?: string;
    git?: string;
  };
  index: number;
}
const Card = (props: ListCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { data, index } = props;
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: "easeOut" }}
      className="group flex min-h-72 flex-col rounded-2xl border border-border bg-background p-6 transition-colors hover:border-orange-500/40 hover:bg-muted/30 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        <div className="flex gap-2">
          {data.git && <a href={data.git} target="_blank" rel="noreferrer" aria-label={`View ${data.name} source code`} className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-orange-500 hover:text-orange-500"><Github className="size-4" /></a>}
          {data.url ? <a href={data.url} target="_blank" rel="noreferrer" aria-label={`Visit ${data.name}`} className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-orange-500 hover:text-orange-500"><ArrowUpRight className="size-4" /></a> : <span className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground"><Globe2 className="size-4" /></span>}
        </div>
      </div>
      <div className="mt-7 flex-1">
        <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{data.name}</h3>
        <p className={`mt-3 max-w-2xl text-sm leading-6 text-muted-foreground ${isExpanded ? "" : "line-clamp-2"}`}>{data.description}</p>
        <button type="button" className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-orange-300" onClick={() => setIsExpanded(!isExpanded)} aria-expanded={isExpanded}>
          {isExpanded ? <>Show less <ChevronUp className="size-3" /></> : <>Read more <ChevronDown className="size-3" /></>}
        </button>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
        {data.technologies.slice(0, 3).map((technology) => <span key={technology} className="rounded-full bg-muted px-3 py-1.5 text-[11px] font-medium text-muted-foreground">{technology}</span>)}
        {data.technologies.length > 3 && <Popover>
          <PopoverTrigger className="rounded-full border border-border px-3 py-1.5 text-[11px] font-medium text-muted-foreground hover:border-orange-500/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+{data.technologies.length - 3} more</PopoverTrigger>
          <PopoverContent className="w-72"><div className="flex flex-wrap gap-2">{data.technologies.map((technology) => <span key={technology} className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground">{technology}</span>)}</div></PopoverContent>
        </Popover>}
      </div>
    </motion.article>
  );
};
export default Card;
