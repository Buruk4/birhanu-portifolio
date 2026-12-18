import pro1_img from "../assets/pro_1.jpg";
import pro2_img from "../assets/pro_2.jpg";
import pro3_img from "../assets/pro_3.jpg";
import pro4_img from "../assets/pro_4.jpg";
import pro5_img from "../assets/pro_5.jpg";
import pro6_img from "../assets/pro_6.jpg";
import pro7_img from "../assets/pro_7.jpg";

/*
 * FEATURED PROJECTS
 * -----------------
 * `coverType` controls how the card cover is rendered:
 *   "phones"  -> overlapping phone screenshots (coverImages: [front, behind])
 *   "browser" -> a browser window mockup (coverImages: [desktop screenshot])
 *   omit      -> the generated gradient monogram cover (used for Replog)
 *
 * Add your real links when ready:
 *   live:   "https://your-live-demo.com"   -> shows a "Live demo" button
 *   github: "https://github.com/you/repo"  -> shows a "Source code" button
 * Leave a link as "" and that button is simply hidden.
 *
 * Tech stacks below are editable placeholders — swap them for what you
 * actually used in each project.
 */
export const projects = [
  {
    id: "poolpoint",
    name: "PoolPoint",
    monogram: "PP",
    tagline: "Every ball. Every point.",
    description:
      "A pool score tracker for 2–4 players on a real table. Automatic scoring, eliminations, tie-breaks, and saved match history — no maths, no arguments.",
    category: "Mobile app",
    year: "2026",
    tech: ["React Native", "Expo", "TypeScript", "SQLite"],
    accent: "#34d399",
    accent2: "#eab308",
    coverType: "phones",
    coverImages: [pro4_img, pro1_img],
    live: "",
    github: "",
  },
  {
    id: "galgo",
    name: "GalGo",
    monogram: "GA",
    tagline: "Your work, in view.",
    description:
      "Order and payment tracking for furniture businesses — manage customers and measurements, follow active orders, collect deposits, and keep outstanding balances visible.",
    category: "Business app",
    year: "2025",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    accent: "#5eead4",
    accent2: "#0d9488",
    coverType: "phones",
    coverImages: [pro5_img, pro3_img],
    live: "",
    github: "",
  },
  {
    id: "replog",
    name: "Replog",
    monogram: "RE",
    tagline: "Every rep. Every record.",
    description:
      "A workout logging app for tracking sets, reps, and personal records, with routine templates, progress charts, and a clean training history.",
    category: "Mobile app",
    year: "2025",
    tech: ["React Native", "Expo", "TypeScript", "Supabase"],
    accent: "#fb923c",
    accent2: "#f43f5e",
    live: "",
    github: "",
  },
  {
    id: "stockforge",
    name: "StockForge",
    monogram: "SF",
    tagline: "Every unit accounted for.",
    description:
      "A ledger-first inventory and point-of-sale system for single-location retail, with live stock balances, barcode-ready checkout, low-stock alerts, and role-based access.",
    category: "Web platform",
    year: "2026",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    accent: "#60a5fa",
    accent2: "#2563eb",
    coverType: "browser",
    coverImages: [pro7_img],
    live: "",
    github: "",
  },
];

/*
 * "Inside the apps" gallery — real screenshots from the projects above.
 * `device` decides how each shot is framed: "mobile" -> phone mockup,
 * "desktop" -> browser window. `accent` / `accent2` tint its backdrop.
 */
export const gallery = [
  {
    id: 1,
    project: "PoolPoint",
    title: "Home",
    device: "mobile",
    img: pro4_img,
    accent: "#34d399",
    accent2: "#eab308",
  },
  {
    id: 2,
    project: "PoolPoint",
    title: "New game",
    device: "mobile",
    img: pro1_img,
    accent: "#34d399",
    accent2: "#eab308",
  },
  {
    id: 3,
    project: "PoolPoint",
    title: "Player setup",
    device: "mobile",
    img: pro2_img,
    accent: "#34d399",
    accent2: "#eab308",
  },
  {
    id: 4,
    project: "GalGo",
    title: "Sign in",
    device: "mobile",
    img: pro3_img,
    accent: "#5eead4",
    accent2: "#0d9488",
  },
  {
    id: 5,
    project: "GalGo",
    title: "Dashboard",
    device: "mobile",
    img: pro5_img,
    accent: "#5eead4",
    accent2: "#0d9488",
  },
  {
    id: 6,
    project: "StockForge",
    title: "Inventory dashboard",
    device: "desktop",
    img: pro7_img,
    accent: "#60a5fa",
    accent2: "#2563eb",
  },
  {
    id: 7,
    project: "StockForge",
    title: "Sign in",
    device: "desktop",
    img: pro6_img,
    accent: "#60a5fa",
    accent2: "#2563eb",
  },
];
