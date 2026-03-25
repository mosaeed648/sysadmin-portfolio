import { AvatarFallback } from "@/components/ui/AvatarFallback";
import { StatCard } from "@/components/ui/StatCard";
import { Reveal } from "@/components/ui/Reveal";
import { aboutParagraphs, stats } from "@/data/content";

export function About() {
  return (
    <section id="about" className="bg-[var(--color-surface)] py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[38%_62%]">
            <div className="flex md:justify-center">
              <AvatarFallback />
            </div>

            <div>
              <h2 className="font-display text-4xl font-bold text-[var(--text-heading)] md:text-5xl">
                I keep critical systems running - and attackers out.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-[var(--text-dark)]">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {stats.map((item) => (
                  <StatCard key={item.label} value={item.value} label={item.label} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
