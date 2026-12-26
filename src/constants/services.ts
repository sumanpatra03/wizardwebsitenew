import {
  BrainCircuit,
  Code2,
  GraduationCap,
  LifeBuoy,
  Megaphone,
  PenTool,
  ShieldCheck,
  Smartphone,
  UsersRound,
} from "lucide-react";

import type { Service } from "@/types/content";

/**
 * The nine services listed on wizardcomm.net, with their original
 * one-line descriptors preserved verbatim. Capability bullets are drawn from
 * the technology stack and specialisations published on the same site.
 */
export const SERVICES: readonly Service[] = [
  {
    slug: "ux-ui",
    title: "UX/UI",
    description: "Creating seamless, intuitive user experiences",
    category: "Experience Design",
    image: "/services/hero/ux-ui-design-hero.webp",
    imagePrompt:
      "Cinematic close-up of a designer desk at blue hour, translucent wireframe panels floating above a drawing tablet, stylus in hand, cyan key light against deep charcoal, volumetric haze, shallow depth of field, photorealistic, 4:3, no text, no logos",
    icon: PenTool,
    capabilities: [
      "Experience strategy and research",
      "Design systems",
      "Interactive prototyping",
      "Accessibility-first interfaces",
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    description: "Custom software solutions for growth",
    category: "Engineering",
    image: "/services/hero/custom-software-development-hero.webp",
    imagePrompt:
      "Cinematic over-the-shoulder shot of a developer workspace at night, several monitors showing softly blurred abstract interface panels with no legible text, cyan and teal screen glow against deep charcoal, volumetric haze, shallow depth of field, photorealistic, 4:3, no text, no logos",
    icon: Code2,
    capabilities: [
      "Full-stack product engineering",
      "Cloud-native SaaS platforms",
      "Legacy modernisation",
      "API and systems integration",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Native and cross-platform apps that ship",
    category: "Mobile",
    image: "/services/hero/mobile-app-development-hero.webp",
    imagePrompt:
      "Cinematic close-up of a hand holding a smartphone at blue hour, the screen casting cyan light up across the fingers, softly blurred interface panels floating above the device with no legible text, a tablet and a second handset out of focus behind, deep charcoal background, volumetric haze, shallow depth of field, photorealistic, 4:3, no text, no logos",
    icon: Smartphone,
    capabilities: [
      "Android and iOS development",
      "Cross-platform applications",
      "Enterprise mobility",
      "E-commerce and on-demand apps",
    ],
  },
   {
    slug: "security",
    title: "Security",
    description: "Protecting data with robust cybersecurity",
    category: "Trust & Safety",
    image: "/services/hero/security-hero.webp",
    imagePrompt:
      "Cinematic shot of a translucent geometric shield form suspended in darkness, refracting cyan light, a fine particle field drifting around it, volumetric haze, shallow depth of field, photorealistic render, 4:3, no text, no logos",
    icon: ShieldCheck,
    capabilities: [
      "Security architecture reviews",
      "Vulnerability assessment",
      "Compliance and governance",
      "Secure cloud configuration",
    ],
  },
    {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    description: "Ensuring seamless, secure system operations",
    category: "Managed Services",
    image: "/services/hero/maintenance-support-hero.webp",
    imagePrompt:
      "Cinematic wide shot of a modern data centre aisle at night, server racks receding into darkness with cyan status lights, reflective floor, volumetric haze, shallow depth of field, cool desaturated grade, photorealistic, 4:3, no text, no logos",
    icon: LifeBuoy,
    capabilities: [
      "24/7 application support",
      "CI/CD and release management",
      "Performance monitoring",
      "Proactive issue resolution",
    ],
  },
  
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    description: "AI solutions to optimize operations",
    category: "Intelligence",
    image: "/services/hero/artificial-intelligence-hero.webp",
    // 2549x3000 — the only portrait frame in the set. Both faces sit
    // in the top third; centred, the crop beheads them.
    imagePrompt:
      "Cinematic macro shot of a glowing neural network sculpture, translucent nodes and filaments suspended in darkness, cyan and teal internal illumination, volumetric haze, shallow depth of field, photorealistic render, 4:3, no text, no logos",
    icon: BrainCircuit,
    capabilities: [
      "AI/ML model development",
      "OpenAI and LLM integration",
      "Business intelligence and analytics",
      "Intelligent chatbots and automation",
    ],
  },
  {
    slug: "e-learning-solutions",
    title: "E-Learning Solutions",
    description: "Courseware, LMS and localisation that lands",
    category: "Learning",
    image: "/services/hero/e-learning-solutions-hero.webp",
    imagePrompt:
      "Cinematic shot of a modern learning studio at blue hour, a recording desk with a lit screen showing softly blurred course modules and no legible text, headphones and a tablet beside it, cyan and teal glow against deep charcoal, volumetric haze, shallow depth of field, photorealistic, 4:3, no text, no logos",
    icon: GraduationCap,
    capabilities: [
      "Custom courseware development",
      "Open-source LMS configuration",
      "Translation and localisation",
      "Mobile learning",
    ],
  },
 

 
  {
    slug: "digital-marketing",
    title: "Digital Marketing, SEO",
    description: "Boosting visibility and online engagement",
    category: "Growth",
    image: "/services/hero/digital-marketing-hero.webp",
    imagePrompt:
      "Cinematic shot of an abstract ascending data landscape, glowing cyan ridges rising through dark mist toward the horizon, soft rim light, volumetric haze, shallow depth of field, photorealistic render, 4:3, no text, no logos",
    icon: Megaphone,
    capabilities: [
      "Technical and on-page SEO",
      "Performance marketing",
      "Content and campaign strategy",
      "Analytics and attribution",
    ],
  },
   {
    slug: "on-demand-hiring",
    title: "On Demand Hiring",
    description: "Flexible talent for immediate needs",
    category: "Talent",
    image: "/services/hero/on-demand-hiring-hero.webp",
    imagePrompt:
      "Cinematic wide shot of a modern collaborative studio at dusk, a small engineering team silhouetted around a lit table, cyan accent light against warm charcoal, volumetric light shafts, shallow depth of field, photorealistic, 4:3, no text, no logos",
    icon: UsersRound,
    capabilities: [
      "Dedicated engineering pods",
      "Staff augmentation",
      "Rapid team scale-up",
      "Managed delivery teams",
    ],
  },
] as const;
