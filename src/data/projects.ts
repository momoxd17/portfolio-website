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
    image: "/images/pharmacy.jpg",
    liveUrl: "https://your-pharmacy-domain.com",
    codeUrl: "https://github.com/yourname/pharmacy-site",
    highlight: "Real-world production project"
  },
  {
    id: "lms",
    title: "LMS Platform",
    description:
      "A learning management system where students can access structured educational content and track progress.",
    tech: ["React", "Next.js"],
    image: "/images/lms.jpg",
    liveUrl: "https://your-lms-demo.com",
    codeUrl: "https://github.com/yourname/lms-platform",
    highlight: "Learning journeys & content delivery"
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    description:
      "A modern portfolio focused on motion, storytelling, and a premium product-like presentation.",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/images/portfolio.jpg",
    liveUrl: "https://your-portfolio.com",
    codeUrl: "https://github.com/yourname/developer-portfolio",
    highlight: "High-end personal brand"
  }
];

