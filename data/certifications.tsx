import React from "react";
import { BadgeCheck, Star, Award, ShieldCheck } from "lucide-react";
import { Certification } from "@/types/portfolio";

export const certifications: Certification[] = [
  {
    title: "IT Specialist — Data Analytics",
    issuer: "Certiport (Pearson VUE)",
    icon: <Award size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Proctored certification validating foundational skills in data manipulation, SQL and relational databases, analysis, visualization, statistics, and responsible analytics practices.",
    image: "/images/certifications/cert13.png",
    credential:
      "https://www.credly.com/badges/7b325661-ef72-42ce-b7da-f942473c9273/public_url",
    category: "Certification",
  },
  {
    title: "Data Analytics 101",
    issuer: "Simplilearn",
    icon: <Award size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Covers fundamentals of Excel, functions, VLOOKUPs, data sorting, pivot tables, and exploratory data analysis.",
    image: "/images/certifications/cert12.png",
    credential:
      "https://lms.simplilearn.com/courses/5990/Data%20Analyst%20101/certificate/download-skillup",
    category: "Certification",
  },
  {
    title: "Microsoft AI Course: Azure AI Fundamentals",
    issuer: "TESDA Online Program",
    icon: <ShieldCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Introductory coursework covering core concepts and workloads in Microsoft Azure AI.",
    image: "/images/certifications/cert11.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "IITP (TOPCIT)",
    issuer: "IITP",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "IT Professional Competency Test (TOPCIT), a standardized Korean IT competency assessment covering software development, databases, and systems.",
    image: "/images/certifications/cert10.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "Agent Fundamentals",
    issuer: "Google",
    icon: <Award size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Introduces the fundamentals of AI agents, how they differ from standard LLM APIs, and where they add practical value in production workflows.",
    image: "/images/badges/badge3.jpg",
    credential:
      "https://www.skills.google/public_profiles/b1f37c59-8b3b-49db-8249-d692905fa6d9/badges/22848932",
    category: "Badge",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    icon: <Star size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Introductory microlearning course explaining how generative AI works, how it differs from traditional machine learning methods, and Google tools for building generative AI apps.",
    image: "/images/badges/badge2.jpg",
    credential:
      "https://www.skills.google/public_profiles/b1f37c59-8b3b-49db-8249-d692905fa6d9/badges/22684019",
    category: "Badge",
  },
  {
    title: "Professional Machine Learning Engineer Study Guide",
    issuer: "Google",
    icon: <Star size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Structured preparation guide exploring the scope of domains covered in the Professional Machine Learning Engineer (PMLE) certification exam.",
    image: "/images/badges/badge1.jpg",
    credential:
      "https://www.skills.google/public_profiles/b1f37c59-8b3b-49db-8249-d692905fa6d9/badges/20606343",
    category: "Badge",
  },
  {
    title: "Agile Project Management",
    issuer: "HP LIFE",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "HP LIFE course covering Agile methodologies, iterative planning, and team collaboration workflows.",
    image: "/images/certifications/cert8.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "HP LIFE course on applying data science and analytics practices to inform operational decisions.",
    image: "/images/certifications/cert7.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "Critical Thinking in the AI Era",
    issuer: "HP LIFE",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "HP LIFE course focused on evaluating AI-assisted outputs critically and making sound technical decisions.",
    image: "/images/certifications/cert4.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "AI for Business Professionals",
    issuer: "HP LIFE",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Explores AI’s role in the workplace and practical ways to streamline business processes.",
    image: "/images/certifications/cert6.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "AI for Beginners",
    issuer: "HP LIFE",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Foundational course on artificial intelligence concepts and how they shape modern software.",
    image: "/images/certifications/cert5.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "HTML, CSS & JavaScript Hands-On",
    issuer: "Ethel Programming Computer Programming Services",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2026",
    description:
      "Hands-on workshop covering core web fundamentals across HTML structure, CSS styling, and interactive JavaScript.",
    image: "/images/certifications/cert9.png",
    credential: "#",
    category: "Certification",
  },
  {
    title: "Java Software Engineering 1",
    issuer: "CodeChum",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2025",
    description:
      "Introduction to Java syntax, object-oriented fundamentals, and software engineering principles.",
    image: "/images/certifications/cert3.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "Hands-On Figma UI/UX Design Workshop",
    issuer: "Computer Programming Services",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2025",
    description:
      "Practical workshop on wireframing, prototyping, and component systems in Figma.",
    image: "/images/certifications/cert2.jpg",
    credential: "#",
    category: "Certification",
  },
  {
    title: "The Role of Cloud in AI and Big Data",
    issuer: "Computer Programming Services",
    icon: <BadgeCheck size={20} strokeWidth={1.75} />,
    year: "2025",
    description:
      "Seminar covering cloud computing infrastructure and how it supports AI and large-scale data pipelines.",
    image: "/images/certifications/cert1.jpg",
    credential: "#",
    category: "Certification",
  },
];
