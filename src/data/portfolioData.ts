export interface EducationExperienceItem {
  year: string;
  title: string;
  degree: string;
  link: string;
  description: string;
  institution?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  image: string;
  github?: string | null;
  live?: string | null;
  info: string;
  category: string;
  tags: string[];
  year: string;
  role: string;
  description: string;
  problem?: string;
  architecture?: string[];
  outcomes?: string[];
  screenshots?: ProjectScreenshot[];
  demoCredentials?: {
    note: string;
    username?: string;
    password?: string;
  };
}

export interface MediumArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  url: string;
  category: string;
}

export interface TechCategory {
  name: string;
  tools: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export const siteConfig = {
  name: "Saurav Sharma",
  title: "Frontend Engineer · React, TypeScript & Next.js",
  tagline:
    "2+ years building production enterprise platforms, real-time data interfaces, and accessible design systems with React, Next.js, and TypeScript.",
  availability: "Open to Frontend Engineer roles",
  siteUrl: "https://your-domain.com", // TODO: Update with your production domain for SEO/OpenGraph
  email: "sharmasaurav150503@gmail.com",
  location: "India / Remote", // TODO: Confirm preferred location/relocation status
  resumeUrl: "/resume/saurav-sharma-resume.pdf",
  githubUsername: "sharma151",
  profileImage: "/avatar.png",
  whatsappNumber: "8873274641",
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/sharma151",
    label: "Visit GitHub profile",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/saurav0402/",
    label: "Connect on LinkedIn",
  },
  {
    name: "Email",
    href: "mailto:sharmasaurav150503@gmail.com",
    label: "Send an email",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/sharma_saurav_1303/",
    label: "Follow on Instagram",
  },
  // {
  //   name: "Twitter",
  //   href: "https://twitter.com/sauravsharma",
  //   label: "Follow on Twitter",
  // },
];

export const educationExperience: EducationExperienceItem[] = [
  {
    year: "Aug, 2024 - Present",
    title: "Young Innovation Pvt Ltd (NP)",
    degree: "Frontend Developer",
    link: "https://younginnovations.com.np/",
    description:
      " Frontend Developer | Architecting performant, maintainable web applications using React, Next.js, and TypeScript. Experienced in designing modular component systems, optimizing complex data flows, and leveraging AI tools and integrations to build smarter, future-ready interfaces.Passionate about solving problems and continuous innovation.",
  },
  {
    year: "2020 - 2024",
    title: "Oriental College of Technology",
    degree: "B.Tech - Computer science Engineering",
    link: "https://oriental.ac.in/",
    description:
      "Completed B.Tech in Computer Science and Engineering with a specialization in Cyber Security. Gained a strong foundation in core engineering disciplines including Civil, Electrical, and Mechanical, along with in-depth knowledge in Software Engineering, Cryptography, Ethical Hacking, Mobile Forensics, IT and Web Technologies, Hardware Security, OOPs, Data Structures and Algorithms, DBMS, Python, Operating Systems, Network Security, Digital Forensics, and more.",
    institution: "Bhopal (MP), India",
  },
  {
    year: "2018 - 2020",
    title: "Dav Sushil Kedia Vishwa Bharti",
    degree: "Senior Secondary Schooling",
    link: "https://davnepal.com/",
    description:
      "Completed senior secondary education (Class 11–12) under CBSE with a focus on the Science stream, specializing in Physics, Chemistry, Mathematics, Computer Science, English, and Physical Education. ",
    institution: "Kathmandu, Nepal",
  },
  {
    year: "2015 - 2018",
    title: " Gyan Bharti Public School",
    degree: "Higher Secondary School",
    link: "http://gbpsdbg.org/",
    description: " Darbhanga (BR), India ",
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ain",
    title: "AIN (Association of International NGOs)",
    image: "/Projects-img/AIN.avif",
    github: "",
    live: "https://ain-digitalization-stage.k8s.yipl.com.np/login",
    category: "NGO",
    tags: [
      "React.js",
      "TypeScript",
      "shadcn/ui",
      "Radix UI",
      "Leaflet.js",
      "Recharts",
      "TanStack Query",
      "TanStack Router",
    ],
    year: "2025-26",
    role: "Frontend Developer",
    info: "A centralized digitalization and data management platform for the Association of International NGOs in Nepal (AIN), featuring role-based portals, project mapping, and member analytics.",
    description:
      "A comprehensive digitalization platform built for the Association of International NGOs in Nepal (AIN) to streamline member coordination, reporting, and nationwide development tracking.",
    problem:
      "AIN member organizations previously relied on disconnected spreadsheets and manual reporting across 7 provinces, creating visibility gaps for Secretariat admins and working group leads.",
    architecture: [
      "Engineered a modular Role-Based Access Control (RBAC) UI supporting distinct workflows for Secretariat Admins, Steering Committee members, Working Group leads, and Member INGOs.",
      "Used TanStack Router for type-safe nested routing and TanStack Query for synchronized server-state caching and optimistic mutations.",
      "Built accessible, data-dense interfaces with shadcn/ui and Radix UI across member directories, annual reporting, and event coordination modules.",
      "Integrated interactive provincial geospatial maps with Leaflet.js and sector analytics dashboards with Recharts.",
    ],
    outcomes: [
      "Unified member directory, annual reporting, working group coordination, and provincial geospatial tracking into a single RBAC-governed portal across 7 provinces.",
      "Streamlined reporting for AIN Secretariat admins, Steering Committee members, and member INGOs with role-scoped workflows.",
      "Delivered type-safe navigation and synchronized server-state caching with TanStack Router and TanStack Query across data-intensive views.",
    ],
    demoCredentials: {
      note: "Staging portal requires authentication.",
    },
    screenshots: [
      {
        src: "/Projects-img/ain-img-1.avif",
        alt: "AIN dashboard overview",
        // caption: "[TODO: Replace with annotated dashboard screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/ain-img-2.avif",
        alt: "AIN provincial Leaflet map and analytics",
        // caption: "[TODO: Add geospatial map & Recharts view screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/ain-img-3.avif",
        alt: "AIN provincial Leaflet map and analytics",
        // caption: "[TODO: Add geospatial map & Recharts view screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/ain-img-4.avif",
        alt: "AIN provincial Leaflet map and analytics",
        // caption: "[TODO: Add geospatial map & Recharts view screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "atfm",
    title: "ATFM (Air Traffic Flow Management)",
    image: "/Projects-img/ATFM-A-CDM-cover.avif",
    github: "",
    live: "https://acdm.tiairport.com.np/auth/login",
    category: "Aviation",
    tags: [
      "React.js",
      "TypeScript",
      "Ant Design",
      "SSE (Server-Sent Events)",
      "Leaflet.js",
      "Recharts",
      "TanStack Query",
    ],
    year: "2025-26",
    role: "Frontend Developer",
    info: "Real-time air traffic flow and flight scheduling platform featuring live AMHS data streams, weather forecasts, and regional Ground Delay Programs (GDP).",
    description:
      "An enterprise-grade real-time system designed to modernize airport operations and minimize airborne delays at Tribhuvan International Airport (TIA) by unifying live flight messages, weather telemetry, and Ground Delay Programs.",
    problem:
      "Air traffic controllers and airport stakeholders needed sub-second situational awareness of live Aeronautical Message Handling System (AMHS) flight messages and Ground Delay Program (GDP) slot allocations without manual polling or UI lag on large flight tables.",
    architecture: [
      "Integrated Server-Sent Events (SSE) over WebSockets for lightweight, auto-reconnecting one-way live flight telemetry and alert streaming.",
      "Engineered high-density flight schedule tables and data virtualization in Ant Design to handle continuous live updates without main-thread jank.",
      "Combined TanStack Query cache invalidation with SSE event handlers to keep regional airport GDP calculations and weather overlays synchronized.",
      "Built live operational charts and airspace/airport visualizations using Recharts and Leaflet.js.",
    ],
    outcomes: [
      "Delivered continuous, auto-reconnecting live AMHS flight telemetry and alert streaming via Server-Sent Events (SSE) without polling overhead.",
      "Maintained responsive UI interaction across high-density flight schedules, weather overlays, and Ground Delay Program (GDP) visualizations.",
      "Supported real-time situational awareness workflows for Tribhuvan International Airport (TIA) and regional airports across Nepal.",
    ],
    demoCredentials: {
      note: "Production aviation portal is access-restricted.",
    },
    screenshots: [
      {
        src: "/Projects-img/atfm-img-1.avif",
        alt: "ATFM live flight operations interface",
        // caption: "live flight schedule & SSE stream screenshot",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/atfm-img-2.avif",
        alt: "ATFM Ground Delay Program analytics",
        // caption: "GDP timeline / Recharts visualization screenshot",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "plgsp-mis",
    title: "PLGSP MIS (Management Information System)",
    image: "/Projects-img/plgsp-mis-cover.avif",
    // github: "https://github.com/sauravsharma/plgsp-mis",
    live: "https://plgsp-mis.yipl.com.np/",
    category: "Governance & Enterprise",
    tags: [
      "React 18",
      "TypeScript",
      "Vite",
      "React Router v7",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "Shadcn UI",
      "React Hook Form",
      "Zod",
      "Vitest",
      "Playwright",
    ],
    year: "2026",
    role: "Frontend Developer",
    info: "Decentralized governance operations and reporting dashboard featuring dynamic form engines, granular RBAC, and real-time results frameworks.",
    description:
      "A scalable enterprise Single Page Application built for the Provincial and Local Governance Support Programme (PLGSP) to eliminate data fragmentation across regional governance tiers.",
    problem:
      "Regional and local administrative units lacked standardized data collection for capital budgets, beneficiary registries, and results tracking—leading to fragmented spreadsheets and inconsistent audit trails.",
    architecture: [
      "Structured the SPA using Feature-Sliced Design (React 18, TypeScript, Vite) to isolate domain modules and prevent cross-feature coupling.",
      "Integrated granular Role-Based Access Control (RBAC) into React Router v7 loaders so unauthorized routes abort before rendering, paired with component-level permission guards.",
      "Separated server state (TanStack Query for normalized caching and background refetching) from ephemeral UI/wizard state (Zustand).",
      "Built dynamic schema-driven form-builder workflows with React Hook Form and Zod for end-to-end type safety and standardized local-tier validation.",
    ],
    outcomes: [
      "Protected critical RBAC route guards and reporting workflows with automated unit tests (Vitest) and E2E regression suites (Playwright).",
      "Enforced standardized data collection across provincial and local governance tiers using reusable React Hook Form + Zod schemas.",
      "Reduced cross-feature coupling by isolating domain modules in Feature-Sliced Design and separating server cache (TanStack Query) from UI state (Zustand).",
    ],
    demoCredentials: {
      note: "Enterprise governance portal requires assigned credentials. ",
    },
    screenshots: [
      {
        src: "/Projects-img/plgsp-img-1.avif",
        alt: "PLGSP MIS dashboard and results framework",
        // caption: "[TODO: Add RBAC / Results Framework screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/plgsp-img-2.avif",
        alt: "PLGSP MIS dynamic form builder",
        // caption: "[TODO: Add dynamic Zod form-builder screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/plgsp-img-3.avif",
        alt: "PLGSP MIS dynamic form builder",
        // caption: "[TODO: Add dynamic Zod form-builder screenshot]",
        isPlaceholder: true,
      },
      {
        src: "/Projects-img/plgsp-img-4.avif",
        alt: "PLGSP MIS dynamic form builder",
        // caption: "[TODO: Add dynamic Zod form-builder screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "secure-next-admission",
    title: "Secure Next Admission",
    image: "/Projects-img/securenextadmission.avif",
    github: "https://github.com/sharma151/securenextadmission",
    live: "https://securenextadmission.com",
    category: "Consultation & EdTech",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Email.js",
      "SEO Optimization",
    ],
    year: "2026",
    role: "Frontend Developer",
    info: "A scalable educational consultation platform empowering students to explore top medical, engineering, and management colleges and secure direct admission guidance.",
    description:
      "A production-ready consultation agency platform designed to streamline college discovery and admission workflows for students looking into medical, engineering, and management domains.",
    problem:
      "Prospective students struggled to compare medical, engineering, and management admission options and submit structured counseling inquiries on mobile devices.",
    architecture: [
      "Built with Next.js App Router, TypeScript, and Shadcn UI for fast server-rendered pages and accessible form components.",
      "Implemented structured on-page SEO metadata and semantic landing sections for college discovery.",
      "Integrated Email.js consultation workflows with client-side validation and responsive mobile layouts.",
    ],
    outcomes: [
      "Launched a server-rendered Next.js consultation platform with structured on-page SEO metadata for medical, engineering, and management college discovery.",
      "Streamlined student counseling inquiries with validated, mobile-responsive forms powered by Shadcn UI and Email.js.",
    ],
    screenshots: [
      {
        src: "/Projects-img/securenextadmission.avif",
        alt: "Secure Next Admission landing and college discovery",
        caption: "[TODO: Add college filter / inquiry flow screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "saurav-furniture",
    title: "Saurav Furniture",
    image: "/Projects-img/saurav-funiture-cover.avif",
    github: "https://github.com/sharma151/sauravfurnitures",
    live: "https://sauravfurnitures.vercel.app/",
    category: "E-Commerce & Manufacturing",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    info: "A premium digital showroom and manufacturing platform featuring a dynamic product catalog, custom quotation builder, and interactive consultation scheduling.",
    year: "2026",
    role: "Full Stack Developer",
    description:
      "An enterprise-grade web platform designed to digitize a custom furniture manufacturing business and streamline B2B/B2C client acquisitions.",
    problem:
      "Custom furniture orders required back-and-forth phone calls to capture dimensions, materials, and measurement appointments.",
    architecture: [
      "Built a responsive product catalog and showroom using Next.js, TypeScript, Tailwind CSS, and shadcn/ui.",
      "Engineered a multi-step custom quotation request engine capturing dimensions and material preferences.",
      "Integrated workshop consultation and site-measurement scheduling flows.",
    ],
    outcomes: [
      "Digitized custom furniture B2B/B2C workflows with a multi-step quotation builder capturing custom dimensions, materials, and measurement scheduling.",
      "Delivered an accessible, responsive digital showroom built with Next.js, TypeScript, and shadcn/ui.",
    ],
    screenshots: [
      {
        src: "/Projects-img/saurav-funiture-cover.avif",
        alt: "Saurav Furniture product catalog and quote builder",
        caption: "[TODO: Add multi-step quote builder screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "whatsapp-clone",
    title: "Real-Time Chat Application",
    image:
      "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=1200&q=80", // TODO: Replace with actual project screenshot in /public/Projects-img/
    github: "https://github.com/sharma151/message_me_fe",
    // live: "https://chat-clone.dev",
    category: "Full-Stack Web Application",
    tags: [
      "React.js",
      "TanStack Router",
      "Shadcn/UI",
      "Tailwind CSS",
      "WebSockets",
      "Node.js",
      "PostgreSQL",
    ],
    year: "2025",
    role: "Full-Stack Developer",
    info: "A full-stack, real-time messaging platform featuring secure authentication, instant individual and group chats, and media sharing.",
    description:
      "A production-ready communication platform designed to replicate modern instant messaging workflows with bi-directional WebSocket messaging and relational persistence.",
    problem:
      "Needed low-latency bi-directional messaging, group chat state synchronization, and presence indicators backed by relational persistence.",
    architecture: [
      "Built type-safe nested routes with TanStack Router and accessible UI primitives with Shadcn/UI.",
      "Implemented WebSockets for real-time 1:1 and group messaging, online presence, and media uploads.",
      "Backed user auth, message history, and room memberships with Node.js and PostgreSQL.",
    ],
    outcomes: [
      "Enabled instant bi-directional 1:1 and group messaging, live user presence, and media sharing over WebSockets.",
      "Backed relational user accounts, room memberships, and persistent message history with Node.js and PostgreSQL.",
    ],
    screenshots: [
      {
        src: "/Projects-img/placeholder-chat.avif",
        alt: "Real-Time Chat Application interface",
        caption: "[TODO: Add real chat UI screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "social-media-platform",
    title: "Social Media Platform",
    image:
      "https://images.unsplash.com/photo-1665470909905-129dada26242?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // TODO: Replace with actual project screenshot
    github: "https://github.com/sharma151/Socialmedia_APP",
    // live: "https://social-connect.dev",
    category: "Web Application",
    tags: ["React.js (JSX)", "TanStack Query", "Tailwind CSS", "Context API"],
    year: "2025",
    role: "Frontend Developer",
    info: "A dynamic social networking frontend featuring full CRUD functionality for posts, engagement interactions, and detailed user profile customization.",
    description:
      "A responsive social media interface designed to handle core community-building interactions, optimistic feed updates, and profile media management.",
    architecture: [
      "Used TanStack Query for feed caching, optimistic like/dislike toggles, and CRUD synchronization.",
      "Built profile avatar and cover image upload flows with responsive Tailwind CSS layouts.",
    ],
    outcomes: [
      "Implemented optimistic like/dislike interactions and full post CRUD flows backed by TanStack Query caching.",
      "Delivered responsive feed layouts and profile avatar/cover image management across desktop and mobile viewports.",
    ],
    screenshots: [
      {
        src: "/Projects-img/placeholder-social.avif",
        alt: "Social Media Platform feed",
        caption: "[TODO: Add feed and profile customization screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "infosnap",
    title: "InfoSnap Generator Hub",
    image: "/Projects-img/infosnap-cover.avif",
    github: "https://github.com/sharma151/Businesscard-Generator",
    live: "https://businesscard-generator.vercel.app/",
    category: "Web Application",
    tags: [
      "React.js",
      "React Context API",
      "Sass / SCSS",
      "Sass/SCSS Modules",
      "Client-Side File Export",
    ],
    year: "2024",
    role: "Frontend Developer",
    info: "A versatile data-to-asset generation utility for creating custom QR codes, barcodes, and downloadable digital business cards using React Context API.",
    description:
      "A client-side utility hub that transforms user inputs into scannable QR/barcode assets and print-ready digital business cards directly in the browser.",
    architecture: [
      "Centralized multi-layout form state and live preview synchronization using React Context API.",
      "Implemented browser-side DOM-to-PNG and print-ready PDF export pipelines.",
    ],
    outcomes: [
      "Built a zero-backend client-side export pipeline converting live JSX card layouts into high-resolution PNG and print-ready PDF downloads.",
      "Synchronized real-time QR code, barcode, and layout previews across complex form inputs using React Context API.",
    ],
    screenshots: [
      {
        src: "/Projects-img/infosnap-cover.avif",
        alt: "InfoSnap Generator Hub preview",
        caption: "[TODO: Add QR/barcode & card export screenshot]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "task-scheduler",
    title: "Date-Driven Task Scheduler",
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80", // TODO: Replace with actual project screenshot
    github: "https://github.com/sharma151/Task-schedular",
    live: "https://tasksschedular.vercel.app/",
    category: "Web Application",
    tags: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Context API / State Management",
    ],
    year: "2024",
    role: "Frontend Developer",
    info: "A type-safe productivity application featuring dynamic calendar rendering and full CRUD capabilities for date-specific task organization.",
    description:
      "A productivity application engineered with React and TypeScript to manage date-indexed tasks, timeline views, and persistent CRUD workflows.",
    architecture: [
      "Built a strongly typed date-context state engine in TypeScript for calendar and timeline synchronization.",
      "Implemented full CRUD persistence and responsive Tailwind CSS views.",
    ],
    outcomes: [
      "Implemented strongly typed date-indexed CRUD task management and timeline synchronization in React and TypeScript.",
    ],
    screenshots: [
      {
        src: "/Projects-img/placeholder-scheduler.avif",
        alt: "Date-Driven Task Scheduler calendar view",
        caption: "[TODO: Add calendar & task timeline screenshot]",
        isPlaceholder: true,
      },
    ],
  },
];

export const featuredProjectIds: string[] = [
  "atfm",
  "plgsp-mis",
  "saurav-furniture",
];

export const projectCategories: string[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export const mediumArticles: MediumArticle[] = [
  {
    id: "gsap-react-patterns",
    title: "Advanced GSAP Patterns for React: Beyond useEffect",
    excerpt:
      "A deep dive into @gsap/react, scoped animations, and memory-safe ScrollTrigger cleanup in production SPAs.",
    date: "Mar 2025",
    readTime: "8 min read",
    url: "https://medium.com",
    category: "Animation",
  },
  {
    id: "design-tokens-motion",
    title: "Design Tokens Meet Motion: Building Cohesive Animation Systems",
    excerpt:
      "How to bridge the gap between static design systems and dynamic, motion-rich interfaces without chaos.",
    date: "Jan 2025",
    readTime: "12 min read",
    url: "https://medium.com",
    category: "Design Systems",
  },
  {
    id: "perf-budgets-2025",
    title: "Performance Budgets in 2025: What Actually Matters",
    excerpt:
      "Rethinking web performance metrics for modern SPAs with heavy animation and 3D content.",
    date: "Nov 2024",
    readTime: "6 min read",
    url: "https://medium.com",
    category: "Performance",
  },
  {
    id: "accessible-motion",
    title: "Accessible Motion: Respecting prefers-reduced-motion at Scale",
    excerpt:
      "Practical patterns for building motion-rich experiences that remain inclusive and performant.",
    date: "Sep 2024",
    readTime: "10 min read",
    url: "https://medium.com",
    category: "Accessibility",
  },
];

export const techStack: TechCategory[] = [
  {
    name: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "GSAP"],
  },
  {
    name: "Animation & 3D",
    tools: ["Framer Motion"],
  },
  {
    name: "Backend & Data",
    tools: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "Prisma"],
  },
  {
    name: "DevOps & Tools",
    tools: ["Vercel", "Docker", "GitHub Actions", "Storybook", "Figma"],
  },
];

export function getProjectById(id: string): ProjectItem | undefined {
  return projects.find((project) => project.id === id);
}

export function getFeaturedProjects(): ProjectItem[] {
  return featuredProjectIds
    .map((id) => getProjectById(id))
    .filter((p): p is ProjectItem => p !== undefined);
}

export interface HobbyHighlight {
  title?: string;
  description?: string;
  image?: string;
  className?: string;
}

export interface HobbyDetail {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  highlights: HobbyHighlight[];
}

export const hobbiesDetailData: HobbyDetail[] = [
  {
    id: "trekking",
    title: "Trekking/Hiking",
    description:
      "Conquering high altitudes, exploring new trails, and finding peace away from the screen. Here are some of the remarkable places I've trekked.",
    coverImage:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80",
    highlights: [
      {
        title: "Annapurna Base Camp",
        description:
          "Located in the Kaski district at 4,130m. You get to stand in a massive 360-degree mountain amphitheater surrounded entirely by towering vertical walls of snow, overlooking the massive Annapurna glacier, blooming red rhododendron forests, and cascading waterfalls.",
        image: "/trek/annapurnabasecamp.avif",
      },
      {
        title: "Mardi Himal Base Camp",
        description:
          "Situated in the Annapurna region at 4,500m. Walking along a steep, narrow ridge trail, you get to see an incredibly up-close, dramatic view of the iconic Machapuchare (Fishtail) peak right in front of you, alongside low-lying clouds drifting through the valleys below.",
        image: "/trek/mardihimal.avif",
      },
      {
        title: "Gosaikunda Lake",
        description:
          "Located in the Rasuwa district at 4,380m. You get to look out over a cluster of frozen, turquoise alpine lakes nestled between jagged, rocky ridges, with sweeping views of the Langtang range stretching across the horizon.",
        image: "/trek/gosaikunda.avif",
      },
      {
        title: "Poon Hill & Ghandruk Trek",
        description:
          "A classic loop in the Myagdi and Kaski districts reaching 3,210m. You get to witness a spectacular golden sunrise illuminating the entire Dhaulagiri and Annapurna ranges, followed by walks through traditional stone-paved Gurung villages and terraced farmland.",
        image: "/trek/poonhill.avif",
      },
      {
        title: "Ama Yangri Peak",
        description:
          "Located in the Helambu region of Sindhupalchok at 3,771m. At the summit, you get to see thousands of colorful prayer flags fluttering around a grand white chorten, offering a clear, unobstructed panorama of the Langtang and inner Himalayan peaks.",
        image: "/trek/ama-yangri.avif",
      },
    ],
  },
  {
    id: "travel-and-culture",
    title: "Travel & Culture",
    description:
      "Exploring historic cities, architectural marvels, and vibrant cultures. A collection of my favorite urban escapes and heritage trails.",
    coverImage:
      "https://images.unsplash.com/photo-1477587458883-471a5ed94245?w=1200&q=80",
    highlights: [
      {
        title: "Jaipur",
        description:
          "The famed Pink City, renowned for its majestic forts like Amer Fort, intricate palaces like Hawa Mahal, and rich Rajasthani heritage.",
        image:
          "https://images.unsplash.com/photo-1477587458883-471a5ed94245?w=800&q=80",
      },
      {
        title: "Udaipur",
        description:
          "The City of Lakes, known for its sophisticated lake palaces, tranquil waters, and the stunning backdrop of the Aravalli Hills.",
        image:
          "https://images.unsplash.com/photo-1593693411515-c202e974fe08?w=800&q=80",
      },
      {
        title: "Agra",
        description:
          "Home to the iconic Taj Mahal, a monument of timeless love, alongside the grand Agra Fort and deep Mughal architectural history.",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
      },
      {
        title: "Bhopal",
        description:
          "The City of Lakes in central India, blending a historic old city packed with mosques with a modern, green layout.",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
      },
      {
        title: "Bangalore",
        description:
          "The Garden City and Silicon Valley of India, balancing a booming high-tech pulse with lush parks and a vibrant cafe culture.",
        image:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&q=80",
      },
      {
        title: "Delhi",
        description:
          "India's bustling capital, where the historic lanes of Old Delhi seamlessly meet the grand, tree-lined avenues of New Delhi.",
        image:
          "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
      },
      {
        title: "Indore",
        description:
          "India's cleanest city, famous for its grand Rajwada Palace and an incredible street food culture at Sarafa Bazaar.",
        image:
          "https://images.unsplash.com/photo-1619542402915-dcaf30e4e2a1?w=800&q=80",
      },
      {
        title: "Kolkata",
        description:
          "The City of Joy, celebrating grand colonial architecture, legendary literary history, and an unmatched artistic soul.",
        image:
          "https://images.unsplash.com/photo-1558431382-27e303142255?w=800&q=80",
      },
    ],
  },
  {
    id: "photography",
    title: "Photography",
    description:
      "Capturing perspectives, street landscapes, and visual stories during my travels and outdoor walks.",
    coverImage:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80",
    highlights: [
      {
        title: "Street Photography",
        description:
          "Capturing the candid moments of everyday life in the city.",
        image: "/photos/placeholder.jpg",
        className: "md:col-span-1 md:row-span-2",
      },
      {
        image: "/photos/placeholder.jpg",
        className: "md:col-span-2 md:row-span-1",
      },
      {
        description: "A beautiful landscape captured during sunset.",
        image: "/photos/placeholder.jpg",
        className: "md:col-span-1 md:row-span-1",
      },
      {
        image: "/photos/placeholder.jpg",
        className: "md:col-span-1 md:row-span-1",
      },
    ],
  },
];

export function getHobbyById(id: string): HobbyDetail | undefined {
  return hobbiesDetailData.find((hobby) => hobby.id === id);
}
