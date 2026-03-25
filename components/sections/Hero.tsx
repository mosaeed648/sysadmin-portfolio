import { HeroGraphic } from "@/components/sections/HeroGraphic";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { hero } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="bg-[var(--bg-warm)] pt-28 md:min-h-screen md:pt-32">
      <div className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-[58%_42%]">
            <div>
              <p className="text-xs tracking-[0.15em] text-[var(--text-muted)] uppercase">{hero.eyebrow}</p>
              <h1 className="mt-5 max-w-xl font-display text-5xl leading-[1.1] font-bold text-[var(--text-heading)] sm:text-6xl lg:text-7xl">
                Building Secure
                <br />
                Infrastructure
                <br />
                That Delivers.
              </h1>
              <p className="mt-6 max-w-[460px] text-lg leading-[1.7] text-[var(--text-muted)]">{hero.subtitle}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#projects">
                  <Button size="lg">View My Work →</Button>
                </a>
                <a href="/Mohamed-Saeed-Ali-IT-Systems-Administrator-CV.pdf" download>
                  <Button size="lg" variant="outline">
                    Download CV
                  </Button>
                </a>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border-soft)] bg-[var(--color-surface-muted)] px-4 py-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-[var(--teal)]" />
                <span className="text-[var(--text-dark)]">Available for new opportunities</span>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[420px]">
              <HeroGraphic />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-y border-[var(--color-border-soft)] bg-[var(--color-surface)] py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 md:px-6">
          <span className="text-xs text-[var(--text-muted)]">Core expertise:</span>
          <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-dark)]">
            {hero.trustItems.map((item, index) => (
              <span key={item} className="inline-flex items-center">
                {index > 0 && <span className="mx-2 text-[var(--text-muted)]">·</span>}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
