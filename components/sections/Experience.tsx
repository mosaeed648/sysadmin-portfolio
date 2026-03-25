"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineEntry } from "@/components/ui/TimelineEntry";
import { Reveal } from "@/components/ui/Reveal";
import { experienceEntries } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="bg-[var(--bg-warm)] py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <SectionHeading eyebrow="CAREER HISTORY" heading="Career Timeline" />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { delayChildren: 0.1, staggerChildren: 0.08 } },
            }}
            className="relative mt-10 space-y-10 before:absolute before:top-0 before:bottom-0 before:left-[5px] before:w-px before:bg-[var(--timeline-line)]"
          >
            {experienceEntries.map((entry) => (
              <motion.div
                key={`${entry.date}-${entry.role}`}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              >
                <TimelineEntry {...entry} />
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
