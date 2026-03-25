"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[var(--testimonials-bg)] py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div>
            <p className="mb-3 text-xs tracking-[0.15em] text-[var(--primary)] uppercase">WHAT OTHERS SAY</p>
            <h2 className="font-display text-4xl leading-tight font-bold text-[var(--text-heading)] md:text-5xl">
              Recommendations
            </h2>
          </div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { delayChildren: 0.1, staggerChildren: 0.08 } },
            }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {testimonials.map((item) => (
              <motion.article
                key={item.quote}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                className="rounded-xl border border-[var(--color-border-soft)] border-l-[3px] border-l-[var(--primary)] bg-[var(--testimonials-card)] p-7"
              >
                <p className="font-display text-5xl leading-none text-[var(--primary)]" aria-hidden>
                  “
                </p>
                <p className="mt-3 text-base leading-8 italic text-[var(--text-dark)]">{item.quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-light)] text-sm font-semibold text-[var(--primary)]">
                    {item.author
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-dark)]">{item.author}</p>
                    <p className="text-sm text-[var(--text-muted)]">{item.title}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
          <div className="mt-8 text-center">
            <a
              href="https://linkedin.com/in/mohamedelkorady"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--primary)] hover:underline"
            >
              View LinkedIn Recommendations →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
