import { TechRow } from "@/types/portfolio";

export const techStackRows: TechRow[] = [
  {
    id: "row1",
    dir: -1,
    speed: 34,
    items: [
      { name: "Python", icon: "python", category: "Analytics & AI" },
      { name: "PostgreSQL", icon: "postgresql", category: "Analytics & AI" },
      { name: "MySQL", icon: "mysql", category: "Analytics & AI" },
      { name: "Pandas", icon: "pandas", category: "Analytics & AI" },
      { name: "NumPy", icon: "numpy", category: "Analytics & AI" },
      {
        name: "Antigravity",
        icon: "antigravity",
        customIcon: "/icons/antigravity.svg",
        category: "Tools & Dev",
      },
      { name: "TypeScript", icon: "typescript", category: "Web & Mobile" },
      { name: "JavaScript", icon: "javascript", category: "Web & Mobile" },
      { name: "Laravel", icon: "laravel", category: "Web & Mobile" },
      { name: "Next.js", icon: "nextjs", category: "Web & Mobile" },
      { name: "React", icon: "react", category: "Web & Mobile" },
      { name: "Tailwind", icon: "tailwindcss", category: "Web & Mobile" },
    ],
  },
  {
    id: "row2",
    dir: 1,
    speed: 38,
    items: [
      { name: "Git", icon: "git", category: "Tools & Dev" },
      { name: "GitHub", icon: "github", category: "Tools & Dev" },
      { name: "FastAPI", icon: "fastapi", category: "Analytics & AI" },
      { name: "PyTorch", icon: "pytorch", category: "Analytics & AI" },
      { name: "TensorFlow", icon: "tensorflow", category: "Analytics & AI" },
      { name: "Kaggle", icon: "kaggle", category: "Analytics & AI" },
      { name: "VS Code", icon: "vscode", category: "Tools & Dev" },
      { name: "Firebase", icon: "firebase", category: "Web & Mobile" },
      { name: "C#", icon: "csharp", category: "Tools & Dev" },
      { name: "Java", icon: "java", category: "Tools & Dev" },
      { name: "Flutter", icon: "flutter", category: "Web & Mobile" },
      { name: "Figma", icon: "figma", category: "Tools & Dev" },
    ],
  },
];
