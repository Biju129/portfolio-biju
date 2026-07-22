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

export const projects: Project[] = [
  {
    slug: "lumina-architecture",
    span: "md:col-span-7",
    offset: "",
    height: "h-[500px]",
    num: "01",
    tag: "Web Design / Brand Identity",
    title: "Lumina Architecture",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf48h9aLYGDMCir7i-DRGTF6M8opkkhhPuAe97pQFUPockrZ00VioJ1d0-4lLQmjXajDvLsGEWlI9iej3Z1wuWjfnf9TxLzzfGwIUxmS6EvyrseEoh1Fi3jeLbCrktbGb61wrnlernVjWS6r9Lo1zA-ABhyClodbe_gapSPgACGKlbOuUw4t0ZQSqg0mLdDDbs3y2Gunfz0PI9eb6V1i5qRpRlAaC1OXbP2HH71ph7n5E0xfM4jZwXjZibXlet0ruMSomK8n9SDi7_",
    description:
      "A complete digital rebrand and web platform for a boutique architecture firm defining modern minimalism.",
    details:
      "We reimagined Lumina's identity across every touchpoint — from a monolithic wordmark and editorial typography system, to a fully bespoke website with immersive project case studies. The result: a 3x increase in qualified inbound leads within the first quarter.",
    client: "Lumina Studio",
    year: "2024",
    role: "Creative Direction, Web Design, Identity",
    link: "https://example.com/lumina",
  },
  {
    slug: "onyx-skincare",
    span: "md:col-span-5",
    offset: "md:mt-24",
    height: "h-[400px]",
    num: "02",
    tag: "Packaging / Visual Identity",
    title: "Onyx Skincare",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeoMZnVSRmonY8nAZ90t58lSr_xgMRuw7sH30BIpr0tH8rgPrSVUQoeviESp2M-9hB-pmmph2M8K7nW0iwI4ezAg-GgKP689PODCv3Nle0-h2_ibH_SbyB8wRr82HF6QJk9IQLo8pTRq0NcVS3qgZOm3ubZhdmhxWs6GwcBc8Hd2uzkb6mDEHhUWknpShMn0JFwoWSvrmQ2TcIjT_MqAqnyx5Hd9Nrh1sU-KUadyff6HsyrxwgZFssKlLwMI1oq4RzlNLatu8oJFlM",
    description:
      "A premium unisex skincare brand with an obsessive attention to material, form, and typography.",
    details:
      "Onyx needed a visual identity that felt as tactile as its products. We built a black-on-black packaging system with debossed logotype, custom bottle molds, and an editorial launch campaign that positioned the brand alongside luxury fragrance rather than mass-market skincare.",
    client: "Onyx Beauty Co.",
    year: "2024",
    role: "Brand Identity, Packaging, Art Direction",
    link: "https://example.com/onyx",
  },
  {
    slug: "quantum-dash",
    span: "md:col-span-5",
    offset: "",
    height: "h-[400px]",
    num: "03",
    tag: "UI/UX / Product Design",
    title: "Quantum Dash",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpTWTdppQaeGNtvINRfGfrenxduoXo7nHtjXzTemNHx8KC1y_2-pnVJsGUqb9KisilwOwj0Yqtqb3PofVZeGdr9U0hglBnsW-roeZ47zNsoWaS4IfCKyClyzD2axSTUiNtWtwX3OTP5lAHZldvsFoVZ88Tyx_VHM_qEG_k2lmRdHHhwrKmPNJglDY-pjKaVxrMWYyw5H-wlSzfkP5X649dY6DeCVBthozS41HLXVvYz5heqHJBiMEhI3OFovm15UR1kTRA2EBaoX3l",
    description:
      "A next-generation analytics dashboard for a Series B fintech serving institutional traders.",
    details:
      "Quantum Dash condenses dozens of complex data streams into a single, calm interface. We built a modular design system with 120+ components, an information-dense chart library, and a bespoke motion language that keeps focus on the numbers that matter.",
    client: "Quantum Finance",
    year: "2023",
    role: "Product Design, Design System, UX Strategy",
    link: "https://example.com/quantum",
  },
  {
    slug: "fluid-motion",
    span: "md:col-span-7",
    offset: "",
    height: "h-[500px]",
    num: "04",
    tag: "Art Direction / Experimental",
    title: "Fluid Motion",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO_tZg96T1aVX9k25ZGSKf10x2sOOg4jDYebHmm0d65eIDAA5SK7Dq0TL-kC5xYzSi3z29jSK18Daxul9qbx3Ajryzij81DkA5btgYp_pcP3wtJErpon_-KlP4b0uRWyOeO6ldpSgsyNv4SI8uClru6bJvrz6zq63-S3jbA7Ls4hd0FXks6rCcrNetGZFgqX_luq7lxnpCFgMRfswCw-69kXVN2N_PYlFVZbnx2b1TIoZVDbRr3FMA8N6iMmBpXmYCyRnOsmvXimI0",
    description:
      "An experimental film and installation series exploring the intersection of generative motion and craft.",
    details:
      "Commissioned as a gallery centerpiece, Fluid Motion is a real-time generative system driven by ambient audio input. Custom shaders, choreographed color palettes, and a 12-meter projection map create a piece that never renders the same frame twice.",
    client: "MOCA Los Angeles",
    year: "2023",
    role: "Art Direction, Creative Coding, Installation",
    link: "https://example.com/fluid",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
