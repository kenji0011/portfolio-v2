import React from "react";

export type ProjectCategory = "Web" | "Mobile" | "Data & AI" | "Desktop";

export type ProjectCaseStudy = {
  role: string;
  highlights: string[];
  qualityNote?: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  caseStudy: ProjectCaseStudy;
  tags: string[];
  categories: ProjectCategory[];
  icon: React.ReactNode;
  image: string | null;
  imageFit?: "cover" | "contain";
  heroBackdrop?: string;
  gallery: string[];
  github: string;
  live: string;
  date: string;
  techIcons?: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  icon: React.ReactNode;
  year: string;
  description: string;
  image: string | null;
  credential: string;
  category: "Certification" | "Badge";
};

export type TechCategory = "Analytics & AI" | "Web & Mobile" | "Tools & Dev";

export type TechItem = {
  name: string;
  icon: string;
  customIcon?: string;
  category?: TechCategory;
};

export type TechRow = {
  id: string;
  dir: number;
  speed: number;
  items: TechItem[];
};

export type CoreSkill = {
  title: string;
  icon: React.ReactNode;
  desc: string;
};
