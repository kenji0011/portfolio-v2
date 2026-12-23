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
    title: "Shuey’s Kamote Chips",
    description:
      "My first college software project — a C# and Windows Forms inventory system for a small business supporting adding, editing, deleting, and searching stock.",
    longDescription:
      "This was my very first software project during college. Built with C# and Windows Forms, it served as a practical introduction to desktop application development. The system provided full CRUD functionality — allowing the business owner to manage product listings, track stock levels, and search inventory quickly. It laid the foundation for my understanding of data persistence, UI layout, and event-driven programming.",
    tags: ["C#", "Windows Forms", "Inventory"],
    techIcons: ["csharp"],
    icon: <Cpu size={22} strokeWidth={1.75} />,
    image: "/images/projects/shueys-chips/shueyschips.jpg",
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
    title: "GetGoods — E-Commerce App",
    description:
      "Full-featured e-commerce web application enabling shoppers to browse products, manage a shopping cart, and complete checkout flows.",
    longDescription:
      "GetGoods is a full-featured e-commerce web application designed to simulate an end-to-end online shopping experience. Users can browse a product catalog, manage items in their cart, and walk through a checkout flow. The project focused on clean interface architecture, predictable cart state management, and responsive layouts across screen sizes.",
    tags: ["Web app", "E-commerce", "UI/UX"],
    techIcons: ["javascript", "html5", "css3"],
    icon: <Brain size={22} strokeWidth={1.75} />,
    image: "/images/projects/getgoods-web/getgoodsapp.jpg",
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
    title: "GetGoods — Mobile Shopping App",
    description:
      "Mobile-first redesign of the GetGoods storefront featuring dark-mode navigation, seller dashboards, and touch-friendly checkout flows.",
    longDescription:
      "A mobile-focused redesign of the GetGoods platform with a dark purple visual direction and revised components tailored for smaller screens. This variant explored mobile-first design principles, touch-friendly interactions, and clear visual hierarchy across buyer and seller views.",
    tags: ["Mobile", "E-commerce", "UI/UX"],
    techIcons: ["flutter", "javascript"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/getgoods-mobile/getgoodsapp.jpg",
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
    title: "Kasangkap-Hunt Chefbot",
    description:
      "Recipe chatbot that matches natural-language ingredient queries to Philippine dishes and required cooking ingredients.",
    longDescription:
      "Kasangkap-Hunt is an AI-powered recipe chatbot focused on Filipino cuisine. Users can type natural-language queries such as “What can I cook with pork and ginger?” and receive matching dishes along with required ingredients. The project introduced me to NLP preprocessing pipelines, intent classification, and conversational interface design.",
    tags: ["Chatbot", "Machine learning", "Python"],
    techIcons: ["python", "tensorflow", "pandas", "kaggle"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/chefbot/chatbot.png",
    gallery: [
      "/images/projects/chefbot/chatbot.png",
      "/images/projects/chefbot/chefbotui.png",
    ],
    github: "https://github.com/kenji0011/Chefbot_KasangKap-Hunt.git",
    live: "#",
    date: "2025",
  },
  {
    title: "Rockies Fitness Tracker App",
    description:
      "Mobile fitness companion for logging daily workouts, setting personal targets, and tracking progress over time.",
    longDescription:
      "Rockies is a fitness tracking mobile app designed to help users log workouts, set measurable fitness goals, and review their activity history over time with straightforward navigation and clean progress screens.",
    tags: ["Mobile", "Flutter", "Firebase"],
    techIcons: ["flutter", "javascript", "firebase"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/rockies/rockies.jpg",
    imageFit: "contain",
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
    title: "Medical Center Bank",
    description:
      "Monte Carlo simulation dashboard for estimating optimal medical inventory reorder points and stock thresholds.",
    longDescription:
      "A simulation of a medical center’s inventory management system using Monte Carlo analysis to determine optimal reorder points across supplies. Includes a web dashboard for visualizing stock levels, demand uncertainty, and recommended reorder thresholds.",
    tags: ["Next.js", "TypeScript", "Monte Carlo"],
    techIcons: ["nextjs", "typescript", "tailwindcss"],
    icon: <Terminal size={22} strokeWidth={1.75} />,
    image: "/images/projects/medical-center-bank/bloodbank-results.png",
    gallery: [
      "/images/projects/medical-center-bank/bloodbank-results.png",
      "/images/projects/medical-center-bank/bloodbank-setup.png",
    ],
    github: "https://github.com/kenji0011/monte-carlo-bloodbank.git",
    live: "https://monte-carlo-bloodbank.vercel.app",
    date: "2026",
  },
  {
    title: "Berong E-Learning (SafeScape 2.0)",
    description:
      "Interactive fire-safety e-learning platform built with Laravel and PostgreSQL, featuring progress tracking and age-tailored modules.",
    longDescription:
      "Berong E-Learning is a web-based educational platform built to make safety coursework accessible across age groups. It includes interactive learning modules, student progress tracking, course administration, and dedicated interfaces for kids and adult learners backed by Laravel and PostgreSQL.",
    tags: ["Laravel", "PostgreSQL", "E-learning"],
    techIcons: ["laravel", "php", "tailwindcss", "postgresql"],
    icon: <GraduationCap size={22} strokeWidth={1.75} />,
    image: "/images/projects/berong-elearning/berong-official-logo.webp",
    imageFit: "contain",
    gallery: [
      "/images/projects/berong-elearning/berong-official-logo.webp",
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
    title: "Tempo — Local Fitness Tracker",
    description:
      "100% offline-first fitness tracker built with Flutter and an embedded Rust + SQLite native core, featuring local PIN profiles and a Liquid Glass bar.",
    longDescription:
      "Tempo is a fast, 100% offline-first personal fitness tracker built with Flutter and an embedded Rust + SQLite (rusqlite) native core accessed via dart:ffi — requiring zero cloud accounts. It supports multiple isolated local profiles secured by SHA-256 salted 4-digit PINs, Light and OLED Dark modes, a floating Liquid Glass navigation bar, workout and exercise logging, body measurements, daily step tracking, and private on-device progress photos and guided workout videos.",
    tags: ["Flutter", "Rust", "SQLite", "Offline-first"],
    techIcons: ["flutter", "dart", "rust", "sqlite"],
    icon: <Activity size={22} strokeWidth={1.75} />,
    image: "/images/projects/tempo/tempo_app_icon.png",
    imageFit: "contain",
    gallery: [
      "/images/projects/tempo/Tempo_Demo.mp4",
      "/images/projects/tempo/summary.jpg",
      "/images/projects/tempo/feature.jpg",
      "/images/projects/tempo/workout.jpg",
      "/images/projects/tempo/progress.jpg",
      "/images/projects/tempo/profile.jpg",
    ],
    github: "https://github.com/kenji0011/fitness-tracker-v2.git",
    live: "https://github.com/kenji0011/fitness-tracker-v2/releases/latest",
    date: "2026",
  },
  {
    title: "KOMA Booth — Analog Photo Kiosk",
    description:
      "100% client-side editorial analog photobooth built with React, TypeScript, WebRTC (PeerJS) Duo Booth sync, and on-device MediaPipe AR filters.",
    longDescription:
      "KOMA Booth is a responsive, 100% client-side editorial analog photo kiosk that runs completely in the browser with zero servers or cloud uploads. Built with React 19, TypeScript, Vite, Tailwind CSS, HTML5 Canvas, and gifenc, it features 12 studio and seasonal photocard finishes, 5 layout cuts, 10 cross-browser film stocks, 10 on-device MediaPipe live Face AR filters with smart headroom framing, a PeerJS/WebRTC Duo Booth mode for synchronized remote shooting, 1.5-second rolling burst export as Animated GIF or 9:16 story video, and 12 Vitest unit test suites.",
    tags: ["React", "TypeScript", "WebRTC", "MediaPipe"],
    techIcons: ["react", "typescript", "tailwindcss", "vite"],
    icon: <Camera size={22} strokeWidth={1.75} />,
    image: "/images/projects/koma-booth/koma-cover.jpg",
    gallery: [
      "/images/projects/koma-booth/koma-cover.jpg",
      "/images/projects/koma-booth/koma-how-it-works.jpg",
      "/images/projects/koma-booth/koma-light-table.jpg",
      "/images/projects/koma-booth/koma-heritage.jpg",
      "/images/projects/koma-booth/koma-duo.jpg",
      "/images/projects/koma-booth/koma-card-studio.jpg",
      "/images/projects/koma-booth/koma-shoot-studio.jpg",
      "/images/projects/koma-booth/koma-print-studio.jpg",
    ],
    github: "https://github.com/kenji0011/photo-both.git",
    live: "https://koma-booth.vercel.app",
    date: "2026",
  },
];

// Displayed newest -> oldest across the grid, carousel, and modal navigation.
export const projects: Project[] = [...projectsChronological].reverse();
