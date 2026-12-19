"use client";

import { motion, useReducedMotion } from "framer-motion";

const skillLanes = [
  [
    ["Go", "go/go-original"],
    ["Node.js", "nodejs/nodejs-original"],
    ["PHP", "php/php-original"],
    ["Laravel", "laravel/laravel-original"],
    ["Express.js", "express/express-original"],
    ["React", "react/react-original"],
    ["Next.js", "nextjs/nextjs-original"],
    ["Vue.js", "vuejs/vuejs-original"],
    ["Vite", "vitejs/vitejs-original"],
    ["Flutter", "flutter/flutter-original"],
  ],
  [
    ["PostgreSQL", "postgresql/postgresql-original"],
    ["MySQL", "mysql/mysql-original"],
    ["Redis", "redis/redis-original"],
    ["RabbitMQ", "rabbitmq/rabbitmq-original"],
    ["Docker", "docker/docker-original"],
    ["Kubernetes", "kubernetes/kubernetes-original"],
    ["Cloudflare", "cloudflare/cloudflare-original"],
    ["GitLab", "gitlab/gitlab-original"],
  ],
  [
    ["Prometheus", "prometheus/prometheus-original"],
    ["Grafana", "grafana/grafana-original"],
    ["Kafka", "apachekafka/apachekafka-original"],
    ["Uptime Kuma", "https://cdn.simpleicons.org/uptimekuma"],
    ["Ansible", "ansible/ansible-original"],
    ["ZStack", "https://auth.zstack-cloud.com/logo.png"],
    ["AWS", "https://cdn.simpleicons.org/amazonaws"],
  ],
];

function SkillLogo({ name, icon, duplicate }: { name: string; icon: string; duplicate: boolean }) {
  return (
    <div
      role="img"
      aria-label={duplicate ? undefined : name}
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : 0}
      className="group relative flex size-[4.5rem] shrink-0 items-center justify-center p-3 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:size-20 sm:p-4"
    >
      <img
        src={icon.startsWith("https://") ? icon : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
        alt=""
        loading="lazy"
        className={`size-full object-contain ${name === "ZStack" ? "mix-blend-multiply dark:mix-blend-screen dark:invert" : ""}`}
      />
      <span aria-hidden="true" className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background opacity-0 shadow-lg transition-all group-hover:-translate-y-[calc(100%+0.25rem)] group-hover:opacity-100 group-focus-visible:-translate-y-[calc(100%+0.25rem)] group-focus-visible:opacity-100">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" style={{ backgroundColor: "transparent" }} className="overflow-hidden border-y border-border !bg-transparent py-24 sm:py-28 lg:py-32">
      <div className="container mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">Tools behind the work</span>
            <h2 className="mt-3 text-5xl font-semibold tracking-[-0.06em] text-foreground sm:text-6xl">Skills<span className="text-orange-500">.</span></h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground sm:text-right">A visual snapshot of the technologies I use to build and run digital products.</p>
        </div>

        <div style={{ backgroundColor: "transparent" }} className="relative space-y-5 !bg-transparent py-5 sm:space-y-7 sm:py-7">
          {skillLanes.map((lane, laneIndex) => (
            <div key={laneIndex} style={{ backgroundColor: "transparent" }} className="overflow-visible border-y border-border/70 !bg-transparent py-3 sm:py-4">
              <motion.div
                style={{ backgroundColor: "transparent" }}
                className={reduceMotion ? "flex w-full flex-wrap justify-center gap-3 !bg-transparent sm:gap-5" : "flex w-max gap-3 !bg-transparent px-2 sm:gap-5 sm:px-3"}
                animate={reduceMotion ? undefined : { x: laneIndex === 1 ? ["-50%", "0%"] : ["0%", "-50%"] }}
                transition={reduceMotion ? undefined : { duration: 38 + laneIndex * 7, ease: "linear", repeat: Infinity }}
              >
                {(reduceMotion ? [0] : [0, 1]).map((copy) => (
                  <div key={copy} style={{ backgroundColor: "transparent" }} className={reduceMotion ? "flex flex-wrap justify-center gap-3 !bg-transparent sm:gap-5" : "flex gap-3 !bg-transparent sm:gap-5"}>
                    {lane.map(([name, icon]) => <SkillLogo key={`${copy}-${name}`} name={name} icon={icon} duplicate={copy === 1} />)}
                  </div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
