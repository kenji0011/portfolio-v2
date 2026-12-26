import React from "react";
import {
  Cpu,
  Brain,
  Terminal,
  GraduationCap,
  Activity,
  Camera,
} from "lucide-react";
import { Project } from "@/types/portfolio";

// Listed oldest -> newest; append new projects at the bottom.
const projectsChronological: Project[] = [
  {
    slug: "shueys-kamote-chips",
    title: "Shuey’s Kamote Chips",
    description:
      "C# Windows Forms inventory system for small-business stock tracking and search.",
    longDescription:
      "Desktop inventory application built with C# and Windows Forms providing full CRUD management, stock tracking, and instant product search for a local business.",
    caseStudy: {
      role: "Desktop Application Developer",
      highlights: [
        "Built structured product CRUD workflows, live stock counts, and fast keyword filtering in C# Windows Forms.",
        "Designed clear inventory views tailored for daily small-business stock updates.",
      ],
      qualityNote:
        "Verified form input boundaries, zero-stock alerts, and duplicate product entry prevention.",
    },
    tags: ["C#", "Windows Forms", "Inventory"],
    categories: ["Desktop"],
    techIcons: ["csharp"],
    icon: <Cpu size={22} strokeWidth={1.75} />,
    image: "/images/projects/shueys-chips/shueyschips.jpg",
    imageFit: "contain",
    heroBackdrop: "#8E5A36",
    gallery: [
      "/images/projects/shueys-chips/shueyschips.jpg",
      "/images/projects/shueys-chips/dashboardshuey.png",
      "/images/projects/shueys-chips/kamote.png",
    ],
    github: "#",
    live: "#",
    date: "2023",
  },
  {
    slug: "getgoods-web",
    title: "GetGoods — Web Store",
    description:
      "Responsive e-commerce web app with catalog browsing, cart state, and checkout.",
    longDescription:
      "End-to-end e-commerce storefront featuring product catalog views, predictable cart state management, order tracking, and responsive buyer and admin dashboards.",
    caseStudy: {
      role: "Frontend & UI Developer",
      highlights: [
        "Built buyer catalog browsing, cart state transitions, and responsive checkout flows.",
        "Delivered companion admin views covering orders, products, sales summaries, and user accounts.",
      ],
      qualityNote:
        "Checked responsive table layouts, cart total calculations, and cross-viewport navigation flows.",
    },
    tags: ["Web app", "E-commerce", "UI/UX"],
    categories: ["Web"],
    techIcons: ["javascript", "html5", "css3"],
    icon: <Brain size={22} strokeWidth={1.75} />,
    image: "/images/projects/getgoods-web/getgoodsapp.jpg",
    imageFit: "contain",
    heroBackdrop: "#4F4B6B",
    gallery: [
      "/images/projects/getgoods-web/getgoodsapp.jpg",
      "/images/projects/getgoods-web/ggdashboard.png",
      "/images/projects/getgoods-web/ggorders.png",
      "/images/projects/getgoods-web/ggproducts.png",
      "/images/projects/getgoods-web/ggsales.png",
      "/images/projects/getgoods-web/ggusers.png",
    ],
    github: "https://github.com/kenji0011/getgoods_web.git",
    live: "https://getgoods-web.vercel.app/home",
    date: "2024",
  },
  {
    slug: "getgoods-mobile",
    title: "GetGoods — Mobile App",
    description:
      "Mobile-first shopping redesign with dark navigation and seller dashboards.",
    longDescription:
      "Mobile redesign of the GetGoods platform tailored for touch navigation, streamlined buyer checkout flows, and dedicated seller inventory dashboards.",
    caseStudy: {
      role: "Mobile UI & Flutter Developer",
      highlights: [
        "Rebuilt the GetGoods buyer experience for touch-first browsing, category discovery, and cart checkout.",
        "Added dedicated seller management screens for listings, order status, and business metrics.",
      ],
      qualityNote:
        "Audited touch target ergonomics and screen-to-screen navigation consistency across buyer and seller views.",
    },
    tags: ["Mobile", "Flutter", "UI/UX"],
    categories: ["Mobile"],
    techIcons: ["flutter", "javascript"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/getgoods-mobile/getgoodsapp.jpg",
    imageFit: "contain",
    heroBackdrop: "#5B5478",
    gallery: [
      "/images/projects/getgoods-mobile/getgoodsapp.jpg",
      "/images/projects/getgoods-mobile/ggmdash.jpg",
      "/images/projects/getgoods-mobile/ggmcategories.jpg",
      "/images/projects/getgoods-mobile/ggmcart.jpg",
      "/images/projects/getgoods-mobile/ggmorder.jpg",
      "/images/projects/getgoods-mobile/ggmproducts.jpg",
      "/images/projects/getgoods-mobile/ggmbusiness.jpg",
      "/images/projects/getgoods-mobile/ggmseller.jpg",
      "/images/projects/getgoods-mobile/ggmsellerprod.jpg",
    ],
    github: "#",
    live: "#",
    date: "2024",
  },
  {
    slug: "kasangkap-hunt-chefbot",
    title: "Kasangkap-Hunt Chefbot",
    description:
      "NLP recipe chatbot matching natural-language ingredients to Filipino dishes.",
    longDescription:
      "Conversational recipe assistant built with Python and TensorFlow that parses natural-language ingredient queries and recommends matching Philippine dishes.",
    caseStudy: {
      role: "ML & NLP Developer",
      highlights: [
        "Normalized natural-language ingredient queries with a Python and TensorFlow preprocessing pipeline.",
        "Mapped user intent to curated Filipino recipes and structured ingredient lookups.",
      ],
      qualityNote:
        "Validated edge cases across varied ingredient phrasing and missing-ingredient prompts.",
    },
    tags: ["NLP", "TensorFlow", "Python"],
    categories: ["Data & AI"],
    techIcons: ["python", "tensorflow", "pandas", "kaggle"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/chefbot/chatbot.png",
    imageFit: "contain",
    heroBackdrop: "#9A7248",
    gallery: [
      "/images/projects/chefbot/chatbot.png",
      "/images/projects/chefbot/chefbotui.png",
    ],
    github: "https://github.com/kenji0011/Chefbot_KasangKap-Hunt.git",
    live: "#",
    date: "2025",
  },
  {
    slug: "rockies-fitness-tracker",
    title: "Rockies Fitness Tracker",
    description:
      "Mobile workout companion for logging sessions, goals, and activity history.",
    longDescription:
      "Flutter and Firebase mobile app for logging daily workouts, setting measurable targets, and reviewing personal fitness history.",
    caseStudy: {
      role: "Mobile App Developer",
      highlights: [
        "Built authenticated Flutter workout tracking backed by Firebase for real-time session persistence.",
        "Designed profile dashboards, onboarding flows, and daily goal progress tracking.",
      ],
      qualityNote:
        "Verified authentication state recovery, session persistence, and form validation across mobile screens.",
    },
    tags: ["Flutter", "Firebase", "Mobile"],
    categories: ["Mobile"],
    techIcons: ["flutter", "javascript", "firebase"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/rockies/rockies.jpg",
    imageFit: "contain",
    heroBackdrop: "#4C4944",
    gallery: [
      "/images/projects/rockies/rockies.jpg",
      "/images/projects/rockies/rockiesload.jpg",
      "/images/projects/rockies/rockiessign.jpg",
      "/images/projects/rockies/rockiesdash.jpg",
      "/images/projects/rockies/rockiesprof.jpg",
      "/images/projects/rockies/rockiesreg.jpg",
    ],
    github: "https://github.com/kenji0011/Fitness-Tracker-app.git",
    live: "#",
    date: "2025",
  },
  {
    slug: "medical-center-bank",
    title: "Medical Center Bank",
    description:
      "Monte Carlo simulation dashboard for optimal medical inventory reorder points.",
    longDescription:
      "Interactive Next.js analytics dashboard modeling medical supply demand uncertainty with Monte Carlo simulations to estimate stockout risk and optimal reorder thresholds.",
    caseStudy: {
      role: "Full-Stack & Simulation Developer",
      highlights: [
        "Built configurable Monte Carlo simulations in TypeScript to model supply lead-time variance.",
        "Visualized stockout probability and recommended reorder thresholds in an interactive dashboard.",
      ],
      qualityNote:
        "Cross-checked simulated reorder thresholds against boundary demand inputs and zero-stock edge cases.",
    },
    tags: ["Next.js", "TypeScript", "Monte Carlo"],
    categories: ["Data & AI", "Web"],
    techIcons: ["nextjs", "typescript", "tailwindcss"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/medical-center-bank/bloodbank-results.png?hd=2",
    heroBackdrop: "#3B525A",
    gallery: [
      "/images/projects/medical-center-bank/bloodbank-results.png?hd=2",
      "/images/projects/medical-center-bank/bloodbank-setup.png?hd=2",
    ],
    github: "https://github.com/kenji0011/monte-carlo-bloodbank.git",
    live: "https://monte-carlo-bloodbank.vercel.app",
    date: "2026",
  },
  {
    slug: "berong-e-learning",
    title: "Berong E-Learning",
    description:
      "Fire-safety learning platform with Laravel, PostgreSQL, and age-tailored modules.",
    longDescription:
      "Web-based fire-safety education platform featuring interactive coursework, progress tracking, and separate learning interfaces for kids and adults backed by Laravel and PostgreSQL.",
    caseStudy: {
      role: "Full-Stack & Database Developer",
      highlights: [
        "Modeled relational PostgreSQL schemas for learner progress, quizzes, and course administration.",
        "Delivered age-tailored learning views for young learners and adults within one Laravel app.",
      ],
      qualityNote:
        "Audited relational integrity across learner roles, completion states, and form submissions.",
    },
    tags: ["Laravel", "PostgreSQL", "Web"],
    categories: ["Web"],
    techIcons: ["laravel", "php", "tailwindcss", "postgresql"],
    icon: <GraduationCap size={22} strokeWidth={1.75} />,
    image: "/images/projects/berong-elearning/berong-official-logo.webp?hd=2",
    imageFit: "contain",
    heroBackdrop: "#8A4332",
    gallery: [
      "/images/projects/berong-elearning/berong-official-logo.webp?hd=2",
      "/images/projects/berong-elearning/berong-login.jpg",
      "/images/projects/berong-elearning/berong-dash.jpg",
      "/images/projects/berong-elearning/berong-kids.jpg",
      "/images/projects/berong-elearning/berong-kids-2.jpg",
      "/images/projects/berong-elearning/berong-adult.jpg",
      "/images/projects/berong-elearning/berong-prof.jpg",
    ],
    github: "https://github.com/kenji0011/berong-safescape-laravel.git",
    live: "https://bfpscberong.app",
    date: "2026",
  },
  {
    slug: "tempo-fitness-tracker",
    title: "Tempo — Local Fitness Tracker",
    description:
      "Offline-first Flutter tracker powered by an embedded Rust + SQLite native core.",
    longDescription:
      "100% offline personal fitness app connecting Flutter to an embedded Rust + SQLite (rusqlite) engine over dart:ffi, featuring PIN-locked local profiles, workout logging, and private progress media.",
    caseStudy: {
      role: "Mobile & Native Systems Developer",
      highlights: [
        "Bridged a Rust + SQLite storage engine to Flutter via dart:ffi for zero-cloud local persistence.",
        "Secured isolated multi-profile storage with SHA-256 salted 4-digit PIN authentication.",
      ],
      qualityNote:
        "Verified offline database transactions, profile isolation, and Android release builds end-to-end.",
    },
    tags: ["Flutter", "Rust", "SQLite"],
    categories: ["Mobile"],
    techIcons: ["flutter", "dart", "rust", "sqlite"],
    icon: <Activity size={22} strokeWidth={1.75} />,
    image: "/images/projects/tempo/tempo_app_icon.png",
    imageFit: "contain",
    heroBackdrop: "#394656",
    gallery: [
      "/images/projects/tempo/tempo_app_icon.png",
      "/images/projects/tempo/summary.jpg?v=2",
      "/images/projects/tempo/summary-metrics.jpg",
      "/images/projects/tempo/workout.jpg?v=2",
      "/images/projects/tempo/nutrition.jpg",
      "/images/projects/tempo/progress.jpg?v=2",
      "/images/projects/tempo/profile.jpg?v=2",
      "/images/projects/tempo/ask-tempo.jpg",
    ],
    github: "https://github.com/kenji0011/fitness-tracker-v2.git",
    live: "https://github.com/kenji0011/fitness-tracker-v2/releases/latest",
    date: "2026",
  },
  {
    slug: "koma-booth",
    title: "KOMA Booth",
    description:
      "Zero-server analog photo kiosk with WebRTC Duo sync and live Face AR.",
    longDescription:
      "Zero-server editorial photo kiosk built with React 19, TypeScript, HTML5 Canvas, and gifenc — featuring 12 photocard finishes, 5 layout cuts, on-device MediaPipe Face AR filters, PeerJS WebRTC Duo sync, and GIF/video burst export.",
    caseStudy: {
      role: "Frontend Engineer & Designer",
      highlights: [
        "Built a browser-native Canvas + gifenc pipeline supporting 12 photocard finishes and 15 film looks.",
        "Added on-device MediaPipe Face AR filters and PeerJS WebRTC synchronization for remote Duo shoots.",
      ],
      qualityNote:
        "Covered by 12 Vitest unit test suites verifying layout composition, exports, and state transitions.",
    },
    tags: ["React", "TypeScript", "WebRTC", "MediaPipe"],
    categories: ["Web", "Data & AI"],
    techIcons: ["react", "typescript", "tailwindcss", "vite"],
    icon: <Camera size={22} strokeWidth={1.75} />,
    image: "/images/projects/koma-booth/koma-cover.webp",
    heroBackdrop: "#6D7767",
    gallery: [
      "/images/projects/koma-booth/koma-cover.webp",
      "/images/projects/koma-booth/koma-how-it-works.webp",
      "/images/projects/koma-booth/koma-light-table.webp",
      "/images/projects/koma-booth/koma-heritage.webp",
      "/images/projects/koma-booth/koma-duo.webp",
      "/images/projects/koma-booth/koma-card-studio.webp",
      "/images/projects/koma-booth/koma-shoot-studio.webp",
      "/images/projects/koma-booth/koma-print-studio.webp",
    ],
    github: "https://github.com/kenji0011/photo-both.git",
    live: "https://koma-booth.vercel.app",
    date: "2026",
  },
];

// Displayed newest -> oldest across Home and Case Study navigation.
export const projects: Project[] = [...projectsChronological].reverse();

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
  index: number;
  total: number;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous =
    projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next, index: safeIndex, total: projects.length };
}
