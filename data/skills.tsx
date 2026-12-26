import React from "react";
import { BarChart3, CheckCircle2, Workflow } from "lucide-react";
import { CoreSkill } from "@/types/portfolio";

export const coreSkills: CoreSkill[] = [
  {
    title: "Data analytics & modeling",
    icon: <BarChart3 size={18} strokeWidth={1.75} />,
    desc: "SQL, PostgreSQL, Pandas, and simulation dashboards built for clear operational decisions.",
  },
  {
    title: "Quality assurance & verification",
    icon: <CheckCircle2 size={18} strokeWidth={1.75} />,
    desc: "Structured test design, schema integrity checks, and edge-case validation across web and mobile.",
  },
  {
    title: "AI-assisted test automation",
    icon: <Workflow size={18} strokeWidth={1.75} />,
    desc: "Using AI-driven automated testing and live browser verification to catch regressions, broken flows, and layout issues faster.",
  },
];
