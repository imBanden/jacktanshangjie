export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  color: string;
  details: {
    location: string;
    sector: string;
    whatWeDid: string[];
    statement: string;
  };
}

export const projects: Project[] = [
  {
    slug: "khaeli",
    title: "Khaeli",
    subtitle: "Design, Development & Automation Partner",
    description:
      "A digital transformation partner specializing in custom AI solutions, automation, and infrastructure — bridging technology and human connection into one unified operating ecosystem.",
    tags: ["BRAND IDENTITY", "UI/UX", "WEB DESIGN", "2025"],
    href: "https://www.behance.net/gallery/245659667/Khaeli-Design-Development-Automation-Partner",
    color: "#2700b5",
    details: {
      location: "Kuala Lumpur, MY",
      sector: "Technology, Automation",
      whatWeDid: ["Brand Identity", "UI/UX Design", "Web Design", "Design System"],
      statement:
        "Crafted a unified brand ecosystem for a digital transformation partner — from visual identity to full web presence. Every touchpoint was designed to communicate precision, trust, and the seamless bridge between technology and human connection.",
    },
  },
  {
    slug: "peaktew",
    title: "PeakTew",
    subtitle: "A New Era of Social Connection",
    description:
      "A social network app connecting users to people, places, and events — combating phone addiction and fostering real-life connections through context-aware social discovery.",
    tags: ["APP DESIGN", "UI/UX", "SOCIAL", "2024"],
    href: "https://www.behance.net/gallery/233947455/PeakTew-A-New-Era-of-Social-Connection-App",
    color: "#0057ff",
    details: {
      location: "Kuala Lumpur, MY",
      sector: "Social, Mobile",
      whatWeDid: ["App Design", "UI/UX", "Interaction Design", "Prototyping"],
      statement:
        "Designed a social platform that challenges phone addiction by fostering real-life human connection. From context-aware discovery to intuitive interaction patterns, every screen was crafted to get people off their phones and into the world.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
