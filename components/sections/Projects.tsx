"use client";

import { motion } from "framer-motion";

import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <section id="projects" className="bg-[var(--color-surface)] py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <SectionHeading eyebrow="SELECTED WORK" heading="What I've Built" />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { delayChildren: 0.1, staggerChildren: 0.08 } },
            }}
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
