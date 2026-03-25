"use client";

import { motion } from "framer-motion";

import { CertCard } from "@/components/ui/CertCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/data/content";

export function Certifications() {
  const completedCount = certifications.filter((cert) => cert.status === "completed").length;
  const inProgressCount = certifications.length - completedCount;
  const featured = certifications[0];
  const remaining = certifications.slice(1);

  return (
    <section id="certifications" className="relative overflow-hidden bg-[var(--color-surface)] py-20">
      <div className="pointer-events-none absolute -top-20 right-16 h-52 w-52 rounded-full bg-[var(--primary)]/10 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <SectionHeading eyebrow="CREDENTIALS" heading="Certifications & Education" />

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-[var(--color-border-soft)] bg-[var(--color-surface-muted)] px-4 py-2 text-xs text-[var(--text-muted)]">
              Total Credentials: <strong className="text-[var(--text-dark)]">{certifications.length}</strong>
            </span>
            <span className="rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/10 px-4 py-2 text-xs text-[var(--primary)]">
              Completed: <strong>{completedCount}</strong>
            </span>
            <span className="rounded-full border border-[var(--color-border-soft)] bg-[var(--color-surface-muted)] px-4 py-2 text-xs text-[var(--text-muted)]">
              In Progress: <strong className="text-[var(--text-dark)]">{inProgressCount}</strong>
            </span>
          </div>

          {featured && (
            <motion.article
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[linear-gradient(135deg,rgba(24,95,165,0.16),rgba(24,95,165,0.04))] p-6 md:p-7"
            >
              <p className="text-xs tracking-[0.16em] text-[var(--primary)] uppercase">Featured Credential</p>
              <h3 className="mt-3 text-2xl leading-tight font-semibold text-[var(--text-heading)]">{featured.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{featured.subtitle}</p>
              <div className="mt-4 inline-flex rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/12 px-3 py-1 text-xs text-[var(--primary)] uppercase">
                {featured.status === "completed" ? "Completed" : "In Progress"}
              </div>
            </motion.article>
          )}

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((cert) => (
              <CertCard key={cert.title} {...cert} />
            ))}
          </div>

          <p className="mt-8 text-center text-sm italic text-[var(--text-muted)]">
            Actively pursuing Microsoft Azure and Sophos certifications to align with enterprise infrastructure
            requirements.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
