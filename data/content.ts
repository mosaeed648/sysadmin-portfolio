import aboutContent from "@/data/content/about.json";
import certificationsContent from "@/data/content/certifications.json";
import contactContent from "@/data/content/contact.json";
import experienceContent from "@/data/content/experience.json";
import heroContent from "@/data/content/hero.json";
import navContent from "@/data/content/nav.json";
import projectsContent from "@/data/content/projects.json";
import skillsContent from "@/data/content/skills.json";
import testimonialsContent from "@/data/content/testimonials.json";
import type {
  Certification,
  Contact,
  ContentData,
  HeroContent,
  NavItem,
  Project,
  SkillTab,
  Stat,
  Testimonial,
  TimelineEntry,
} from "@/data/types";

export const navItems: NavItem[] = navContent as NavItem[];
export const hero: HeroContent = heroContent as HeroContent;
export const aboutParagraphs: string[] = (aboutContent as { paragraphs: string[] }).paragraphs;
export const stats: Stat[] = (aboutContent as { stats: Stat[] }).stats;
export const skillTabs: SkillTab[] = skillsContent as SkillTab[];
export const projects: Project[] = projectsContent as Project[];
export const experienceEntries: TimelineEntry[] = experienceContent as TimelineEntry[];
export const certifications: Certification[] = certificationsContent as Certification[];
export const testimonials: Testimonial[] = testimonialsContent as Testimonial[];
export const contact: Contact = contactContent as Contact;

const content: ContentData = {
  navItems,
  hero,
  aboutParagraphs,
  stats,
  skillTabs,
  projects,
  experienceEntries,
  certifications,
  testimonials,
  contact,
};

export default content;
