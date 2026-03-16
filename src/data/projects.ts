export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  codeUrl?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "pharmacy",
    title: "Pharmacy Website",
    description:
      "A production-ready pharmacy website with real users, optimized for clarity, trust, and fast browsing.",
    tech: ["React", "Tailwind CSS", "JavaScript"],
    image: "/public/screenshot 2026-03-16 at 12.00.02 PM.png",
    liveUrl: "https://vita-wise.com/",
    codeUrl: "https://github.com/12365Zeedan/tebwdawaa",
    highlight: "Real-world production project"
  },
  {
    id: "lms",
    title: "LMS Platform",
    description:
      "A learning management system where students can access structured educational content and track progress.",
    tech: ["React", "Node.js", "MongoDB" , "Express.js" , "Tailwind"],
    image: "/public/screenshot 2026-03-16 at 12.00.02 PM.png",
    liveUrl: "https://lms-kappa-ashen.vercel.app/",
    codeUrl: "https://github.com/momoxd17/lms",
    highlight: "Learning journeys & content delivery"
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    description:
      "A modern portfolio focused on motion, storytelling, and a premium product-like presentation.",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/public/screenshot 2026-03-16 at 12.00.02 PM.png",
    liveUrl: "https://portfolio-website-seven-pi-14.vercel.app/",
    codeUrl: "https://github.com/momoxd17/portfolio-website",
    highlight: "High-end personal brand"
  }
];

