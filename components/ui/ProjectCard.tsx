"use client";

import { motion } from "framer-motion";

import { SkillBadge } from "@/components/ui/SkillBadge";

type ProjectCardProps = {
  badges: string[];
  title: string;
  problem: string;
  solution: string;
  result: string;
};

export function ProjectCard({ badges, title, problem, solution, result }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="rounded-xl border border-[var(--color-border-soft)] border-t-[3px] border-t-[var(--primary)] bg-[var(--color-surface)] p-7 shadow-none transition-shadow hover:shadow-[0_10px_30px_rgba(12,68,124,0.12)]"
    >
      <div className="flex flex-wrap gap-2">
        {badges.map((badge) => (
          <SkillBadge key={badge} label={badge} variant="neutral" />
        ))}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-[var(--text-heading)]">{title}</h3>
      <div className="mt-4 space-y-3 text-sm leading-7">
        <p>
          <span className="font-semibold text-[var(--primary)]">Problem: </span>
          <span className="text-[var(--text-muted)]">{problem}</span>
        </p>
        <p>
          <span className="font-semibold text-[var(--primary)]">Solution: </span>
          <span className="text-[var(--text-dark)]">{solution}</span>
        </p>
        <p>
          <span className="font-semibold text-[var(--teal)]">Result: </span>
          <span className="text-[var(--text-dark)]">{result}</span>
        </p>
      </div>
      <a href="#contact" className="mt-5 inline-block text-sm text-[var(--primary)] hover:underline">
        View Details →
      </a>
    </motion.article>
  );
}
