const projectImage = (filename) =>
  `/images/projects/${encodeURIComponent(filename)}`;

export const profile = {
  brand: "Biju's Space",
  name: "Biju K",
  email: "biju5658@gmail.com",
  phone: "+91 97893 87794",
  phoneHref: "+919789387794",
  location: "Coimbatore, TN — India",
  github: "https://github.com/Biju129",
  linkedin: "https://www.linkedin.com/in/biju-krish/",
  portfolio: "https://biju-portfolio.netlify.app/",
  resume: "/resume.pdf",
};

export const categories = [
  "All",
  "Active",
  "Development",
  "Data & AI",
  "IoT & Python",
  "Design",
];

export const projects = [
  {
    slug: "pg-manager-rms",
    aliases: [],
    num: "01",
    category: "Active",
    status: "Currently Working",
    tag: "Full-Stack Web App · Property Operations",
    title: "PG Manager — RMS",
    img: projectImage("pg-manager.jpg"),
    description:
      "High-velocity residential property operations and PG accommodation management system built for real-time bed allocation, tenant tracking, and financial ledgers.",
    details:
      "Currently under active development and deployed live on Render. PG Manager (RMS) streamlines paying-guest and residential property operations by uniting bed availability matrices, tenant onboarding and admissions workflows, directory records, and rent/expense ledgers inside a crisp, high-density interface.",
    highlights: [
      "Real-time bed allocation matrix across rooms and floors",
      "Tenant directory with structured admissions workflow",
      "Financial ledger for tracking payments and operational balances",
      "Fast keyboard- and data-friendly interface styled with IBM Plex Sans & Mono",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "REST API", "Render"],
    client: "Active Product Build",
    year: "2026 — Present",
    role: "Full-Stack Developer & UI Designer",
    link: "https://rms-frontend-xumo.onrender.com/",
    repo: null,
    span: "md:col-span-7",
    offset: "",
    height: "h-[560px]",
  },
  {
    slug: "retail-sales-powerbi",
    aliases: [],
    num: "02",
    category: "Data & AI",
    status: "In Progress",
    tag: "Power BI · Business Intelligence",
    title: "Retail Sales & Profitability",
    img: projectImage("retail-analytics.jpg"),
    description:
      "Interactive Microsoft Power BI dashboard analyzing retail sales performance, product category contribution, and discount-driven profitability risks.",
    details:
      "Transforms raw Superstore retail sales data into actionable KPIs using Power Query transformations and DAX calculations. Tracks Total Sales, Total Profit, Profit Margin, and discount impacts across categories to uncover loss-making segments and guide pricing strategy.",
    highlights: [
      "Tables generated ~206,965 in sales, outperforming Bookcases (~114,880)",
      "Identified heavier discounting on Bookcases linked to weaker profitability",
      "Preliminary overall profit margin flagged near -9% to investigate loss-making SKUs",
      "Interactive KPIs covering Total Sales, Total Profit, Margin, and Discount Analysis",
    ],
    tech: ["Power BI", "Power Query", "DAX", "Excel / CSV"],
    client: "Independent Analytics Study",
    year: "2026",
    role: "Data Analyst",
    link: null,
    repo: "https://github.com/Biju129/powerbi-retail-sales-analysis",
    span: "md:col-span-5",
    offset: "md:mt-20",
    height: "h-[400px]",
  },
  {
    slug: "food-perish-prevention-iot",
    aliases: [],
    num: "03",
    category: "IoT & Python",
    tag: "IoT · Embedded Systems · Cloud Logging",
    title: "Food Perish Prevention System",
    img: projectImage("iot-coldchain.jpg"),
    description:
      "Smart IoT-enabled temperature-controlled container for LCVs designed to reduce spoilage and preserve food quality with automated thermal control.",
    details:
      "Engineered an Arduino-based cold-chain monitoring system integrating multiple temperature and humidity sensors (DHT11, LM35, DS18B20) to regulate interior climate via a Peltier module and heater. Real-time telemetry is streamed over an ESP01 Wi-Fi module to ThingSpeak for remote tracking and energy-aware thermal control.",
    highlights: [
      "Multi-sensor array using DHT11, LM35, and DS18B20 for accurate readings",
      "Closed-loop temperature control with Peltier cooling module and heater",
      "Real-time cloud logging and remote monitoring via ESP01 Wi-Fi & ThingSpeak",
      "Built to adapt interior container temperature against external fluctuations",
    ],
    tech: ["Arduino", "Embedded C", "DHT11 / LM35 / DS18B20", "ESP01 Wi-Fi", "ThingSpeak"],
    client: "B.E. Engineering Project",
    year: "2025",
    role: "IoT & Systems Developer",
    link: null,
    repo: "https://github.com/Biju129/IoT-Based-Food-Perish-Prevention-System",
    span: "md:col-span-5",
    offset: "",
    height: "h-[520px]",
  },
  {
    slug: "herbal-e-commerce",
    aliases: [],
    num: "04",
    category: "Development",
    tag: "Full-Stack Web Development",
    title: "Herbal E-Commerce",
    img: projectImage("herbal-ecommerce.jpg"),
    description:
      "Dedicated online storefront for herbal products developed during a full-stack web development internship at Stark Institution.",
    details:
      "Designed and built to provide a user-friendly, responsive, and reliable shopping platform for herbal goods. Focused on clean product browsing, intuitive user flows, and modern frontend standards alongside SEO and deployment best practices practiced during the internship.",
    highlights: [
      "Responsive product catalog and customer-first browsing flow",
      "Built as part of the Stark Institution web development internship",
      "Applied Git branching, pull requests, and deployment workflow practices",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Full-Stack Web", "Git"],
    client: "Stark Institution",
    year: "2024",
    role: "Web Application Developer",
    link: null,
    repo: "https://github.com/Biju129/Herbal-E-Commerce",
    span: "md:col-span-7",
    offset: "",
    height: "h-[520px]",
  },
  {
    slug: "seyon-stays",
    aliases: ["lumina-architecture"],
    num: "05",
    category: "Design",
    tag: "Brand Identity · Digital Presence",
    title: "Seyon Stays",
    img: projectImage("Seyon Building.png"),
    gallery: [projectImage("Seyon Front.jpg")],
    description:
      "A complete digital branding and online presence for a modern residential stay defining contemporary living aesthetics.",
    details:
      "Created Seyon Stays' visual identity across every touchpoint — a cohesive online presence pairing architectural photography with clear, conversion-focused case studies. The refreshed brand experience contributed to a 70% increase in qualified leads and tenant inquiries.",
    highlights: [
      "End-to-end visual identity and digital presence direction",
      "Architectural photography framing and structured web storytelling",
      "Contributed to a 70% increase in qualified leads and tenants",
    ],
    tech: ["Brand Identity", "Web Design", "Art Direction", "Figma"],
    client: "Seyon Stays",
    year: "2026",
    role: "Creative Direction, Web Design, Digital Branding Partner",
    link: null,
    repo: null,
    span: "md:col-span-6",
    offset: "",
    height: "h-[560px]",
  },
  {
    slug: "netflix-eda",
    aliases: [],
    num: "06",
    category: "Data & AI",
    tag: "Python · Jupyter · EDA",
    title: "Netflix EDA",
    img: projectImage("netflix-eda.jpg"),
    description:
      "Exploratory data analysis notebook investigating catalog composition, release trends, genres, and content distribution on Netflix.",
    details:
      "Conducted structured data cleaning, aggregation, and visual exploration of the Netflix titles dataset using Python and Jupyter Notebook. Focused on uncovering content trends over time, format breakdowns between movies and TV shows, and regional distribution patterns.",
    highlights: [
      "Data cleaning and exploratory analysis pipeline in Jupyter Notebook",
      "Category, release-year, and content-type trend visualizations",
      "Built as part of an ongoing Python data analytics portfolio",
    ],
    tech: ["Python", "Jupyter Notebook", "Pandas", "Data Visualization"],
    client: "Independent Data Project",
    year: "2026",
    role: "Data Analyst",
    link: null,
    repo: "https://github.com/Biju129/netflix_EDA",
    span: "md:col-span-6",
    offset: "md:mt-16",
    height: "h-[420px]",
  },
  {
    slug: "smart-street-light-analysis",
    aliases: [],
    num: "07",
    category: "Data & AI",
    tag: "Python · Urban Data Analytics",
    title: "Smart Street Light Analysis",
    img: projectImage("smart-street-light.jpg"),
    description:
      "Data analytics exploration of smart street lighting datasets using Python libraries to uncover usage and efficiency patterns.",
    details:
      "Applied Python data analysis workflows to inspect smart street light operational records, evaluating performance trends, energy behavior, and opportunities for smarter urban lighting schedules.",
    highlights: [
      "Dataset inspection and visualization using Python analytics libraries",
      "Pattern analysis across operational lighting metrics",
    ],
    tech: ["Python", "Pandas", "Data Analytics"],
    client: "Independent Analytics Project",
    year: "2025",
    role: "Data Analyst",
    link: null,
    repo: "https://github.com/Biju129/smartlight-street-analysis",
    span: "md:col-span-5",
    offset: "",
    height: "h-[480px]",
  },
  {
    slug: "weather-station",
    aliases: [],
    num: "08",
    category: "Development",
    tag: "Web Design · HTML / CSS / JS",
    title: "Weather Station",
    img: projectImage("weather-air.jpg"),
    description:
      "Interactive weather station web interface built with HTML, CSS, and JavaScript as a hands-on Wizkllub project.",
    details:
      "Designed and coded a clean browser-based weather station layout to present live-style atmospheric readings clearly for learning and project-based demonstrations during my training tenure at Wizkllub Pvt Ltd.",
    highlights: [
      "Responsive layout crafted with vanilla HTML, CSS, and JavaScript",
      "Built for project-based STEM & web development training at Wizkllub",
      "Paired with sibling city air-quality measurement web project",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    client: "Wizkllub Pvt Ltd",
    year: "2026",
    role: "Frontend Developer & Trainer",
    link: null,
    repo: "https://github.com/Biju129/weather-station",
    span: "md:col-span-7",
    offset: "",
    height: "h-[480px]",
  },
  {
    slug: "myusage-java",
    aliases: [],
    num: "09",
    category: "Development",
    tag: "Java · Software Engineering",
    title: "MyUsage",
    img: projectImage("software-systems.jpg"),
    description:
      "Core Java project focused on structured application logic, object-oriented design, and practical usage tracking.",
    details:
      "Developed in Java to reinforce modular object-oriented programming, clean state handling, and practical software design patterns outside the browser.",
    highlights: [
      "Structured Java codebase following OOP fundamentals",
      "Part of ongoing backend and systems development practice",
    ],
    tech: ["Java", "OOP"],
    client: "Personal Project",
    year: "2025",
    role: "Java Developer",
    link: null,
    repo: "https://github.com/Biju129/MyUsage",
    span: "md:col-span-5",
    offset: "",
    height: "h-[460px]",
  },
  {
    slug: "binalect-academy",
    aliases: ["onyx-skincare"],
    num: "10",
    category: "Design",
    tag: "Interactive Design · VR Classes",
    title: "Binalect Academy",
    img: projectImage("Claude.jpg"),
    description:
      "Interactive interface design for a VR-based learning platform offering immersive classes across multiple subjects.",
    details:
      "Binalect Academy needed intuitive designs for interactive VR classrooms. Crafted a clean, user-friendly visual system enabling students to navigate lessons and join virtual discussions with minimal friction.",
    highlights: [
      "Visual direction tailored for immersive VR education workflows",
      "Lesson navigation and discussion concepts focused on clarity",
    ],
    tech: ["UI/UX Design", "Brand Identity", "Art Direction"],
    client: "Binalect Academy",
    year: "2026",
    role: "Brand Identity, Art Direction",
    link: null,
    repo: null,
    span: "md:col-span-7",
    offset: "md:mt-16",
    height: "h-[400px]",
  },
  {
    slug: "cms-poster",
    aliases: ["quantum-dash"],
    num: "11",
    category: "Design",
    tag: "Graphic & Event Design",
    title: "CMS Poster",
    img: projectImage("CMS Poster 2.jpg"),
    description:
      "Annual event poster design for CMS College translating the event theme into bold editorial typography and composition.",
    details:
      "Poster series created for CMS College of Engineering and Technology, combining strong typographic hierarchy, vibrant contrast, and dynamic layout across print and digital promotional channels.",
    highlights: [
      "Adopted across event promotion and campus digital channels",
      "Editorial composition built for high visual impact at a glance",
    ],
    tech: ["Adobe Illustrator", "InDesign", "Poster Design"],
    client: "CMS College",
    year: "2026",
    role: "Creative Designer",
    link: null,
    repo: null,
    span: "md:col-span-5",
    offset: "",
    height: "h-[600px]",
  },
  {
    slug: "a1-velavan-residency",
    aliases: ["fluid-motion"],
    num: "12",
    category: "Design",
    tag: "Brand Identity · Logo Design",
    title: "A1 Velavan Residency",
    img: projectImage("A1_Logo_JPG.jpg"),
    description:
      "Logo design and visual identity rebrand for A1 Velavan Residency, a modern residential stay.",
    details:
      "Crafted a clean, welcoming logo and visual identity system applied across digital and physical touchpoints to elevate the residency's recognition and appeal.",
    highlights: [
      "Complete logo mark and brand presentation assets",
      "Consistent identity rolled out across print and digital signage",
    ],
    tech: ["Logo Design", "Visual Identity", "Brand Assets"],
    client: "A1 Velavan Residency",
    year: "2024",
    role: "Creative Designer",
    link: null,
    repo: null,
    span: "md:col-span-7",
    offset: "",
    height: "h-[520px]",
  },
];

export const archiveProjects = [
  {
    title: "Amazon Data Analysis",
    category: "Data & AI",
    stack: "Power BI · Jupyter · HTML",
    year: "2026",
    desc: "Power BI visualization of the Amazon dataset paired with Jupyter analysis commands.",
    url: "https://github.com/Biju129/AmazonDataAnalysis",
  },
  {
    title: "Air Quality Measurement",
    category: "Development",
    stack: "HTML · CSS · JS",
    year: "2026",
    desc: "City air quality measurement web interface built as a Wizkllub project.",
    url: "https://github.com/Biju129/air-quality-measurement",
  },
  {
    title: "Falling Blocks Game",
    category: "IoT & Python",
    stack: "Python",
    year: "2026",
    desc: "Classic falling blocks arcade game implemented in Python for interactive logic training.",
    url: "https://github.com/Biju129/falling-blocks-game",
  },
  {
    title: "Test Score Analysis",
    category: "Data & AI",
    stack: "Python",
    year: "2026",
    desc: "Student test score dataset analysis built with Python for Wizkllub training.",
    url: "https://github.com/Biju129/test-score-analysis",
  },
  {
    title: "Data Analytics Using Python",
    category: "Data & AI",
    stack: "Python",
    year: "2026",
    desc: "Ongoing workspace for structured Python data analytics exercises and scripts.",
    url: "https://github.com/Biju129/Data-Analytics-Using-Python",
  },
  {
    title: "DataAnalyst AI Engineer",
    category: "Data & AI",
    stack: "Python · AI",
    year: "2026",
    desc: "Learning and project repository bridging data analytics and AI engineering.",
    url: "https://github.com/Biju129/DataAnalyst_AI_Engineer",
  },
  {
    title: "Blockchain Certification",
    category: "IoT & Python",
    stack: "Python · Blockchain",
    year: "2025",
    desc: "Certification verification concept implemented using Python and blockchain fundamentals.",
    url: "https://github.com/Biju129/Blockchain_Certification_Using_Python",
  },
  {
    title: "Naan Mudhalvan — ServiceNow",
    category: "Development",
    stack: "ServiceNow",
    year: "2024",
    desc: "Semester enterprise workflow project completed under the Naan Mudhalvan program.",
    url: "https://github.com/Biju129/NaanMudhalvan_Service-Now",
  },
];

export const disciplines = [
  { title: "Full-Stack Dev", desc: "React, Java, Spring Boot & SQL" },
  { title: "Data Analytics", desc: "Python, Power BI, Tableau & Excel" },
  { title: "IoT & Systems", desc: "Arduino, Sensors & Cloud Logging" },
  { title: "Design & UI/UX", desc: "Figma, Brand Identity & Print" },
];

export const experience = [
  {
    role: "Coding & Robotics Trainer",
    org: "Wizkllub Pvt Ltd",
    period: "Sep 2025 — Mar 2026",
    summary:
      "Trained 1,000+ students (ages 5–16) across Python Data Science, IoT (Embedded C), Game Dev, CAD, and Web Development.",
  },
  {
    role: "Web Application Developer Intern",
    org: "Stark Institution",
    period: "Aug 2025 — Sep 2025",
    summary:
      "Built responsive front-end flows, SEO metadata & XML sitemaps, deployment pipelines, and Git/GitHub PR workflows.",
  },
  {
    role: "Java Fullstack Developer",
    org: "TAP Academy",
    period: "Feb 2025 — Jul 2025",
    summary:
      "Developed full-stack apps using Java, Spring, Hibernate, Servlets, JSP, and SQL with optimized CRUD and queries.",
  },
];

export const skills = [
  {
    group: "Development",
    items: "Java, Python, HTML, CSS, JavaScript, React.js, Tailwind CSS, MySQL, MongoDB",
  },
  {
    group: "Analytics & Tools",
    items: "Power BI, Tableau, Excel, Git, GitHub, AWS, Vercel, Render, Wireshark, SAP",
  },
  {
    group: "Design & Hardware",
    items: "Figma, Adobe Illustrator, InDesign, Canva, Stitch, Arduino, Embedded C",
  },
];

export const education = {
  degree: "B.E. Computer Science & Engineering",
  school: "CMS College of Engineering and Technology",
  period: "2021 — 2025",
  grade: "CGPA 8.17",
};

export const certifications = [
  "Master Computer Networking (Ongoing)",
  "Web Development using Python",
  "DevOps — GUVI",
];

export const getProject = (slug) =>
  projects.find((p) => p.slug === slug || p.aliases?.includes(slug));
