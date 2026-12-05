import { TechRow } from "@/types/portfolio";

export const techStackRows: TechRow[] = [
  {
    id: "row1",
    dir: -1,
    speed: 32,
    items: [
      { name: "Python", icon: "python" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "PyTest", icon: "pytest" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Laravel", icon: "laravel" },
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "Tailwind", icon: "tailwindcss" },
    ],
  },
  {
    id: "row2",
    dir: 1,
    speed: 36,
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "Kaggle", icon: "kaggle" },
      { name: "VS Code", icon: "vscode" },
      { name: "Firebase", icon: "firebase" },
      { name: "C#", icon: "csharp" },
      { name: "Java", icon: "java" },
      { name: "Flutter", icon: "flutter" },
      { name: "Figma", icon: "figma" },
    ],
  },
];
