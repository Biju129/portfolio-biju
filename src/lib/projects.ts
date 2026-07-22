export type Project = {
  slug: string;
  num: string;
  tag: string;
  title: string;
  img: string;
  description: string;
  details: string;
  client: string;
  year: string;
  role: string;
  link: string;
  span: string;
  offset: string;
  height: string;
};

const projectImage = (filename: string) => `/images/projects/${encodeURIComponent(filename)}`;

export const projects: Project[] = [
  {
    slug: "lumina-architecture",
    span: "md:col-span-6",
    offset: "",
    height: "h-[600px]",
    num: "01",
    tag: "Brand Identity - Digital Presence",
    title: "Seyon Stays",
    img: projectImage("Seyon Building.png"),
    description:
      "A complete digital branding and online presence for a modern residential firm defining aesthetics.",
    details:
      "We created Seyon Stays' identity across every touchpoint —a fully bespoke online presence with immersive project case studies. The result: 70% increase in qualified leads and tenants.",
    client: "Seyon Stays",
    year: "2026",
    role: "Creative Direction, Web Design, Digital Branding Partner",
    link: "https://example.com/lumina",
  },
  {
    slug: "onyx-skincare",
    span: "md:col-span-5",
    offset: "md:mt-24",
    height: "h-[400px]",
    num: "02",
    tag: "Interactive design for VR Classes",
    title: "Binalect Academy",
    img: projectImage("Claude.jpg"),
    description:
      "Interactive design for a VR-based learning platform that offers immersive classes in various subjects.",
    details:
      "Binalect Academy needed designs for interactive VR classes. We created a user-friendly interface that allows students to navigate through lessons,  and participate in virtual discussions, enhancing the learning experience.",
    client: "Binalect Academy",
    year: "2026",
    role: "Brand Identity, Art Direction",
    link: "https://example.com/onyx",
  },
  {
    slug: "quantum-dash",
    span: "md:col-span-5",
    offset: "",
    height: "h-[700px]",
    num: "03",
    tag: "Creative Designer",
    title: "CMS POSTER",
    img: projectImage("CMS Poster 2.jpg"),
    description:
      "Event poster design for the CMS College, showcasing the every theme of the event in a year.",
    details:
      "Poster design for the CMS College event, capturing the essence of the theme through bold typography, vibrant colors, and dynamic composition. The design was well-received and used across various promotional materials.",
    client: "CMS Poster",
    year: "2026",
    role: "Designer",
    link: "https://example.com/quantum",
  },
  {
    slug: "fluid-motion",
    span: "md:col-span-7",
    offset: "",
    height: "h-[600px]",
    width: "w-full",
    num: "04",
    tag: "Art Direction / Experimental",
    title: "A1 Velavan Residency",
    img: projectImage("A1_Logo_JPG.jpg"),
    description:
      "Rebranding and visual identity for A1 Velavan Residency, a new modern residency program.",
    details:
      "Created Logo and visual identity for A1 Velavan Residency, focusing on modern aesthetics and a welcoming atmosphere. The branding was applied across digital and physical touchpoints, enhancing the residency's visibility and appeal.",
    client: "A1 Velavan Residency",
    year: "2024",
    role: "Creative Designer",
    link: "https://example.com/fluid",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
