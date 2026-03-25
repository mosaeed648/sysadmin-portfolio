import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { contact } from "@/data/content";

function DotIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 text-[var(--contact-muted)]" fill="none">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-[var(--contact-bg)] py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs tracking-[0.15em] text-[var(--contact-muted)] uppercase">GET IN TOUCH</p>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Let's Work Together</h2>
            <p className="mx-auto mt-4 max-w-[540px] text-lg text-blue-100">
              Looking for a reliable IT Systems Administrator? I am open to full-time roles, contract work, and
              remote opportunities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <DotIcon />
                <p>
                  <span className="text-[var(--contact-muted)]">Email: </span>
                  <a href={`mailto:${contact.email}`} className="hover:underline">
                    {contact.email}
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <DotIcon />
                <p>
                  <span className="text-[var(--contact-muted)]">Phone: </span>
                  <a href="tel:+201283575599" className="hover:underline">
                    {contact.phonePrimary}
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <DotIcon />
                <p>
                  <span className="text-[var(--contact-muted)]">Phone 2: </span>
                  <a href="tel:+201027094971" className="hover:underline">
                    {contact.phoneSecondary}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <DotIcon />
                <p>
                  <span className="text-[var(--contact-muted)]">LinkedIn: </span>
                  <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {contact.linkedinLabel}
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <DotIcon />
                <p>
                  <span className="text-[var(--contact-muted)]">Location: </span>
                  {contact.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${contact.email}`}>
              <Button className="bg-white text-[var(--contact-bg)] hover:bg-[var(--primary-light)]">
                Send Me an Email →
              </Button>
            </a>
            <a href={contact.cvPath} download>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--contact-bg)]">
                Download CV
              </Button>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
