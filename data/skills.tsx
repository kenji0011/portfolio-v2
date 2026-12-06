import React from "react";
import { BarChart3, CheckCircle2, Workflow } from "lucide-react";
import { CoreSkill } from "@/types/portfolio";

export const coreSkills: CoreSkill[] = [
  {
    title: "Data analytics & insights",
    icon: <BarChart3 size={18} strokeWidth={1.75} />,
    desc: "Extracting actionable insights from relational databases, auditing data integrity, and building reporting dashboards with SQL, PostgreSQL, Pandas, and Power BI.",
    badge: "Primary focus",
  },
  {
    title: "Quality assurance (QA) & testing",
    icon: <CheckCircle2 size={18} strokeWidth={1.75} />,
    desc: "Developing structured testing habits around test case design, system workflow analysis, edge-case verification, and software reliability for OJT.",
    badge: "Building toward",
  },
  {
    title: "Workflow & test automation",
    icon: <Workflow size={18} strokeWidth={1.75} />,
    desc: "Learning test automation frameworks (Selenium and PyTest), CI/CD pipelines, and automated scripting to reduce repetitive manual checks.",
    badge: "Building toward",
  },
];

export const softSkills: string[] = [
  "Attention to detail",
  "System workflow analysis",
  "Root cause analysis",
  "Agile & Scrum",
  "Critical thinking",
  "Problem solving",
  "Clear communication",
  "Continuous learning",
  "Time management",
  "Team collaboration",
];
