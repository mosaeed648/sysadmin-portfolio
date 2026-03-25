export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  trustItems: string[];
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillTab = {
  key: string;
  label: string;
  variant: "primary" | "teal";
  items: string[];
};

export type Project = {
  badges: string[];
  title: string;
  problem: string;
  solution: string;
  result: string;
};

export type TimelineEntry = {
  date: string;
  role: string;
  company: string;
  bullets: string[];
  tags: string[];
  type: "work" | "education";
};

export type Certification = {
  title: string;
  subtitle: string;
  status: "completed" | "in-progress";
};

export type Testimonial = {
  quote: string;
  author: string;
  title: string;
};

export type Contact = {
  email: string;
  phonePrimary: string;
  phoneSecondary: string;
  linkedinUrl: string;
  linkedinLabel: string;
  location: string;
  cvPath: string;
};

export type ContentData = {
  navItems: NavItem[];
  hero: HeroContent;
  aboutParagraphs: string[];
  stats: Stat[];
  skillTabs: SkillTab[];
  projects: Project[];
  experienceEntries: TimelineEntry[];
  certifications: Certification[];
  testimonials: Testimonial[];
  contact: Contact;
};
