import { contact } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-[var(--footer-bg)] px-4 py-8 text-white md:px-6">
      <div className="mx-auto grid max-w-6xl gap-4 text-center md:grid-cols-3 md:text-left">
        <p className="text-sm">Mohamed Saeed Ali · IT Systems Administrator</p>
        <p className="text-sm text-[var(--footer-muted)]">
          <a href={`mailto:${contact.email}`} className="hover:underline">
            {contact.email}
          </a>{" "}
          ·{" "}
          <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {contact.linkedinLabel}
          </a>
        </p>
        <p className="text-sm text-[var(--footer-muted)] md:text-right">© 2025 Mohamed Saeed Ali</p>
      </div>
    </footer>
  );
}
