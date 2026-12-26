import React from "react";
import type { Metadata } from "next";
import { getGitHubContributions, ContributionDay } from "@/lib/github";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering workflow, live GitHub activity, and full technology stack of Kean Gabriel Salvahan.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage() {
  let initialContributions: ContributionDay[] = [];
  try {
    initialContributions = await getGitHubContributions("kenji0011");
  } catch {
    initialContributions = [];
  }

  return <AboutPageView initialContributions={initialContributions} />;
}
