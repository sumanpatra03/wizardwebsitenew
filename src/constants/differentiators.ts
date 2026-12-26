import {
  CloudCog,
  Coins,
  Gauge,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
  TrendingUpDown,
} from "lucide-react";

import type { Differentiator } from "@/types/content";

/**
 * The nine attributes listed on wizardcomm.net/why-wizard, with their
 * published one-line descriptions verbatim.
 */
export const WHY_WIZARD_HEADLINE = "Because Growth Doesn't Happen by Accident.";

export const WHY_WIZARD_INTRO =
  "It happens when strategy, creativity, technology, and ambition work together.";

export const DIFFERENTIATORS: readonly Differentiator[] = [
  {
    title: "Security First",
    description: "Protection built into every layer.",
    icon: ShieldCheck,
  },
  {
    title: "Purpose-Built Solutions",
    description: "Designed around your business, not ours.",
    icon: Target,
  },
  {
    title: "Proven Performance",
    description: "Trusted by organizations that expect results.",
    icon: TrendingUp,
  },
  {
    title: "Industry Intelligence",
    description: "Expertise shaped by real-world experience.",
    icon: Lightbulb,
  },
  {
    title: "Cloud Flexibility",
    description: "Deploy the way your business demands.",
    icon: CloudCog,
  },
  {
    title: "Maximum Value",
    description: "Smarter investments. Stronger outcomes.",
    icon: Coins,
  },
  {
    title: "Ready to Scale",
    description: "Built for growth from day one.",
    icon: TrendingUpDown,
  },
  {
    title: "Faster Time-to-Value",
    description: "Launch sooner. Realize benefits faster.",
    icon: Gauge,
  },
  {
    title: "People-Powered Adoption",
    description: "Training that drives confidence and success.",
    icon: GraduationCap,
  },
] as const;

/** The partnership promises, from "Why Clients Choose Wizard". */
export const PARTNERSHIP_PROMISES: readonly string[] = [
  "Because we think beyond projects",
  "Because we ask better questions",
  "Because we care as much about outcomes as we do about ideas",
  "Most importantly, because we work as partners — not vendors",
] as const;

/* ------------------------------------------------------------------ */
/* Home "Why Wizard" collage photos                                    */
/* ------------------------------------------------------------------ */

export type WhyWizardPhoto = { src: string; alt: string };

/**
 * The three slots of the home "Why Wizard" collage — plan, build, partner —
 * each with the photos it cycles through, in order. To change a picture, drop
 * a file in `public/home/why/` and edit its line here; to stop a slot cycling,
 * leave it a single photo. Crops: `planning` 4:5, `building` 3:2,
 * `partners` 1:1.
 */
export const WHY_WIZARD_PHOTOS: {
  planning: readonly WhyWizardPhoto[];
  building: readonly WhyWizardPhoto[];
  partners: readonly WhyWizardPhoto[];
} = {
  planning: [
    { src: "/home/why/planning.webp", alt: "Two colleagues mapping out a plan on a whiteboard" },
    { src: "/home/why/planning-2.webp", alt: "A team gathered around a planning board" },
    { src: "/home/why/planning-3.webp", alt: "Sketching ideas on a whiteboard beside a laptop" },
  ],
  building: [
    { src: "/home/why/building.webp", alt: "Developers working through code together" },
    { src: "/home/why/building-2.webp", alt: "Engineers at their desks in a bright studio" },
    { src: "/home/why/building-3.webp", alt: "Two developers reviewing code on a pair of screens" },
  ],
  partners: [
    { src: "/home/why/partners.webp", alt: "A handshake across a meeting table" },
    { src: "/home/why/partners-2.webp", alt: "A client conversation over a laptop" },
    { src: "/home/why/partners-3.webp", alt: "A working session with a client team" },
  ],
};
