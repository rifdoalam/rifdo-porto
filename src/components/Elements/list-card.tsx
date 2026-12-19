"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface ListCardProps {
  data: any; // Replace 'any' with the actual type of your data
}
const ListCard = (props: ListCardProps) => {
  const { data } = props;
  const reduceMotion = useReducedMotion();
  return (
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="group relative ml-3 flex gap-4 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-orange-500/40 hover:bg-muted/40 sm:ml-4 sm:gap-5 sm:p-5"
      >
        <span className={`absolute -left-[1.44rem] top-7 z-10 size-2.5 rounded-full border-2 border-background ${data?.duration?.includes("Present") ? "bg-orange-500 ring-4 ring-orange-500/15" : "bg-muted-foreground/40"}`} aria-hidden="true" />
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted sm:size-16">
          {data?.image ? (
            <Image src={`/${data.image}`} className="size-full object-cover" width={100} height={100} alt={`${data?.company} logo`} />
          ) : (
            <span className="text-xl font-bold text-muted-foreground">{data?.company?.[0]}</span>
          )}
        </div>
        <div className="min-w-0 flex-1 py-0.5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <div>
              <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">{data?.position}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{data?.company}</p>
            </div>
            <span className="w-fit rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{data?.type}</span>
          </div>
          <p className="mt-4 text-xs font-medium text-orange-600 dark:text-orange-300">{data?.duration}</p>
        </div>
      </motion.article>
  );
};
export default ListCard;
