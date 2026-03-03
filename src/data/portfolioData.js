import { label } from "framer-motion/client";

// ─── Personal Info ─────────────────────────────────────────────
export const PERSON = {
  name: "Natthawat Auto",
  firstName: "Natthawat",
  initials: "It's me",
  avatar: "./photo/avatar.jpg",
  tagline: "Web Developer · Software-eng student · SIIT-Stundent",
  roles: ["Web Developer", " Software-eng student", "SIIT-Stundent"],
  bio: [
    "Hi, I'm Natthawxt — a creative and product-driven web developer who enjoys transforming ideas into clean, user-centered digital experiences.",
    "I’m currently a 3rd-year Digital Engineering student at SIIT with hands-on experience in full-stack development, AI prototypes, and cloud-based systems. I enjoy building end-to-end solutions — from backend services and system workflows to interactive, responsive dashboards that solve real problems.",
    "I’m a fast learner who takes ownership of my work, enjoys exploring new technologies, and collaborates effectively with diverse teams to turn concepts into practical, scalable solutions."
  ],
  year: 2025,
};

// ─── Skills ────────────────────────────────────────────────────
export const SKILLS = [
  {
    category: "Frontend",
    items: [
      { label: "React", color: "#61DAFB", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="3.5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(120 12 12)"/></svg>` },
      { label: "Next.js", color: "#ffffff", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="12" r="9"/><path d="M9.5 8v8M9.5 8l7 8"/></svg>` },
      { label: "TypeScript", color: "#3178C6", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10h5m-2.5 0v7"/><path d="M15 13.5c0-1-1-1.5-2-1.5s-2 .5-2 1.5 1 1.5 2 2 2 1 2 2-1 1.5-2 1.5-2-.5-2-1.5"/></svg>` },
      { label: "Tailwind", color: "#38BDF8", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M6.5 9.5C7.5 6 10 5 12.5 6S16 10 14.5 12 9.5 13 9 16s2.5 4 5 3"/><path d="M12.5 13c1-3.5 3.5-4.5 6-3.5"/></svg>` },
      { label: "JavaScript", color: "#F7DF1E", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 17c0 1.5 2.5 1.5 2.5 0v-6"/><path d="M14 11v5c0 1.5 3 1.5 3 0"/></svg>` },
    ]
  },
  {
    category: "Backend",
    items: [
      { label: "Node.js", color: "#68A063", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 2L3 7v10l9 5 9-5V7L12 2z"/><path d="M12 22V12M3 7l9 5 9-5"/></svg>` },
      { label: "SQL", color: "#47A248", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 3c-2 2.5-3.5 5-3.5 8a3.5 3.5 0 007 0C15.5 8 14 5.5 12 3z"/><path d="M12 21v-7"/></svg>` },
      { label: "Python", color: "#3776AB", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 3C8 3 7 5 7 7v2h5v1H6c-2 0-3 1-3 4s1 4 3 4h2v-2c0-2 1-3 4-3s4 1 4 3v4c0 2-1 3-4 3s-4-1-4-3"/><path d="M12 21c4 0 5-2 5-4v-2h-5v-1h6c2 0 3-1 3-4s-1-4-3-4h-2v2c0 2-1 3-4 3"/><circle cx="9.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="14.5" cy="16.5" r=".5" fill="currentColor"/></svg>` }
    ]
  },
  {
    category: "Tools",
    items: [
      { label: "Git", color: "#F05032", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h8M6 8v8M16 8l-8 12"/></svg>` },
      { label: "Figma", color: "#A259FF", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M8 3h5a3 3 0 010 6H8V3z"/><path d="M8 9h4a3 3 0 010 6H8V9z"/><path d="M8 15h4a3 3 0 110 6H8v-6z"/><circle cx="17" cy="12" r="3"/></svg>` },
      { label: "Linux", color: "#FCC624", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 3c-2 0-4 3-4 7v3l-2 4h12l-2-4v-3c0-4-2-7-4-7z"/><path d="M9 17c0 2 6 2 6 0"/><circle cx="10" cy="11" r="1" fill="currentColor"/><circle cx="14" cy="11" r="1" fill="currentColor"/></svg>` },
    ]
  },
];

// ─── Projects ──────────────────────────────────────────────────
export const PROJECTS = [
  {
    icon: "🛍️",
    name: "ShopFlow",
    desc: "Full-stack e-commerce platform with real-time inventory and payment integration.",
    tags: ["React", "Node.js", "MongoDB"],
    url: "#",
  },
  {
    icon: "🎵",
    name: "BeatStream",
    desc: "Music streaming app with personalized playlists and social sharing.",
    tags: ["Next.js", "Prisma", "Tailwind"],
    url: "#",
  },
  {
    icon: "🗺️",
    name: "TravelLog",
    desc: "Interactive travel journal with map visualization and photo albums.",
    tags: ["React", "MapboxGL", "Firebase"],
    url: "#",
  },
];

// ─── Social / Links ────────────────────────────────────────────
export const LINKS = [
  { icon: "🐙", label: "GitHub", sub: "github.com/swapnilnegi", href: "https://github.com" },
  { icon: "💼", label: "LinkedIn", sub: "linkedin.com/in/swapnil", href: "https://linkedin.com" },
  { icon: "🎵", label: "Spotify", sub: "Music picks", href: "#" },
  { icon: "📸", label: "Instagram", sub: "@swapnil.travels", href: "https://instagram.com" },
  { icon: "🌐", label: "Portfolio", sub: "swapnil.dev", href: "#" },
];

// Social icons shown in footer
export const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com/O.antw",
    icon: `<svg viewBox = "0 0 24 24" >fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>`,
  },
  {
    label: "GitHub",
    href: "https://github.com/natthawxt1",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
    </svg>`,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/natthawat-inthasuwan-4a80943a5/",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="4"/>
      <path d="M7 10v7M7 7v.01M11 17v-4c0-1.5 3-1.5 3 0v4M11 10v7"/>
    </svg>`,
  },
  /*/{
    label: "Twitter / X",
    href: "https://twitter.com/your_username",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 4l16 16M4 20L20 4"/>
      <path d="M4 4h4l12 16h-4"/>
    </svg>`,
  },*/
];

// ─── FAQ ───────────────────────────────────────────────────────
export const FAQS = [
  {
    q: "Are you available for freelance?",
    a: "Yes! I'm currently open to freelance projects. Feel free to reach out via the contact section.",
  },
  {
    q: "What's your typical turnaround?",
    a: "For small to medium projects, typically 1–3 weeks. Larger applications may take 4–8 weeks depending on complexity.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely! I've worked with clients across Asia, Europe, and North America. Time zones are no barrier.",
  },
  {
    q: "What tools do you use for design?",
    a: "I primarily use Figma for UI/UX design, paired with modern CSS frameworks for implementation.",
  },
];

// ─── Nav config ────────────────────────────────────────────────
export const NAV_ITEMS = [
  { key: "about", icon: "👤", label: "About" },
  { key: "work", icon: "💼", label: "Work" },
  { key: "links", icon: "🔗", label: "Links" },
  { key: "faq", icon: "❓", label: "FAQ" },
  { key: "contact", icon: "✉️", label: "Contact" },
];